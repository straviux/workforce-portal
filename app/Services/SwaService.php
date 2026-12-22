<?php

namespace App\Services;

use App\Models\CalendarEvent;
use App\Models\Employee;
use App\Models\Office;
use App\Models\Signatory;
use App\Models\SwaReport;
use App\Models\SwaReportTask;
use App\Models\SwaReportTaskDailyValue;
use App\Models\SwaTask;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class SwaService
{
    public function setupPayload(Model $subject): array
    {
        return [
            'subject' => $this->subjectPayload($subject),
            'tasks' => $this->tasksPayload($subject),
            'reports' => $this->reportsPayload($subject),
            'calendar_events' => $this->calendarEventsPayload(),
            'office_heads' => $this->officeHeadsPayload(),
        ];
    }

    public function subjectPayload(Model $subject): array
    {
        if ($subject instanceof Employee) {
            return [
                'id' => $subject->id,
                'subject_type' => 'employee',
                'display_name' => $subject->full_name,
                'employee_no' => $subject->employee_no,
                'office' => $subject->office,
                'office_of_assignment' => $subject->office_of_assignment,
                'designation' => $subject->designation,
                'secondary_label' => $subject->employee_type,
            ];
        }

        // Personal (user) subjects carry only their own office/designation.
        // Never fall back to the combined office_designation accessor here:
        // it would print the designation on the office line (or vice versa)
        // when only one of the two is set. When neither is set both stay
        // null, and the report header omits the office line instead of
        // borrowing another program's name.
        return [
            'id' => $subject->id,
            'subject_type' => 'user',
            'display_name' => $subject->name,
            'employee_no' => null,
            'office' => $subject->office,
            'designation' => $subject->designation,
            'secondary_label' => $subject->email,
        ];
    }

    public function officeHeadsPayload(): array
    {
        return Signatory::query()
            ->where('part', 'A')
            ->orderBy('id')
            ->get()
            ->map(fn (Signatory $signatory) => [
                'id' => $signatory->id,
                'name' => $signatory->name,
                'office' => $signatory->office,
                'office_scopes' => $signatory->office_scopes,
                'titles' => array_values(array_filter($signatory->title ?? [])),
            ])
            ->values()
            ->all();
    }

    public function tasksPayload(Model $subject): array
    {
        return $this->activeTasksQuery($subject)
            ->get()
            ->map(fn (SwaTask $task) => [
                'id' => $task->id,
                'task_name' => $task->task_name,
                'task_type' => $task->task_type,
                'sort_order' => $task->sort_order,
            ])
            ->values()
            ->all();
    }

    public function reportsPayload(Model $subject): array
    {
        return $subject->swaReports()
            ->withCount('tasks')
            ->with('generator')
            ->latest()
            ->limit(10)
            ->get()
            ->map(fn (SwaReport $report) => $this->reportSummary($report))
            ->values()
            ->all();
    }

    public function calendarEventsPayload(): array
    {
        return CalendarEvent::query()
            ->active()
            ->fullDay()
            ->orderBy('event_date')
            ->orderBy('title')
            ->get()
            ->map(fn (CalendarEvent $event) => [
                'id' => $event->id,
                'event_date' => optional($event->event_date)->toDateString(),
                'title' => $event->title,
                'event_type' => $event->event_type,
                'description' => $event->description,
                'is_system' => $event->is_system,
            ])
            ->values()
            ->all();
    }

    public function reportSummary(SwaReport $report): array
    {
        return [
            'id' => $report->id,
            'module_type' => $report->module_type,
            'period_start_date' => optional($report->period_start_date)->toDateString(),
            'period_end_date' => optional($report->period_end_date)->toDateString(),
            'work_days' => $report->work_days ?? [],
            'signatory_name_underline' => $report->signatory_name_underline !== false,
            'signatory_show_designation' => $report->signatory_show_designation !== false,
            'signatory_show_office' => $report->signatory_show_office !== false,
            'signatory_info_order' => $report->signatory_info_order === 'office_first' ? 'office_first' : 'designation_first',
            'task_count' => (int) ($report->tasks_count ?? $report->tasks()->count()),
            'generated_by_name' => $report->generator?->name,
            'created_at' => optional($report->created_at)->toISOString(),
        ];
    }

    public function reportDetail(SwaReport $report): array
    {
        $report->loadMissing(['tasks.dailyValues', 'generator']);

        return array_merge($this->reportSummary($report), [
            'office_head_signatory_id' => $report->office_head_signatory_id,
            'signatory_name' => $report->signatory_name,
            'signatory_office' => $report->signatory_office,
            'signatory_titles' => $report->signatory_titles ?? [],
            'draft_rows' => $report->tasks
                ->map(fn (SwaReportTask $task) => [
                    'sort_order' => (int) $task->sort_order,
                    'task_name' => $task->task_name,
                    'task_type' => $task->task_type,
                    'daily_values' => $task->dailyValues
                        ->map(fn (SwaReportTaskDailyValue $value) => [
                            'work_date' => optional($value->work_date)->toDateString(),
                            'numeric_value' => $task->task_type === 'countable'
                                ? ($value->numeric_value !== null ? (float) $value->numeric_value : 0)
                                : null,
                            'mark_value' => $task->task_type === 'check_blank'
                                ? ($value->mark_value === 'check' ? 'check' : 'dash')
                                : null,
                        ])
                        ->values()
                        ->all(),
                ])
                ->values()
                ->all(),
        ]);
    }

    public function syncTasks(Model $subject, array $tasks): array
    {
        $orderedTasks = collect($tasks)
            ->sortBy('sort_order')
            ->values();

        DB::transaction(function () use ($subject, $orderedTasks) {
            $existing = SwaTask::withTrashed()
                ->where('subject_type', $subject->getMorphClass())
                ->where('subject_id', $subject->getKey())
                ->get()
                ->keyBy('sort_order');

            $activeIds = [];

            foreach ($orderedTasks as $row) {
                $task = $existing->get($row['sort_order']) ?? new SwaTask([
                    'subject_type' => $subject->getMorphClass(),
                    'subject_id' => $subject->getKey(),
                ]);

                if ($task->trashed()) {
                    $task->restore();
                }

                $task->fill([
                    'task_name' => trim((string) $row['task_name']),
                    'task_type' => $row['task_type'],
                    'sort_order' => (int) $row['sort_order'],
                    'is_active' => true,
                ]);
                $task->save();

                $activeIds[] = $task->id;
            }

            SwaTask::query()
                ->where('subject_type', $subject->getMorphClass())
                ->where('subject_id', $subject->getKey())
                ->whereNotIn('id', $activeIds)
                ->get()
                ->each(function (SwaTask $task) {
                    $task->is_active = false;
                    $task->save();
                    $task->delete();
                });
        });

        return $this->tasksPayload($subject);
    }

    public function createReport(Model $subject, string $moduleType, array $validated): SwaReport
    {
        $tasks = $this->activeTasksQuery($subject)->get();

        if ($tasks->count() !== 5) {
            throw ValidationException::withMessages([
                'tasks' => 'Encode exactly 5 tasks before generating SWA.',
            ]);
        }

        $workDays = collect($validated['work_days'])
            ->map(fn ($day) => strtolower((string) $day))
            ->unique()
            ->values();

        $expectedDates = $this->expectedWorkDates(
            (string) $validated['period_start_date'],
            (string) $validated['period_end_date'],
            $workDays,
        );

        if ($expectedDates->isEmpty()) {
            throw ValidationException::withMessages([
                'work_days' => 'The selected work schedule produced no work dates for the chosen range.',
            ]);
        }

        $draftRows = collect($validated['draft_rows'])->keyBy('sort_order');
        $signatory = $this->resolveSignatory($validated, $subject, $moduleType);

        if ($signatory === null) {
            throw ValidationException::withMessages([
                'office_head_id' => 'No office head signatory is configured. Add one in Settings before generating SWA.',
            ]);
        }

        return DB::transaction(function () use ($subject, $moduleType, $validated, $workDays, $expectedDates, $draftRows, $tasks, $signatory) {
            $report = SwaReport::query()->create([
                'module_type' => $moduleType,
                'subject_type' => $subject->getMorphClass(),
                'subject_id' => $subject->getKey(),
                ...$signatory,
                'period_start_date' => $validated['period_start_date'],
                'period_end_date' => $validated['period_end_date'],
                'work_days' => $workDays->all(),
            ]);

            foreach ($tasks as $task) {
                $row = $draftRows->get($task->sort_order);

                if (! $row) {
                    throw ValidationException::withMessages([
                        'draft_rows' => 'Draft values are missing one or more task rows.',
                    ]);
                }

                $rowValues = collect($row['daily_values'])
                    ->keyBy(fn (array $value) => Carbon::parse($value['work_date'])->toDateString());

                if ($rowValues->keys()->sort()->values()->all() !== $expectedDates->sort()->values()->all()) {
                    throw ValidationException::withMessages([
                        'draft_rows' => 'Draft values do not match the selected work schedule and date range.',
                    ]);
                }

                $reportTask = $report->tasks()->create([
                    'source_task_id' => $task->id,
                    'task_name' => $task->task_name,
                    'task_type' => $task->task_type,
                    'sort_order' => $task->sort_order,
                ]);

                foreach ($expectedDates as $date) {
                    $cell = $rowValues->get($date, []);

                    $reportTask->dailyValues()->create([
                        'work_date' => $date,
                        'numeric_value' => $task->task_type === 'countable'
                            ? (is_numeric($cell['numeric_value'] ?? null) ? (float) $cell['numeric_value'] : 0)
                            : null,
                        'mark_value' => $task->task_type === 'check_blank'
                            ? (($cell['mark_value'] ?? 'dash') === 'check' ? 'check' : 'dash')
                            : null,
                    ]);
                }
            }

            return $report->loadCount('tasks')->load('generator');
        });
    }

    public function updateReport(SwaReport $report, array $validated): SwaReport
    {
        $report->loadMissing(['tasks.dailyValues']);
        $tasks = $report->tasks()->with('dailyValues')->orderBy('sort_order')->get();

        if ($tasks->count() !== 5) {
            throw ValidationException::withMessages([
                'tasks' => 'This SWA record is missing one or more saved task rows and cannot be updated.',
            ]);
        }

        $workDays = collect($validated['work_days'])
            ->map(fn ($day) => strtolower((string) $day))
            ->unique()
            ->values();

        $expectedDates = $this->expectedWorkDates(
            (string) $validated['period_start_date'],
            (string) $validated['period_end_date'],
            $workDays,
        );

        if ($expectedDates->isEmpty()) {
            throw ValidationException::withMessages([
                'work_days' => 'The selected work schedule produced no work dates for the chosen range.',
            ]);
        }

        $draftRows = collect($validated['draft_rows'])->keyBy('sort_order');
        // Client-supplied signatory fields are ignored: the snapshot comes
        // The title scope follows the report's own type, so a personal
        // report re-saves with Personal SWA titles and an employee report
        // with Employee SWA titles.
        $signatory = $this->resolveSignatory($validated, $report->subject, (string) $report->module_type);

        if ($signatory === null) {
            throw ValidationException::withMessages([
                'office_head_id' => 'No office head signatory is configured. Add one in Settings before updating SWA.',
            ]);
        }

        return DB::transaction(function () use ($report, $validated, $workDays, $expectedDates, $draftRows, $tasks, $signatory) {
            $report->update([
                ...$signatory,
                'period_start_date' => $validated['period_start_date'],
                'period_end_date' => $validated['period_end_date'],
                'work_days' => $workDays->all(),
            ]);

            foreach ($tasks as $task) {
                $row = $draftRows->get($task->sort_order);

                if (! $row) {
                    throw ValidationException::withMessages([
                        'draft_rows' => 'Draft values are missing one or more saved task rows.',
                    ]);
                }

                $rowValues = collect($row['daily_values'])
                    ->keyBy(fn (array $value) => Carbon::parse($value['work_date'])->toDateString());

                if ($rowValues->keys()->sort()->values()->all() !== $expectedDates->sort()->values()->all()) {
                    throw ValidationException::withMessages([
                        'draft_rows' => 'Draft values do not match the selected work schedule and date range.',
                    ]);
                }

                $task->dailyValues()->delete();

                foreach ($expectedDates as $date) {
                    $cell = $rowValues->get($date, []);

                    $task->dailyValues()->create([
                        'work_date' => $date,
                        'numeric_value' => $task->task_type === 'countable'
                            ? (is_numeric($cell['numeric_value'] ?? null) ? (float) $cell['numeric_value'] : 0)
                            : null,
                        'mark_value' => $task->task_type === 'check_blank'
                            ? (($cell['mark_value'] ?? 'dash') === 'check' ? 'check' : 'dash')
                            : null,
                    ]);
                }
            }

            return $report->refresh()->loadCount('tasks')->load('generator');
        });
    }

    public function deleteReport(SwaReport $report): void
    {
        DB::transaction(function () use ($report) {
            $report->forceDelete();
        });
    }

    private function activeTasksQuery(Model $subject)
    {
        return SwaTask::query()
            ->where('subject_type', $subject->getMorphClass())
            ->where('subject_id', $subject->getKey())
            ->where('is_active', true)
            ->orderBy('sort_order');
    }

    /**
     * Resolve the signatory snapshot for a report. A client may explicitly
     * choose a Part A office head (the Generate dialog's dropdown); otherwise
     * the snapshot comes from the Offices module (the subject office's
     * assigned head, else its main office's head), falling back to the
     * first Part A office head. Titles are scoped per SWA type: Personal
     * SWA and Employee SWA each read their own titles from the global
     * Signatories configuration.
     */
    private function resolveSignatory(array $validated, ?Model $subject, string $moduleType): array
    {
        $scope = Signatory::swaScopeForModuleType($moduleType);

        $selectedHead = filled($validated['office_head_signatory_id'] ?? null)
            ? Signatory::query()
                ->where('part', 'A')
                ->findOrFail($validated['office_head_signatory_id'])
            : null;

        $signatory = $selectedHead !== null
            ? Office::resolveSnapshotForHead($selectedHead, $scope)
            : Office::resolveSnapshot(
                $subject ? Office::effectiveOffice($subject) : null,
                $scope,
            );

        if ($signatory === null) {
            throw ValidationException::withMessages([
                'office_head_id' => 'No office head signatory is configured. Add one in Settings before generating SWA.',
            ]);
        }

        return $signatory;
    }

    private function expectedWorkDates(string $startDate, string $endDate, Collection $workDays): Collection
    {
        $start = Carbon::parse($startDate)->startOfDay();
        $end = Carbon::parse($endDate)->startOfDay();
        $allowedDays = $workDays->map(fn ($day) => strtolower((string) $day))->values();
        $blockedDates = CalendarEvent::query()
            ->active()
            ->fullDay()
            ->betweenDates($start->toDateString(), $end->toDateString())
            ->pluck('event_date')
            ->map(fn ($date) => Carbon::parse($date)->toDateString())
            ->unique();

        $dates = collect();
        $cursor = $start->copy();

        while ($cursor->lte($end)) {
            if (
                $allowedDays->contains(strtolower($cursor->englishDayOfWeek))
                && ! $blockedDates->contains($cursor->toDateString())
            ) {
                $dates->push($cursor->toDateString());
            }

            $cursor->addDay();
        }

        return $dates;
    }
}
