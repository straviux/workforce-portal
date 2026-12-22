<?php

use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\DashboardController;
use Illuminate\Support\Facades\Route;

// CSRF token endpoint (for refreshing stale tokens on SPAs)
Route::get('/csrf-token', fn () => response()->json(['token' => csrf_token()]));

// Auth
Route::get('/login', [AuthenticatedSessionController::class, 'create'])
    ->middleware('guest')
    ->name('login');

Route::post('/login', [AuthenticatedSessionController::class, 'store'])
    ->middleware('guest');

Route::post('/logout', [AuthenticatedSessionController::class, 'destroy'])
    ->middleware('auth')
    ->name('logout');

// Authenticated area
Route::middleware('auth')->group(function () {
    Route::get('/', [DashboardController::class, 'index'])->name('dashboard');

    Route::get('/profile', fn () => inertia('Profile/index'))->name('profile.edit');

    Route::get('/employee-fund-transactions', fn () => inertia('EmployeeFundTransactions/index'))
        ->middleware('check.permission:employee_fund_transactions.view')
        ->name('employee_fund_transactions.index');

    Route::get('/employees', fn () => inertia('Employees/index'))
        ->middleware('check.permission:employees.view')
        ->name('employees.index');

    Route::get('/responsibility-centers', fn () => inertia('ResponsibilityCenter/index'))
        ->middleware('check.permission:responsibility_centers.view')
        ->name('responsibility_centers.index');

    Route::get('/certifications', fn () => inertia('Certifications/index'))
        ->middleware('check.permission:certifications.view')
        ->name('certifications.index');

    Route::get('/certifications/non-ros', fn () => inertia('Certifications/NonRos'))
        ->middleware('check.permission:certifications.view')
        ->name('certifications.non-ros');

    Route::get('/calendar', fn () => inertia('Calendar/index'))
        ->middleware('check.permission:calendar.view')
        ->name('calendar.index');

    Route::get('/swa', fn () => inertia('Swa/index'))
        ->middleware('check.permission:swa.view')
        ->name('swa.index');

    Route::get('/swa/personal', fn () => inertia('Swa/Personal'))
        ->middleware('check.permission:swa.view')
        ->name('swa.personal');

    Route::get('/swa/employee', fn () => inertia('Swa/Employee'))
        ->middleware('check.permission:swa.view')
        ->name('swa.employee');

    Route::get('/dtr', fn () => inertia('Dtr/index'))
        ->middleware('check.permission:dtr.view')
        ->name('dtr.index');

    Route::get('/dtr/personal', fn () => inertia('Dtr/Personal'))
        ->middleware('check.permission:dtr.view')
        ->name('dtr.personal');

    Route::get('/dtr/employee', fn () => inertia('Dtr/Employee'))
        ->middleware('check.permission:dtr.view')
        ->name('dtr.employee');

    Route::get('/offices', fn () => inertia('Offices/index'))
        ->middleware('check.permission:offices.view')
        ->name('offices.index');

    Route::get('/settings/signatories', fn () => inertia('Settings/Signatories'))
        ->middleware('check.permission:signatories.view')
        ->name('settings.signatories');

    Route::get('/settings/users', fn () => inertia('Users/index'))
        ->middleware('check.permission:users.view')
        ->name('settings.users.index');

    Route::get('/settings/roles', fn () => inertia('Roles/index'))
        ->middleware('check.permission:roles.view')
        ->name('settings.roles.index');
});
