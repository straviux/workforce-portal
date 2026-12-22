<script setup>
import { computed, onMounted, ref } from 'vue';
import { Head, Link, usePage } from '@inertiajs/vue3';
import axios from 'axios';
import { useToast } from 'primevue/usetoast';
import WorkforceLayout from '@/Layouts/WorkforceLayout.vue';
import DtrWorkspace from '@/Pages/Dtr/Modal/DtrWorkspace.vue';
import { useActionButton } from '@/Composables/useActionButton';

defineOptions({ layout: WorkforceLayout });

const toast = useToast();
const page = usePage();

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
const subject = ref(null);
const reports = ref([]);
const calendarEvents = ref([]);
const officeHeads = ref([]);

const currentPermissions = computed(() => page.props.auth?.user?.permissions ?? []);
const canManageDtr = computed(() => currentPermissions.value.includes('dtr.manage'));

onMounted(fetchSetup);

async function fetchSetup() {
    loadingSetup.value = true;

    try {
        const { data } = await axios.get('/api/dtr/personal');
        subject.value = data.subject ?? null;
        reports.value = data.reports ?? [];
        calendarEvents.value = data.calendar_events ?? [];
        officeHeads.value = data.office_heads ?? [];
    } catch (error) {
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: error.response?.data?.message ?? 'Could not load personal DTR workspace.',
            life: 4000,
        });
    } finally {
        loadingSetup.value = false;
    }
}

async function handleSaveReport(payload, callbacks = {}) {
    if (!canManageDtr.value || saveReportAction.state !== 'idle') return;

    try {
        await saveReportAction.run(async () => {
            await axios.post('/api/dtr/personal/reports', payload);
            await fetchSetup();

            toast.add({ severity: 'success', summary: 'Generated', detail: 'Personal DTR generated.', life: 3000 });
        });
    } catch (error) {
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: extractErrorMessage(error, 'Could not generate personal DTR.'),
            life: 4000,
        });
        callbacks.onError?.(error);
        return;
    }

    // After the full morph cycle, so the "Saved" state is visible first.
    callbacks.onSuccess?.();
}

async function handleUpdateReport(payload, callbacks = {}) {
    if (!canManageDtr.value || updateReportAction.state !== 'idle') return;

    try {
        await updateReportAction.run(async () => {
            const { report_id: reportId, ...reportPayload } = payload;

            await axios.put(`/api/dtr/personal/reports/${reportId}`, reportPayload);
            await fetchSetup();

            toast.add({ severity: 'success', summary: 'Updated', detail: 'Personal DTR updated.', life: 3000 });
        });
    } catch (error) {
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: extractErrorMessage(error, 'Could not update personal DTR.'),
            life: 4000,
        });
        callbacks.onError?.(error);
        return;
    }

    // After the full morph cycle, so the "Updated" state is visible first.
    callbacks.onSuccess?.();
}

async function handleDeleteReport(payload, callbacks = {}) {
    if (!canManageDtr.value) return;

    deletingReport.value = true;

    try {
        const reportId = payload?.report_id ?? payload;

        await axios.delete(`/api/dtr/personal/reports/${reportId}`);
        await fetchSetup();

        toast.add({ severity: 'success', summary: 'Deleted', detail: 'Personal DTR deleted.', life: 3000 });
        callbacks.onSuccess?.();
    } catch (error) {
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: extractErrorMessage(error, 'Could not delete personal DTR.'),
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

    <Head title="Personal DTR" />

    <div class="flex items-center justify-between mb-5 gap-4">
        <div>
            <h1 class="text-xl font-bold text-surface-800 dark:text-surface-50">Personal DTR</h1>
            <p class="text-sm text-surface-400 mt-0.5">Log daily time in/out and generate your own Daily Time Record.</p>
        </div>
        <Link :href="route('dtr.index')"
            class="text-sm font-medium text-surface-500 hover:text-surface-800 dark:hover:text-surface-100 shrink-0">
            Back to DTR
        </Link>
    </div>

    <div v-if="loadingSetup" class="ios-section pb-4">
        <div class="ios-card p-8 text-center text-surface-400">
            <AppIcon name="LoaderCircle" :size="36" class="animate-spin block mb-3" />
            <p class="text-sm">Loading personal DTR workspace…</p>
        </div>
    </div>

    <DtrWorkspace v-else module-type="personal" :subject="subject" :reports="reports"
        :calendar-events="calendarEvents" :office-heads="officeHeads" :can-manage="canManageDtr"
        :is-saving-report="isSavingReport" :is-deleting-report="deletingReport"
        :save-action="saveReportActionState" :update-action="updateReportActionState"
        @save-report="handleSaveReport" @update-report="handleUpdateReport"
        @delete-report="handleDeleteReport" />
</template>
