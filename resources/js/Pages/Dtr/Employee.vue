<script setup>
import { computed, reactive, ref } from 'vue';
import { Head, Link, usePage } from '@inertiajs/vue3';
import axios from 'axios';
import { useToast } from 'primevue/usetoast';
import WorkforceLayout from '@/Layouts/WorkforceLayout.vue';
import DtrWorkspace from '@/Pages/Dtr/Modal/DtrWorkspace.vue';
import { useActionButton } from '@/Composables/useActionButton';

defineOptions({ layout: WorkforceLayout });

const toast = useToast();
const page = usePage();

const loadingEmployees = ref(false);
const loadingSetup = ref(false);
// Morph state for the workspace Generate dialog footer button. The
// request lives here, so the actions live here too; the workspace only
// renders the plain snapshots below (its idle labels stay "Save DTR" /
// "Update DTR", processing/success follow the Save/Update mapping).
const saveReportAction = useActionButton({ idleLabel: 'Save DTR', processingLabel: 'Saving...', successLabel: 'Saved' });
const updateReportAction = useActionButton({ idleLabel: 'Update DTR', processingLabel: 'Updating...', successLabel: 'Updated' });
const saveReportActionState = computed(() => ({
    state: saveReportAction.state,
    label: saveReportAction.label,
    loading: saveReportAction.loading,
    disabled: saveReportAction.disabled,
    morphClass: saveReportAction.morphClass,
}));
const updateReportActionState = computed(() => ({
    state: updateReportAction.state,
    label: updateReportAction.label,
    loading: updateReportAction.loading,
    disabled: updateReportAction.disabled,
    morphClass: updateReportAction.morphClass,
}));
const isSavingReport = computed(() => saveReportAction.disabled || updateReportAction.disabled);
const deletingReport = ref(false);
const employees = ref([]);
const selectedEmployeeId = ref(null);
const subject = ref(null);
const reports = ref([]);
const calendarEvents = ref([]);
const officeHeads = ref([]);
const filters = reactive({ search: '' });

const currentPermissions = computed(() => page.props.auth?.user?.permissions ?? []);
const canManageDtr = computed(() => currentPermissions.value.includes('dtr.manage'));
const hasSearchQuery = computed(() => filters.search.trim().length > 0);

async function fetchEmployees() {
    if (!hasSearchQuery.value) {
        employees.value = [];
        return;
    }

    loadingEmployees.value = true;

    try {
        const { data } = await axios.get('/api/dtr/employees', {
            params: {
                search: filters.search.trim(),
                per_page: 12,
            },
        });
        employees.value = data.data ?? [];
    } catch (error) {
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: error.response?.data?.message ?? 'Could not load employees for DTR.',
            life: 4000,
        });
    } finally {
        loadingEmployees.value = false;
    }
}

async function selectEmployee(employeeId) {
    selectedEmployeeId.value = employeeId;
    await fetchSetup();
}

async function fetchSetup() {
    if (!selectedEmployeeId.value) return;

    loadingSetup.value = true;

    try {
        const { data } = await axios.get(`/api/dtr/employees/${selectedEmployeeId.value}`);
        subject.value = data.subject ?? null;
        reports.value = data.reports ?? [];
        calendarEvents.value = data.calendar_events ?? [];
        officeHeads.value = data.office_heads ?? [];
    } catch (error) {
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: error.response?.data?.message ?? 'Could not load employee DTR workspace.',
            life: 4000,
        });
    } finally {
        loadingSetup.value = false;
    }
}

async function handleSaveReport(payload, callbacks = {}) {
    if (!canManageDtr.value || !selectedEmployeeId.value || saveReportAction.state !== 'idle') return;

    try {
        await saveReportAction.run(async () => {
            await axios.post(`/api/dtr/employees/${selectedEmployeeId.value}/reports`, payload);
            await fetchSetup();
            await fetchEmployees();

            toast.add({ severity: 'success', summary: 'Generated', detail: 'Employee DTR generated.', life: 3000 });
        });
    } catch (error) {
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: extractErrorMessage(error, 'Could not generate employee DTR.'),
            life: 4000,
        });
        callbacks.onError?.(error);
        return;
    }

    // After the full morph cycle, so the "Saved" state is visible first.
    callbacks.onSuccess?.();
}

async function handleUpdateReport(payload, callbacks = {}) {
    if (!canManageDtr.value || !selectedEmployeeId.value || updateReportAction.state !== 'idle') return;

    try {
        await updateReportAction.run(async () => {
            const { report_id: reportId, ...reportPayload } = payload;

            await axios.put(`/api/dtr/employees/${selectedEmployeeId.value}/reports/${reportId}`, reportPayload);
            await fetchSetup();

            toast.add({ severity: 'success', summary: 'Updated', detail: 'Employee DTR updated.', life: 3000 });
        });
    } catch (error) {
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: extractErrorMessage(error, 'Could not update employee DTR.'),
            life: 4000,
        });
        callbacks.onError?.(error);
        return;
    }

    // After the full morph cycle, so the "Updated" state is visible first.
    callbacks.onSuccess?.();
}

