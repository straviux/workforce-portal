<?php

namespace Tests\Feature;

use App\Models\CalendarEvent;
use App\Models\Certification;
use App\Models\Office;
use App\Models\Signatory;
use App\Models\User;
use Database\Seeders\PermissionsSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class AccessManagementTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->seed(PermissionsSeeder::class);
    }

    public function test_staff_cannot_access_user_and_role_management_endpoints(): void
    {
        $staff = $this->makeStaffUser('staff-viewer');

        $this->actingAs($staff)
            ->getJson('/api/users')
            ->assertForbidden();

        $this->actingAs($staff)
            ->getJson('/api/roles')
            ->assertForbidden();
    }

    public function test_staff_can_view_reference_modules_but_cannot_modify_them(): void
    {
        $staff = $this->makeStaffUser('staff-reference-viewer');

        $this->actingAs($staff)
            ->getJson('/api/employees')
            ->assertOk();

        $this->actingAs($staff)
            ->getJson('/api/responsibility-centers')
            ->assertOk();

        $this->actingAs($staff)
            ->getJson('/api/signatories')
            ->assertOk();

        $this->actingAs($staff)
            ->postJson('/api/employees', [])
            ->assertForbidden();

        $this->actingAs($staff)
            ->postJson('/api/responsibility-centers', [])
            ->assertForbidden();

        $this->actingAs($staff)
            ->postJson('/api/signatories', [])
            ->assertForbidden();
    }

    public function test_admin_can_access_certifications_calendar_and_swa_pages(): void
    {
        $admin = $this->makeAdminUser();

        $this->actingAs($admin)
            ->get('/certifications')
            ->assertOk();

        $this->actingAs($admin)
            ->get('/certifications/non-ros')
            ->assertOk();

        $this->actingAs($admin)
            ->get('/calendar')
            ->assertOk();

        $this->actingAs($admin)
            ->get('/swa')
            ->assertOk();

        $this->actingAs($admin)
            ->get('/dtr')
            ->assertOk();

        $this->actingAs($admin)
            ->get('/dtr/personal')
            ->assertOk();

        $this->actingAs($admin)
            ->get('/dtr/employee')
            ->assertOk();
    }

    public function test_staff_cannot_access_certifications_calendar_and_swa_pages_by_default(): void
    {
        $staff = $this->makeStaffUser('staff-blank-modules');

        $this->actingAs($staff)
            ->get('/certifications')
            ->assertForbidden();

        $this->actingAs($staff)
            ->get('/certifications/non-ros')
            ->assertForbidden();

        $this->actingAs($staff)
            ->get('/calendar')
            ->assertForbidden();

        $this->actingAs($staff)
            ->get('/swa')
            ->assertForbidden();

        $this->actingAs($staff)
            ->get('/dtr')
            ->assertForbidden();

        $this->actingAs($staff)
            ->get('/dtr/personal')
            ->assertForbidden();

        $this->actingAs($staff)
            ->get('/dtr/employee')
            ->assertForbidden();
    }

    public function test_admin_can_create_and_list_calendar_events(): void
    {
        $admin = $this->makeAdminUser();

        $this->actingAs($admin)
            ->postJson('/api/calendar', [
                'event_date' => '2026-07-01',
                'title' => 'City Charter Day',
                'event_type' => 'local_holiday',
                'description' => 'Declared local holiday for city charter celebration.',
            ])
            ->assertCreated()
            ->assertJsonPath('data.title', 'City Charter Day')
            ->assertJsonPath('data.event_type', 'local_holiday');

        $this->actingAs($admin)
            ->getJson('/api/calendar?search=Charter')
            ->assertOk()
            ->assertJsonPath('filtered_total', 1)
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.title', 'City Charter Day');

        $savedEvent = CalendarEvent::query()->sole();

        $this->assertSame('City Charter Day', $savedEvent->title);
        $this->assertSame('local_holiday', $savedEvent->event_type);
        $this->assertSame('2026-07-01', $savedEvent->event_date?->toDateString());
    }

    public function test_admin_can_create_and_list_non_ros_certification_records(): void
    {
        $admin = $this->makeAdminUser();

        $officeHead = Signatory::query()->create([
            'part' => 'A',
            'name' => 'Juan Dela Cruz',
            'office' => 'Office of the Governor',
            'title' => ['Administrative Officer V'],
        ]);

        // Signatory fields in the payload are ignored: the snapshot is
        // frozen from the Offices module (the office's assigned head,
        // else its main office's head, falling back to the first Part A
        // head), with fixed display flags, so the assertions below check
        // the snapshot values, not the submitted ones.
        $this->actingAs($admin)
            ->postJson('/api/certifications/non-ros', [
                'subject_honorific' => 'Ms.',
                'subject_firstname' => 'Maria',
                'subject_middlename' => 'Mae',
                'subject_lastname' => 'Santos',
                'designation' => 'Administrative Aide VI',
                'office' => 'Human Resource Management Office',
                'issued_date' => '2026-04-24',
            ])
            ->assertCreated()
            ->assertJsonPath('data.subject_name', 'Maria Mae Santos')
            ->assertJsonPath('data.subject_honorific', 'Ms.')
            ->assertJsonPath('data.subject_firstname', 'Maria')
            ->assertJsonPath('data.subject_middlename', 'Mae')
            ->assertJsonPath('data.subject_lastname', 'Santos')
            ->assertJsonPath('data.signatory_name', 'Juan Dela Cruz')
            ->assertJsonPath('data.signatory_titles', ['Administrative Officer V'])
            ->assertJsonPath('data.signatory_name_underline', true)
            ->assertJsonPath('data.signatory_show_designation', true)
            ->assertJsonPath('data.signatory_show_office', true)
            ->assertJsonPath('data.signatory_info_order', 'designation_first');

        $this->assertDatabaseHas('certifications', [
            'certification_type' => 'non_ros',
            'subject_name' => 'Maria Mae Santos',
            'subject_honorific' => 'Ms.',
            'subject_firstname' => 'Maria',
            'subject_middlename' => 'Mae',
            'subject_lastname' => 'Santos',
            'designation' => 'Administrative Aide VI',
            'office' => 'Human Resource Management Office',
        ]);

        $savedCertification = Certification::query()->sole();
        $this->assertSame(['Administrative Officer V'], $savedCertification->signatory_titles);
        $this->assertTrue($savedCertification->signatory_name_underline);
        $this->assertTrue($savedCertification->signatory_show_designation);
        $this->assertTrue($savedCertification->signatory_show_office);
        $this->assertSame('designation_first', $savedCertification->signatory_info_order);

        $this->actingAs($admin)
            ->getJson('/api/certifications/non-ros')
            ->assertOk()
            ->assertJsonPath('filtered_total', 1)
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.subject_name', 'Maria Mae Santos')
            ->assertJsonPath('data.0.subject_honorific', 'Ms.')
            ->assertJsonPath('data.0.subject_firstname', 'Maria')
            ->assertJsonPath('data.0.subject_middlename', 'Mae')
            ->assertJsonPath('data.0.subject_lastname', 'Santos')
            ->assertJsonPath('data.0.signatory_titles', ['Administrative Officer V'])
            ->assertJsonPath('data.0.signatory_name_underline', true)
            ->assertJsonPath('data.0.signatory_show_designation', true)
            ->assertJsonPath('data.0.signatory_info_order', 'designation_first')
            ->assertJsonPath('office_heads.0.name', 'Juan Dela Cruz')
            ->assertJsonPath('office_heads.0.title', 'Administrative Officer V');

        $this->assertSame(1, Certification::query()->count());
    }

    public function test_non_ros_certification_list_handles_scoped_signatory_titles(): void
    {
        $admin = $this->makeAdminUser();

        Signatory::query()->create([
            'part' => 'A',
            'name' => 'Juan Dela Cruz',
            'office' => 'Office of the Governor',
            'title' => [
                ['text' => 'Program Manager', 'scopes' => ['personal_swa']],
                ['text' => 'Administrative Officer V', 'scopes' => ['certification']],
            ],
        ]);

        $this->actingAs($admin)
            ->getJson('/api/certifications/non-ros')
            ->assertOk()
            ->assertJsonPath('office_heads.0.titles', ['Administrative Officer V'])
            ->assertJsonPath('office_heads.0.title', 'Administrative Officer V');
    }

    public function test_non_ros_certification_uses_only_certification_scoped_titles(): void
    {
        $admin = $this->makeAdminUser();

        Signatory::query()->create([
            'part' => 'A',
            'name' => 'Nur-Aina S. Ibrahim',
            'office' => 'Office of the Governor',
            'title' => [
                ['text' => 'Program Manager', 'scopes' => ['employee_swa']],
                ['text' => 'YAKAP sa Edukasyon', 'scopes' => ['employee_swa']],
                ['text' => 'Executive Assistant II', 'scopes' => ['certification']],
            ],
        ]);

        $this->actingAs($admin)
            ->postJson('/api/certifications/non-ros', [
                'subject_honorific' => 'Ms.',
                'subject_firstname' => 'Maria',
                'subject_middlename' => 'Mae',
                'subject_lastname' => 'Santos',
                'designation' => 'Administrative Aide VI',
                'office' => 'Human Resource Management Office',
                'issued_date' => '2026-04-24',
            ])
            ->assertCreated()
            ->assertJsonPath('data.signatory_titles', ['Executive Assistant II']);
    }

    public function test_non_ros_certification_uses_selected_office_head(): void
    {
        $admin = $this->makeAdminUser();

        $defaultHead = Signatory::query()->create([
            'part' => 'A',
            'name' => 'Juan Dela Cruz',
            'office' => 'Office of the Governor',
            'title' => [
                ['text' => 'Administrative Officer V', 'scopes' => ['certification']],
            ],
        ]);

        $selectedHead = Signatory::query()->create([
            'part' => 'A',
            'name' => 'Maria R. Perez',
            'office' => 'Provincial Administrator Office',
            'title' => [
                ['text' => 'Provincial Administrator', 'scopes' => ['certification']],
                ['text' => 'Program Manager', 'scopes' => ['employee_swa']],
            ],
        ]);

        Office::query()->create([
            'name' => 'Human Resource Management Office',
            'office_head_signatory_id' => $defaultHead->id,
        ]);

        $this->actingAs($admin)
            ->postJson('/api/certifications/non-ros', [
                'subject_honorific' => 'Ms.',
                'subject_firstname' => 'Maria',
                'subject_middlename' => 'Mae',
                'subject_lastname' => 'Santos',
                'designation' => 'Administrative Aide VI',
                'office' => 'Human Resource Management Office',
                'issued_date' => '2026-04-24',
                'office_head_signatory_id' => $selectedHead->id,
            ])
            ->assertCreated()
            ->assertJsonPath('data.office_head_signatory_id', $selectedHead->id)
            ->assertJsonPath('data.signatory_name', 'Maria R. Perez')
            ->assertJsonPath('data.signatory_titles', ['Provincial Administrator']);
    }

    public function test_admin_can_save_office_line_scope_toggles_for_office_heads(): void
    {
        $admin = $this->makeAdminUser();

        $response = $this->actingAs($admin)
            ->postJson('/api/signatories/office-heads', [
                'name' => 'Juan Dela Cruz',
                'office' => 'Office of the Governor',
                'title' => [
                    ['text' => 'Program Manager', 'scopes' => ['personal_swa']],
                ],
                'office_scopes' => ['personal_swa', 'dtr'],
            ])
            ->assertCreated()
            ->assertJsonPath('data.office_scopes', ['personal_swa', 'dtr']);

        $head = Signatory::query()->findOrFail($response->json('data.id'));
        $this->assertSame(['personal_swa', 'dtr'], $head->office_scopes);

        $this->actingAs($admin)
            ->patchJson("/api/signatories/office-heads/{$head->id}", [
                'name' => 'Juan Dela Cruz',
                'office' => 'Office of the Governor',
                'title' => [
                    ['text' => 'Program Manager', 'scopes' => ['personal_swa']],
                ],
                'office_scopes' => ['certification'],
            ])
            ->assertOk()
            ->assertJsonPath('data.office_scopes', ['certification']);

        $this->assertSame(['certification'], $head->fresh()->office_scopes);
    }

    public function test_admin_can_update_non_ros_certification_signatory_snapshot_settings(): void
    {
        $admin = $this->makeAdminUser();

        $originalOfficeHead = Signatory::query()->create([
            'part' => 'A',
            'name' => 'Juan Dela Cruz',
            'office' => 'Office of the Governor',
            'title' => ['Administrative Officer V'],
        ]);

        $updatedOfficeHead = Signatory::query()->create([
            'part' => 'A',
            'name' => 'Maria R. Perez',
            'office' => 'Provincial Administrator Office',
            'title' => ['Provincial Administrator'],
        ]);

        $certification = Certification::query()->create([
            'certification_type' => 'non_ros',
            'subject_name' => 'Ana Marie Lopez',
            'subject_honorific' => 'Ms.',
            'subject_firstname' => 'Ana',
            'subject_middlename' => 'Marie',
            'subject_lastname' => 'Lopez',
            'designation' => 'Administrative Officer II',
            'office' => 'Human Resource Management Office',
            'issued_date' => '2026-04-24',
            'office_head_signatory_id' => $originalOfficeHead->id,
            'signatory_name' => $originalOfficeHead->name,
            'signatory_office' => $originalOfficeHead->office,
            'signatory_titles' => $originalOfficeHead->title,
            'signatory_show_designation' => true,
            'signatory_show_office' => true,
            'signatory_info_order' => 'designation_first',
            'created_by' => $admin->id,
            'updated_by' => $admin->id,
        ]);

        // The certification's office carries the updated head in the
        // Offices module, so the re-save resolves to Maria R. Perez.
        // Client-supplied signatory fields are ignored: the snapshot is
        // frozen from the Offices module with fixed display flags.
        Office::query()->create([
            'name' => 'Human Resource Management Office',
            'office_head_signatory_id' => $updatedOfficeHead->id,
        ]);

        $this->actingAs($admin)
            ->putJson("/api/certifications/non-ros/{$certification->id}", [
                'subject_honorific' => 'Ms.',
                'subject_firstname' => 'Ana',
                'subject_middlename' => 'Marie',
                'subject_lastname' => 'Lopez',
                'designation' => 'Administrative Officer II',
                'office' => 'Human Resource Management Office',
                'issued_date' => '2026-04-24',
            ])
            ->assertOk()
            ->assertJsonPath('data.subject_name', 'Ana Marie Lopez')
            ->assertJsonPath('data.subject_firstname', 'Ana')
            ->assertJsonPath('data.subject_middlename', 'Marie')
            ->assertJsonPath('data.subject_lastname', 'Lopez')
            ->assertJsonPath('data.signatory_name', 'Maria R. Perez')
            ->assertJsonPath('data.signatory_titles', ['Provincial Administrator'])
            ->assertJsonPath('data.signatory_name_underline', true)
            ->assertJsonPath('data.signatory_show_designation', true)
            ->assertJsonPath('data.signatory_show_office', true)
            ->assertJsonPath('data.signatory_info_order', 'designation_first');

        $certification->refresh();

        $this->assertSame($updatedOfficeHead->id, $certification->office_head_signatory_id);
        $this->assertSame('Ana Marie Lopez', $certification->subject_name);
        $this->assertSame('Ana', $certification->subject_firstname);
        $this->assertSame('Marie', $certification->subject_middlename);
        $this->assertSame('Lopez', $certification->subject_lastname);
        $this->assertSame('Maria R. Perez', $certification->signatory_name);
        $this->assertSame('Provincial Administrator Office', $certification->signatory_office);
        $this->assertSame(['Provincial Administrator'], $certification->signatory_titles);
        $this->assertTrue($certification->signatory_name_underline);
        $this->assertTrue($certification->signatory_show_designation);
        $this->assertTrue($certification->signatory_show_office);
        $this->assertSame('designation_first', $certification->signatory_info_order);
    }

    public function test_admin_can_delete_non_ros_certification_records(): void
    {
        $admin = $this->makeAdminUser();

        $officeHead = Signatory::query()->create([
            'part' => 'A',
            'name' => 'Maria R. Perez',
            'office' => 'Office of the Governor',
            'title' => ['Provincial Administrator'],
        ]);

        $certification = Certification::query()->create([
            'certification_type' => 'non_ros',
            'subject_name' => 'Ana Marie Lopez',
            'subject_honorific' => 'Ms.',
            'subject_firstname' => 'Ana',
            'subject_middlename' => 'Marie',
            'subject_lastname' => 'Lopez',
            'designation' => 'Administrative Officer II',
            'office' => 'Human Resource Management Office',
            'issued_date' => '2026-04-24',
            'office_head_signatory_id' => $officeHead->id,
            'signatory_name' => $officeHead->name,
            'signatory_office' => $officeHead->office,
            'signatory_titles' => $officeHead->title,
            'created_by' => $admin->id,
            'updated_by' => $admin->id,
        ]);

        $this->actingAs($admin)
            ->deleteJson("/api/certifications/non-ros/{$certification->id}")
            ->assertOk()
            ->assertJsonPath('message', 'Certification deleted.');

        $this->assertSoftDeleted('certifications', [
            'id' => $certification->id,
        ]);
    }

    public function test_admin_can_create_update_and_delete_users_with_roles(): void
    {
        $admin = $this->makeAdminUser();

        $createResponse = $this->actingAs($admin)->postJson('/api/users', [
            'name' => 'Access Clerk',
            'username' => 'access-clerk',
            'email' => 'clerk@example.com',
            'password' => 'secret123',
            'password_confirmation' => 'secret123',
            'role_names' => ['staff'],
        ]);

        $createResponse
            ->assertCreated()
            ->assertJsonPath('data.username', 'access-clerk');

        $user = User::query()->where('username', 'access-clerk')->firstOrFail();

        $this->assertTrue($user->hasRole('staff'));

        $updateResponse = $this->actingAs($admin)->putJson("/api/users/{$user->id}", [
            'name' => 'Access Clerk Updated',
            'username' => 'access-clerk',
            'email' => 'clerk.updated@example.com',
            'role_names' => ['admin'],
        ]);

        $updateResponse
            ->assertOk()
            ->assertJsonPath('data.name', 'Access Clerk Updated');

        $user->refresh();

        $this->assertSame('clerk.updated@example.com', $user->email);
        $this->assertTrue($user->hasRole('admin'));

        $this->actingAs($admin)
            ->deleteJson("/api/users/{$user->id}")
            ->assertOk();

        $this->assertDatabaseMissing('users', [
            'id' => $user->id,
        ]);
    }

    public function test_admin_cannot_delete_their_current_account(): void
    {
        $admin = $this->makeAdminUser();

        $this->actingAs($admin)
            ->deleteJson("/api/users/{$admin->id}")
            ->assertStatus(422)
            ->assertJsonPath('message', 'You cannot delete your current account.');
    }

    public function test_admin_can_create_update_and_delete_roles(): void
    {
        $admin = $this->makeAdminUser();

        $createResponse = $this->actingAs($admin)->postJson('/api/roles', [
            'name' => 'finance_reviewer',
            'permissions' => ['users.view', 'roles.view'],
        ]);

        $createResponse
            ->assertCreated()
            ->assertJsonPath('data.name', 'finance_reviewer');

        $role = Role::query()->where('name', 'finance_reviewer')->firstOrFail();

        $this->assertTrue($role->hasPermissionTo('users.view'));
        $this->assertTrue($role->hasPermissionTo('roles.view'));

        $updateResponse = $this->actingAs($admin)->putJson("/api/roles/{$role->id}", [
            'name' => 'finance_reviewer_lead',
            'permissions' => ['users.view', 'users.manage'],
        ]);

        $updateResponse
            ->assertOk()
            ->assertJsonPath('data.name', 'finance_reviewer_lead');

        $role->refresh();

        $this->assertSame('finance_reviewer_lead', $role->name);
        $this->assertTrue($role->hasPermissionTo('users.manage'));
        $this->assertFalse($role->hasPermissionTo('roles.view'));

        $this->actingAs($admin)
            ->deleteJson("/api/roles/{$role->id}")
            ->assertOk();

        $this->assertDatabaseMissing('roles', [
            'id' => $role->id,
        ]);
    }

    public function test_assigned_roles_cannot_be_deleted(): void
    {
        $admin = $this->makeAdminUser();

        $this->actingAs($admin)->postJson('/api/roles', [
            'name' => 'assigned_role',
            'permissions' => ['users.view'],
        ])->assertCreated();

        $assignedRole = Role::query()->where('name', 'assigned_role')->firstOrFail();

        $user = User::factory()->createOne([
            'username' => 'assigned-staff',
        ]);
        $user->assignRole($assignedRole);

        $this->actingAs($admin)
            ->deleteJson("/api/roles/{$assignedRole->id}")
            ->assertStatus(422)
            ->assertJsonPath('message', 'Remove this role from assigned users before deleting it.');
    }

    public function test_system_roles_cannot_be_renamed_or_deleted(): void
    {
        $admin = $this->makeAdminUser();
        $adminRole = Role::query()->where('name', 'admin')->firstOrFail();

        $this->actingAs($admin)
            ->putJson("/api/roles/{$adminRole->id}", [
                'name' => 'admin-renamed',
                'permissions' => ['roles.view'],
            ])
            ->assertStatus(422)
            ->assertJsonPath('message', 'System roles cannot be renamed or deleted.');

        $this->actingAs($admin)
            ->deleteJson("/api/roles/{$adminRole->id}")
            ->assertStatus(422)
            ->assertJsonPath('message', 'System roles cannot be renamed or deleted.');
    }

    private function makeAdminUser(): User
    {
        $user = User::factory()->createOne([
            'username' => fake()->unique()->userName(),
        ]);
        $user->assignRole('admin');

        return $user;
    }

    private function makeStaffUser(string $username): User
    {
        $user = User::factory()->createOne([
            'username' => $username,
        ]);
        $user->assignRole('staff');

        return $user;
    }
}
