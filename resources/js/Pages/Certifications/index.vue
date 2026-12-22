<template>

    <Head title="Certifications" />

    <div class="flex items-center justify-between mb-5 gap-4">
        <div>
            <h1 class="text-xl font-bold text-surface-800 dark:text-surface-50">Certifications</h1>
            <p class="text-sm text-surface-400 mt-0.5">Choose a certification submodule to manage its records.</p>
        </div>
    </div>

    <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <Link :href="route('certifications.non-ros')"
            class="ios-card p-5 text-left transition-all hover:-translate-y-0.5 hover:shadow-lg cursor-pointer">
            <div class="flex items-start justify-between gap-4">
                <div class="flex items-start gap-3 min-w-0">
                    <div
                        class="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300 flex items-center justify-center shrink-0">
                        <AppIcon name="FilePen" :size="18" />
                    </div>
                    <div class="min-w-0">
                        <div class="flex items-center gap-2 flex-wrap">
                            <p class="text-base font-semibold text-surface-800 dark:text-surface-100">Certification for
                                Non-ROS</p>
                            <Tag value="Available" severity="success" />
                        </div>
                        <p class="text-sm text-surface-500 mt-1">
                            Manual entries for Non-ROS certifications with saved print records.
                        </p>
                    </div>
                </div>

                <AppIcon name="ChevronRight" :size="18" class="text-surface-400 mt-1" />
            </div>

            <div class="mt-4 flex flex-wrap items-center gap-2 text-xs text-surface-500">
                <Tag :value="`${savedTotal} saved`" severity="secondary" />
                <span>{{ officeHeads.length }} office head{{ officeHeads.length !== 1 ? 's' : '' }} configured</span>
            </div>
        </Link>
    </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { Head, Link } from '@inertiajs/vue3';
import axios from 'axios';
import { useToast } from 'primevue/usetoast';
import WorkforceLayout from '@/Layouts/WorkforceLayout.vue';

defineOptions({ layout: WorkforceLayout });

const toast = useToast();

const savedTotal = ref(0);
const officeHeads = ref([]);

onMounted(fetchHubCounts);

// The hub only needs the counts for the card; the registry itself
// lives on the dedicated Non-ROS page and fetches its own list.
async function fetchHubCounts() {
    try {
        const { data } = await axios.get('/api/certifications/non-ros', { params: { page: 1, per_page: 1 } });
        savedTotal.value = data.filtered_total ?? 0;
        officeHeads.value = data.office_heads ?? [];
    } catch {
        toast.add({ severity: 'error', summary: 'Error', detail: 'Could not load certification counts.', life: 3500 });
    }
}
</script>