async function handleDeleteReport(payload, callbacks = {}) {
    if (!canManageDtr.value || !selectedEmployeeId.value) return;

    deletingReport.value = true;

    try {
        const reportId = payload?.report_id ?? payload;

        await axios.delete(`/api/dtr/employees/${selectedEmployeeId.value}/reports/${reportId}`);
        await fetchSetup();
        await fetchEmployees();

        toast.add({ severity: 'success', summary: 'Deleted', detail: 'Employee DTR deleted.', life: 3000 });
        callbacks.onSuccess?.();
    } catch (error) {
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: extractErrorMessage(error, 'Could not delete employee DTR.'),
            life: 4000,
        });
        callbacks.onError?.(error);
    } finally {
        deletingReport.value = false;
    }
}

function extractErrorMessage(error, fallback) {
    const message = error.response?.data?.message;
    const validationErrors = error.response?.data?.errors;

    if (validationErrors) {
        const firstError = Object.values(validationErrors)[0];
        if (Array.isArray(firstError)) {
            return firstError[0] ?? fallback;
        }

        return firstError ?? fallback;
    }

    return message ?? fallback;
}
</script>

<template>

    <Head title="Employee DTR" />

    <div class="flex items-center justify-between mb-5 gap-4">
        <div>
            <h1 class="text-xl font-bold text-surface-800 dark:text-surface-50">Employee DTR</h1>
            <p class="text-sm text-surface-400 mt-0.5">Encode time in/out and generate Daily Time Records on behalf of employees.</p>
        </div>
        <Link :href="route('dtr.index')"
            class="text-sm font-medium text-surface-500 hover:text-surface-800 dark:hover:text-surface-100 shrink-0">
            Back to DTR
        </Link>
    </div>

    <div class="ios-section pb-4">
        <p class="ios-section-label">Select Employee</p>
        <div class="ios-card p-4 space-y-4">
            <div class="flex gap-3 flex-wrap">
                <IconField class="flex-1 min-w-60">
                    <InputIcon><AppIcon name="Search" /></InputIcon>
                    <InputText v-model="filters.search" class="w-full"
                        placeholder="Search COS employee name, employee no., office, or designation"
                        @keyup.enter="fetchEmployees" />
                </IconField>

                <Button label="Search" class="rounded" size="small"
                    :loading="loadingEmployees" :disabled="!hasSearchQuery" @click="fetchEmployees"><template #icon><AppIcon name="Search" /></template></Button>
            </div>

            <div v-if="employees.length" class="grid gap-3 lg:grid-cols-2">
                <button v-for="employee in employees" :key="employee.id" type="button"
                    class="rounded-3xl border px-4 py-4 text-left transition"
                    :class="selectedEmployeeId === employee.id
                        ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/20'
                        : 'border-surface-200 bg-white dark:border-surface-800 dark:bg-surface-900 hover:border-surface-300 dark:hover:border-surface-700'"
                    @click="selectEmployee(employee.id)">
                    <div class="flex items-start justify-between gap-3">
                        <div>
                            <p class="font-medium text-surface-800 dark:text-surface-100">{{
                                employee.full_name }}</p>
                            <p class="text-xs text-surface-400 mt-1">
                                {{
                                    [employee.employee_no, employee.office, employee.designation]
                                        .filter(Boolean)
                                        .join(' · ') || 'Employee details unavailable'
                                }}
                            </p>
                        </div>

                        <div class="flex items-center gap-2 flex-wrap justify-end">
                            <Tag :value="`${employee.dtr_reports_count} records`"
                                severity="secondary" />
                        </div>
                    </div>
                </button>
            </div>

            <div v-else class="text-center py-8 text-surface-400">
                <AppIcon name="Users" :size="36" class="block mb-3" />
                <p class="text-sm">{{ hasSearchQuery ? `No COS employee subjects found.` : `Search for a
                    COS employee to start.` }}</p>
            </div>
        </div>
    </div>

    <div v-if="loadingSetup" class="ios-section pb-4">
        <div class="ios-card p-8 text-center text-surface-400">
            <AppIcon name="LoaderCircle" :size="36" class="animate-spin block mb-3" />
            <p class="text-sm">Loading employee DTR workspace…</p>
        </div>
    </div>

    <DtrWorkspace v-else-if="subject" module-type="employee" :subject="subject" :reports="reports"
        :calendar-events="calendarEvents" :office-heads="officeHeads" :can-manage="canManageDtr"
        :is-saving-report="isSavingReport" :is-deleting-report="deletingReport"
        :save-action="saveReportActionState" :update-action="updateReportActionState"
        @save-report="handleSaveReport" @update-report="handleUpdateReport"
        @delete-report="handleDeleteReport" />
</template>
