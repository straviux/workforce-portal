<?php

namespace Tests\Feature;

use App\Models\CalendarEvent;
use App\Models\Employee;
use App\Models\Signatory;
use App\Models\SwaReport;
use App\Models\SwaReportTask;
use App\Models\SwaReportTaskDailyValue;
use App\Models\SwaTask;
use App\Models\User;
use Database\Seeders\PermissionsSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SwaWorkflowTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->seed(PermissionsSeeder::class);
    }

    public function test_admin_can_save_personal_tasks_and_generate_personal_swa(): void
    {
        /** @var User $admin */
        $admin = User::factory()->createOne([
            'username' => 'swa-admin',
            'office' => 'Scholarship Program',
            'designation' => 'Program Coordinator',
        ]);
        $admin->assignRole('admin');

        $officeHead = $this->officeHeadSignatory();

        $this->actingAs($admin)
            ->getJson('/api/swa/personal')
            ->assertOk()
            ->assertJsonPath('subject.office', 'Scholarship Program')
            ->assertJsonPath('subject.designation', 'Program Coordinator')
            ->assertJsonPath('office_heads.0.id', $officeHead->id);

        $taskPayload = $this->taskPayload();

        $this->actingAs($admin)
            ->putJson('/api/swa/personal/tasks', ['tasks' => $taskPayload])
            ->assertOk()
            ->assertJsonCount(5, 'tasks');

        CalendarEvent::query()->create([
            'event_date' => '2026-04-02',
            'title' => 'Declared Work Suspension',
            'event_type' => 'work_suspension',
            'description' => 'No SWA entries should be drafted for this day.',
            'is_system' => false,
            'is_active' => true,
        ]);

        // Signatory fields in the payload are ignored: the snapshot is
        // frozen from the Offices module (the office head's titles, with
        // fixed display flags), so the assertions below check the
        // snapshot values, not the submitted ones.
        $this->actingAs($admin)
            ->postJson('/api/swa/personal/reports', $this->reportPayload([
                '2026-04-01',
                '2026-04-06',
                '2026-04-07',
            ]))
            ->assertCreated()
            ->assertJsonPath('data.module_type', 'personal')
            ->assertJsonPath('data.task_count', 5)
            ->assertJsonPath('data.signatory_name_underline', true)
            ->assertJsonPath('data.signatory_show_designation', true)
            ->assertJsonPath('data.signatory_show_office', true)
            ->assertJsonPath('data.signatory_info_order', 'designation_first');

        $this->assertSame(5, SwaTask::query()->count());
        $this->assertDatabaseHas('swa_reports', [
            'module_type' => 'personal',
            'subject_type' => User::class,
            'subject_id' => $admin->id,
            'office_head_signatory_id' => $officeHead->id,
            'signatory_name' => $officeHead->name,
            'signatory_office' => $officeHead->office,
        ]);
        $this->assertSame(1, SwaReport::query()->count());
        $this->assertSame(5, SwaReportTask::query()->count());
        $this->assertSame(15, SwaReportTaskDailyValue::query()->count());
        $this->assertSame(['Program Manager', 'Scholarship Coordinator'], SwaReport::query()->value('signatory_titles'));
        $this->assertTrue((bool) SwaReport::query()->value('signatory_name_underline'));
        $this->assertTrue((bool) SwaReport::query()->value('signatory_show_designation'));
        $this->assertTrue((bool) SwaReport::query()->value('signatory_show_office'));
        $this->assertSame('designation_first', SwaReport::query()->value('signatory_info_order'));
        $this->assertDatabaseMissing('swa_report_task_daily_values', [
            'work_date' => '2026-04-02',
        ]);
    }

    public function test_admin_can_save_employee_tasks_and_generate_employee_swa(): void
    {
        /** @var User $admin */
        $admin = User::factory()->createOne([
            'username' => 'swa-admin-employee',
        ]);
        $admin->assignRole('admin');
        $officeHead = $this->officeHeadSignatory();

        $employee = Employee::query()->create([
            'employee_no' => 'EMP-001',
            'first_name' => 'Maria',
            'last_name' => 'Santos',
            'office' => 'HRMO',
            'designation' => 'Administrative Aide VI',
            'employee_type' => 'contract_of_service',
            'is_active' => true,
        ]);

        $this->actingAs($admin)
            ->putJson("/api/swa/employees/{$employee->id}/tasks", ['tasks' => $this->taskPayload()])
            ->assertOk()
            ->assertJsonCount(5, 'tasks');

        $this->actingAs($admin)
            ->postJson("/api/swa/employees/{$employee->id}/reports", $this->reportPayload(null, $officeHead->id))
            ->assertCreated()
            ->assertJsonPath('data.module_type', 'employee')
            ->assertJsonPath('data.task_count', 5);

        $this->assertDatabaseHas('swa_reports', [
            'module_type' => 'employee',
            'subject_type' => Employee::class,
            'subject_id' => $employee->id,
            'office_head_signatory_id' => $officeHead->id,
        ]);
    }

    public function test_personal_and_employee_swa_use_separate_signatory_titles(): void
    {
        /** @var User $admin */
        $admin = User::factory()->createOne([
            'username' => 'swa-scope-split',
        ]);
        $admin->assignRole('admin');

        Signatory::query()->create([
            'part' => 'A',
            'name' => 'Ana Garcia',
            'office' => 'Office of the Governor',
            'title' => [
                ['text' => 'Personal Manager', 'scopes' => ['personal_swa']],
                ['text' => 'Employee Manager', 'scopes' => ['employee_swa']],
                ['text' => 'Legacy Manager', 'scopes' => ['swa']],
                ['text' => 'DTR Manager', 'scopes' => ['dtr']],
            ],
        ]);

        $this->actingAs($admin)
            ->putJson('/api/swa/personal/tasks', ['tasks' => $this->taskPayload()])
            ->assertOk();

        $personalResponse = $this->actingAs($admin)
            ->postJson('/api/swa/personal/reports', $this->reportPayload())
            ->assertCreated()
            ->assertJsonPath('data.module_type', 'personal');

        $personalReport = SwaReport::query()->findOrFail($personalResponse->json('data.id'));
        $this->assertSame(['Personal Manager', 'Legacy Manager'], $personalReport->signatory_titles);

        // Re-saving the personal report keeps the Personal SWA titles.
        $this->actingAs($admin)
            ->putJson("/api/swa/personal/reports/{$personalReport->id}", [
                'period_start_date' => '2026-04-06',
                'period_end_date' => '2026-04-08',
                'work_days' => ['monday', 'tuesday', 'wednesday'],
                'draft_rows' => $this->reportPayload(['2026-04-06', '2026-04-07', '2026-04-08'])['draft_rows'],
            ])
            ->assertOk();

        $this->assertSame(
            ['Personal Manager', 'Legacy Manager'],
            SwaReport::query()->findOrFail($personalReport->id)->signatory_titles,
        );

        $employee = Employee::query()->create([
            'employee_no' => 'EMP-003',
            'first_name' => 'Maria',
            'last_name' => 'Santos',
            'office' => 'HRMO',
            'designation' => 'Administrative Aide VI',
            'employee_type' => 'contract_of_service',
            'is_active' => true,
        ]);

        $this->actingAs($admin)
            ->putJson("/api/swa/employees/{$employee->id}/tasks", ['tasks' => $this->taskPayload()])
            ->assertOk();

        $employeeResponse = $this->actingAs($admin)
            ->postJson("/api/swa/employees/{$employee->id}/reports", $this->reportPayload())
            ->assertCreated()
            ->assertJsonPath('data.module_type', 'employee');

        $employeeReport = SwaReport::query()->findOrFail($employeeResponse->json('data.id'));
        $this->assertSame(['Employee Manager', 'Legacy Manager'], $employeeReport->signatory_titles);
    }

    public function test_swa_report_uses_explicitly_chosen_office_head_signatory(): void
    {
        /** @var User $admin */
        $admin = User::factory()->createOne([
            'username' => 'swa-explicit-head',
            'office' => 'Scholarship Program',
        ]);
        $admin->assignRole('admin');

        $defaultHead = $this->officeHeadSignatory();
        $chosenHead = Signatory::query()->create([
            'part' => 'A',
            'name' => 'Ben Cruz',
            'office' => 'Office of the Governor',
            'title' => ['Deputy Program Manager'],
        ]);

        $this->actingAs($admin)
            ->putJson('/api/swa/personal/tasks', ['tasks' => $this->taskPayload()])
            ->assertOk();

        $response = $this->actingAs($admin)
            ->postJson('/api/swa/personal/reports', $this->reportPayload(
                overrides: ['office_head_signatory_id' => $chosenHead->id],
            ))
            ->assertCreated();

        $report = SwaReport::query()->findOrFail($response->json('data.id'));
        $this->assertSame($chosenHead->id, $report->office_head_signatory_id);
        $this->assertSame('Ben Cruz', $report->signatory_name);
        $this->assertSame(['Deputy Program Manager'], $report->signatory_titles);
        $this->assertNotSame($defaultHead->id, $report->office_head_signatory_id);
    }

    public function test_swa_signatory_office_fallback_omits_office_without_scope_titles(): void
    {
        /** @var User $admin */
        $admin = User::factory()->createOne([
            'username' => 'swa-scope-no-titles',
            'office' => 'Scholarship Program',
        ]);
        $admin->assignRole('admin');

        Signatory::query()->create([
            'part' => 'A',
            'name' => 'Ana Garcia',
            'office' => 'Office of the Governor',
            'title' => [
                ['text' => 'Employee Manager', 'scopes' => ['employee_swa']],
            ],
        ]);

        $this->actingAs($admin)
            ->putJson('/api/swa/personal/tasks', ['tasks' => $this->taskPayload()])
            ->assertOk();

        $response = $this->actingAs($admin)
            ->postJson('/api/swa/personal/reports', $this->reportPayload())
            ->assertCreated()
            ->assertJsonPath('data.signatory_show_office', false);

        $report = SwaReport::query()->findOrFail($response->json('data.id'));
        $this->assertSame([], $report->signatory_titles);
        $this->assertNull($report->signatory_office);
        $this->assertFalse($report->signatory_show_office);

        $this->actingAs($admin)
            ->getJson("/api/swa/personal/reports/{$report->id}")
            ->assertOk()
            ->assertJsonPath('data.signatory_office', null)
            ->assertJsonPath('data.signatory_titles', [])
            ->assertJsonPath('data.signatory_show_office', false);
    }

    public function test_swa_signatory_office_toggle_controls_scope_visibility(): void
    {
        /** @var User $admin */
        $admin = User::factory()->createOne([
            'username' => 'swa-office-toggle',
            'office' => 'Scholarship Program',
        ]);
        $admin->assignRole('admin');

        $officeHead = Signatory::query()->create([
            'part' => 'A',
            'name' => 'Ana Garcia',
            'office' => 'Office of the Governor',
            'title' => [
                ['text' => 'Employee Manager', 'scopes' => ['employee_swa']],
            ],
            'office_scopes' => ['personal_swa'],
        ]);

        $this->actingAs($admin)
            ->putJson('/api/swa/personal/tasks', ['tasks' => $this->taskPayload()])
            ->assertOk();

        $firstResponse = $this->actingAs($admin)
            ->postJson('/api/swa/personal/reports', $this->reportPayload())
            ->assertCreated()
            ->assertJsonPath('data.signatory_show_office', true);

        $firstReport = SwaReport::query()->findOrFail($firstResponse->json('data.id'));
        $this->assertSame([], $firstReport->signatory_titles);
        $this->assertSame('Office of the Governor', $firstReport->signatory_office);
        $this->assertTrue($firstReport->signatory_show_office);

        // Toggle office off, even though the head now has a Personal SWA title.
        $officeHead->update([
            'office_scopes' => [],
            'title' => [
                ['text' => 'Employee Manager', 'scopes' => ['employee_swa']],
                ['text' => 'Personal Manager', 'scopes' => ['personal_swa']],
            ],
        ]);

        $secondResponse = $this->actingAs($admin)
            ->postJson('/api/swa/personal/reports', $this->reportPayload())
            ->assertCreated()
            ->assertJsonPath('data.signatory_show_office', false);

        $secondReport = SwaReport::query()->findOrFail($secondResponse->json('data.id'));
        $this->assertSame(['Personal Manager'], $secondReport->signatory_titles);
        $this->assertNull($secondReport->signatory_office);
        $this->assertFalse($secondReport->signatory_show_office);
    }

    public function test_admin_can_update_and_delete_personal_swa(): void
    {
        /** @var User $admin */
        $admin = User::factory()->createOne([
            'username' => 'swa-admin-update',
        ]);
        $admin->assignRole('admin');

        $officeHead = $this->officeHeadSignatory();

        $this->actingAs($admin)
            ->putJson('/api/swa/personal/tasks', ['tasks' => $this->taskPayload()])
            ->assertOk();

        $createResponse = $this->actingAs($admin)
            ->postJson('/api/swa/personal/reports', $this->reportPayload(null, $officeHead->id, ['Program Manager']))
            ->assertCreated();

        $reportId = $createResponse->json('data.id');

        $this->actingAs($admin)
            ->putJson("/api/swa/personal/reports/{$reportId}", [
                'period_start_date' => '2026-04-06',
                'period_end_date' => '2026-04-08',
                'work_days' => ['monday', 'tuesday', 'wednesday'],
                'draft_rows' => $this->reportPayload(['2026-04-06', '2026-04-07', '2026-04-08'], $officeHead->id)['draft_rows'],
            ])
            ->assertOk()
            ->assertJsonPath('data.id', $reportId)
            ->assertJsonPath('data.period_start_date', '2026-04-06')
            ->assertJsonPath('data.period_end_date', '2026-04-08')
            ->assertJsonPath('data.signatory_name_underline', true)
            ->assertJsonPath('data.signatory_show_designation', true)
            ->assertJsonPath('data.signatory_show_office', true)
            ->assertJsonPath('data.signatory_info_order', 'designation_first');

        $report = SwaReport::query()->findOrFail($reportId);

        $this->assertSame('2026-04-06', $report->period_start_date?->toDateString());
        $this->assertSame('2026-04-08', $report->period_end_date?->toDateString());
        $this->assertSame(['monday', 'tuesday', 'wednesday'], $report->work_days);
        // Re-saving re-freezes the snapshot from the office head (both of
        // its plain titles), with the fixed display flags.
        $this->assertSame(['Program Manager', 'Scholarship Coordinator'], $report->signatory_titles);
        $this->assertTrue($report->signatory_name_underline);
        $this->assertTrue($report->signatory_show_designation);
        $this->assertTrue($report->signatory_show_office);
        $this->assertSame('designation_first', $report->signatory_info_order);
        $this->assertSame(15, SwaReportTaskDailyValue::query()->count());
        $this->assertDatabaseMissing('swa_report_task_daily_values', [
            'work_date' => '2026-04-01',
        ]);

        $this->actingAs($admin)
            ->deleteJson("/api/swa/personal/reports/{$reportId}")
            ->assertOk();

        $this->assertDatabaseMissing('swa_reports', ['id' => $reportId]);
        $this->assertSame(0, SwaReportTask::query()->count());
        $this->assertSame(0, SwaReportTaskDailyValue::query()->count());
    }

    public function test_admin_can_update_and_delete_employee_swa(): void
    {
        /** @var User $admin */
        $admin = User::factory()->createOne([
            'username' => 'swa-admin-employee-update',
        ]);
        $admin->assignRole('admin');
        $officeHead = $this->officeHeadSignatory();

        $employee = Employee::query()->create([
            'employee_no' => 'EMP-002',
            'first_name' => 'Jose',
            'last_name' => 'Reyes',
            'office' => 'Scholarship Program',
            'designation' => 'Administrative Officer',
            'employee_type' => 'contract_of_service',
            'is_active' => true,
        ]);

        $this->actingAs($admin)
            ->putJson("/api/swa/employees/{$employee->id}/tasks", ['tasks' => $this->taskPayload()])
            ->assertOk();

        $createResponse = $this->actingAs($admin)
            ->postJson("/api/swa/employees/{$employee->id}/reports", $this->reportPayload(null, $officeHead->id, ['Program Manager']))
            ->assertCreated();

        $reportId = $createResponse->json('data.id');

        $this->actingAs($admin)
            ->putJson("/api/swa/employees/{$employee->id}/reports/{$reportId}", [
                'period_start_date' => '2026-04-06',
                'period_end_date' => '2026-04-08',
                'work_days' => ['monday', 'tuesday', 'wednesday'],
                'draft_rows' => $this->reportPayload(['2026-04-06', '2026-04-07', '2026-04-08'], $officeHead->id)['draft_rows'],
            ])
            ->assertOk()
            ->assertJsonPath('data.id', $reportId)
            ->assertJsonPath('data.period_start_date', '2026-04-06');

        $employeeReport = SwaReport::query()->findOrFail($reportId);
        // Re-saving re-freezes the snapshot from the office head (both of
        // its plain titles), not the titles submitted with the request.
        $this->assertSame(['Program Manager', 'Scholarship Coordinator'], $employeeReport->signatory_titles);

        $this->actingAs($admin)
            ->deleteJson("/api/swa/employees/{$employee->id}/reports/{$reportId}")
            ->assertOk();

        $this->assertDatabaseMissing('swa_reports', ['id' => $reportId]);
    }

    public function test_employee_swa_search_requires_query_and_only_returns_cos_employees(): void
    {
        /** @var User $admin */
        $admin = User::factory()->createOne([
            'username' => 'swa-admin-search',
        ]);
        $admin->assignRole('admin');

        Employee::query()->create([
            'employee_no' => 'COS-001',
            'first_name' => 'Lara',
            'last_name' => 'Santos',
            'office' => 'Scholarship Program',
            'designation' => 'Program Aide',
            'employee_type' => 'contract_of_service',
            'is_active' => true,
        ]);

        Employee::query()->create([
            'employee_no' => 'PB-001',
            'first_name' => 'Lara',
            'last_name' => 'Cruz',
            'office' => 'Scholarship Program',
            'designation' => 'Program Aide',
            'employee_type' => 'project_based',
            'is_active' => true,
        ]);

        $this->actingAs($admin)
            ->getJson('/api/swa/employees')
            ->assertOk()
            ->assertJsonCount(0, 'data')
            ->assertJsonPath('filtered_total', 0);

        $this->actingAs($admin)
            ->getJson('/api/swa/employees?search=Lara')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.employee_no', 'COS-001')
            ->assertJsonPath('data.0.employee_type', 'contract_of_service');
    }

    private function officeHeadSignatory(): Signatory
    {
        return Signatory::query()->create([
            'part' => 'A',
            'name' => 'Ana Garcia',
            'office' => 'Office of the Governor',
            'title' => ['Program Manager', 'Scholarship Coordinator'],
        ]);
    }

    private function taskPayload(): array
    {
        return [
            ['sort_order' => 1, 'task_name' => 'Prepare accomplishment report', 'task_type' => 'countable'],
            ['sort_order' => 2, 'task_name' => 'File service records', 'task_type' => 'countable'],
            ['sort_order' => 3, 'task_name' => 'Attend meetings', 'task_type' => 'check_blank'],
            ['sort_order' => 4, 'task_name' => 'Review submissions', 'task_type' => 'countable'],
            ['sort_order' => 5, 'task_name' => 'Submit end-of-day summary', 'task_type' => 'check_blank'],
        ];
    }

    private function reportPayload(?array $dates = null, ?int $officeHeadId = null, ?array $signatoryTitles = null, array $overrides = []): array
    {
        $dates = $dates ?? ['2026-04-01', '2026-04-02', '2026-04-06', '2026-04-07'];

        return array_merge([
            'period_start_date' => '2026-04-01',
            'period_end_date' => '2026-04-07',
            'office_head_id' => $officeHeadId,
            'signatory_titles' => $signatoryTitles,
            'signatory_name_underline' => true,
            'signatory_show_designation' => true,
            'signatory_show_office' => true,
            'signatory_info_order' => 'designation_first',
            'work_days' => ['monday', 'tuesday', 'wednesday', 'thursday'],
            'draft_rows' => [
                [
                    'sort_order' => 1,
                    'daily_values' => collect($dates)->map(fn ($date, $index) => [
                        'work_date' => $date,
                        'numeric_value' => $index + 1,
                        'mark_value' => null,
                    ])->all(),
                ],
                [
                    'sort_order' => 2,
                    'daily_values' => collect($dates)->map(fn ($date, $index) => [
                        'work_date' => $date,
                        'numeric_value' => ($index + 1) * 2,
                        'mark_value' => null,
                    ])->all(),
                ],
                [
                    'sort_order' => 3,
                    'daily_values' => collect($dates)->map(fn ($date, $index) => [
                        'work_date' => $date,
                        'numeric_value' => null,
                        'mark_value' => $index % 2 === 0 ? 'check' : 'dash',
                    ])->all(),
                ],
                [
                    'sort_order' => 4,
                    'daily_values' => collect($dates)->map(fn ($date, $index) => [
                        'work_date' => $date,
                        'numeric_value' => ($index + 1) * 3,
                        'mark_value' => null,
                    ])->all(),
                ],
                [
                    'sort_order' => 5,
                    'daily_values' => collect($dates)->map(fn ($date, $index) => [
                        'work_date' => $date,
                        'numeric_value' => null,
                        'mark_value' => $index % 2 === 0 ? 'dash' : 'check',
                    ])->all(),
                ],
            ],
        ], $overrides);
    }
}
