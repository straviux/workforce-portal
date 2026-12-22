<?php

namespace Tests\Feature;

use App\Models\CalendarEvent;
use App\Models\DtrReport;
use App\Models\Signatory;
use App\Models\User;
use Database\Seeders\PermissionsSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DtrWorkflowTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->seed(PermissionsSeeder::class);
    }

    public function test_dtr_report_uses_explicitly_chosen_office_head_signatory(): void
    {
        /** @var User $admin */
        $admin = User::factory()->createOne([
            'username' => 'dtr-explicit-head',
            'office' => 'Scholarship Program',
        ]);
        $admin->assignRole('admin');

        $defaultHead = Signatory::query()->create([
            'part' => 'A',
            'name' => 'Ana Garcia',
            'office' => 'Office of the Governor',
            'title' => ['Program Manager'],
        ]);
        $chosenHead = Signatory::query()->create([
            'part' => 'A',
            'name' => 'Ben Cruz',
            'office' => 'Office of the Governor',
            'title' => ['Deputy Program Manager'],
        ]);

        $response = $this->actingAs($admin)
            ->postJson('/api/dtr/personal/reports', [
                'period_start_date' => '2026-04-06',
                'period_end_date' => '2026-04-07',
                'work_days' => ['monday', 'tuesday'],
                'office_head_signatory_id' => $chosenHead->id,
                'daily_values' => [
                    [
                        'work_date' => '2026-04-06',
                        'am_arrival' => '08:00',
                        'am_departure' => '12:00',
                        'pm_arrival' => '13:00',
                        'pm_departure' => '17:00',
                        'undertime_hours' => 0,
                        'undertime_minutes' => 0,
                    ],
                    [
                        'work_date' => '2026-04-07',
                        'am_arrival' => '08:00',
                        'am_departure' => '12:00',
                        'pm_arrival' => '13:00',
                        'pm_departure' => '17:00',
                        'undertime_hours' => 0,
                        'undertime_minutes' => 0,
                    ],
                ],
            ])
            ->assertCreated();

        $report = DtrReport::query()->findOrFail($response->json('data.id'));
        $this->assertSame($chosenHead->id, $report->office_head_signatory_id);
        $this->assertSame('Ben Cruz', $report->signatory_name);
        $this->assertSame(['Deputy Program Manager'], $report->signatory_titles);
        $this->assertNotSame($defaultHead->id, $report->office_head_signatory_id);
    }

    public function test_half_day_event_keeps_date_but_blanks_that_half_times(): void
    {
        /** @var User $admin */
        $admin = User::factory()->createOne([
            'username' => 'dtr-half-day',
            'office' => 'Scholarship Program',
        ]);
        $admin->assignRole('admin');

        Signatory::query()->create([
            'part' => 'A',
            'name' => 'Ana Garcia',
            'office' => 'Office of the Governor',
            'title' => ['Program Manager'],
        ]);

        CalendarEvent::query()->create([
            'event_date' => '2026-04-06',
            'title' => 'Morning Holiday',
            'event_type' => 'legal_holiday',
            'day_portion' => 'am',
            'is_active' => true,
        ]);

        $response = $this->actingAs($admin)
            ->postJson('/api/dtr/personal/reports', [
                'period_start_date' => '2026-04-06',
                'period_end_date' => '2026-04-07',
                'work_days' => ['monday', 'tuesday'],
                'daily_values' => [
                    [
                        'work_date' => '2026-04-06',
                        'am_arrival' => '08:00',
                        'am_departure' => '12:00',
                        'pm_arrival' => '13:00',
                        'pm_departure' => '17:00',
                        'undertime_hours' => 0,
                        'undertime_minutes' => 0,
                    ],
                    [
                        'work_date' => '2026-04-07',
                        'am_arrival' => '08:00',
                        'am_departure' => '12:00',
                        'pm_arrival' => '13:00',
                        'pm_departure' => '17:00',
                        'undertime_hours' => 0,
                        'undertime_minutes' => 0,
                    ],
                ],
            ])
            ->assertCreated();

        $report = DtrReport::query()->findOrFail($response->json('data.id'));
        $values = $report->dailyValues()->orderBy('work_date')->get();

        $this->assertCount(2, $values, 'half-day date stays in the DTR');

        $halfDay = $values[0];
        $this->assertSame('2026-04-06', $halfDay->work_date->toDateString());
        $this->assertNull($halfDay->am_arrival, 'AM arrival is blank on a half-day AM event');
        $this->assertNull($halfDay->am_departure, 'AM departure is blank on a half-day AM event');
        $this->assertNotNull($halfDay->pm_arrival);
        $this->assertNotNull($halfDay->pm_departure);

        $fullDay = $values[1];
        $this->assertSame('2026-04-07', $fullDay->work_date->toDateString());
        $this->assertNotNull($fullDay->am_arrival);
        $this->assertNotNull($fullDay->pm_arrival);
    }
}
