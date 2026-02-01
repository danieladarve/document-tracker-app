<template>
  <main>
    <div class="space-y-16 py-16 xl:space-y-20">
      <div>
        <div class="px-4 sm:px-6 lg:px-8">
          <div class="sm:flex sm:items-center">
            <div class="sm:flex-auto">
              <h1 class="text-base font-semibold leading-6 text-gray-900">
                Documents
              </h1>
              <p class="mt-2 text-sm text-gray-700">
                Manage your documents and track expiry dates
              </p>
            </div>
            <div class="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
              <RouterLink
                to="/documents/create"
                class="block rounded-md bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
              >
                Upload Document
              </RouterLink>
            </div>
          </div>

          <div class="mt-6">
            <StatusFilterTabs v-model="currentStatus" :tabs="tabs" />
          </div>

          <!-- Loading State -->
          <div v-if="isLoading" class="mt-8 text-center text-gray-500">
            Loading documents...
          </div>

          <!-- Empty State -->
          <div
            v-else-if="!documents?.length"
            class="mt-8 text-center text-gray-500"
          >
            <p>No documents found.</p>
            <RouterLink
              to="/documents/create"
              class="mt-2 inline-block text-indigo-600 hover:text-indigo-500"
            >
              Upload your first document
            </RouterLink>
          </div>

          <!-- Documents Table -->
          <div v-else class="mt-8">
            <DocumentsTable :documents="documents" />
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import { useQuery } from "@tanstack/vue-query";
import { RouterLink } from "vue-router";
import { documentsClient } from "../api";
import type { DocumentStatus } from "../types";
import StatusFilterTabs from "../components/StatusFilterTabs.vue";
import DocumentsTable from "../components/DocumentsTable.vue";

const tabs = [
  { label: "Expiring Soon", value: "expiring_soon" as DocumentStatus },
  { label: "Expired", value: "expired" as DocumentStatus },
  { label: "All", value: undefined },
  { label: "Archived", value: "archived" as DocumentStatus },
];

const currentStatus = ref<DocumentStatus | undefined>("expiring_soon");

const {
  data: documents,
  isLoading,
  refetch,
} = useQuery({
  queryKey: ["documents", currentStatus],
  queryFn: async () => {
    const response = await documentsClient.getDocuments(currentStatus.value);
    return response.data.data;
  },
});

watch(currentStatus, () => refetch());
</script>