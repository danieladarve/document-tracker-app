<template>
  <main>
    <div class="py-16">
      <div class="px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto">
        <div class="mb-8">
          <BackLink to="/home" label="Back to documents" />
        </div>

        <!-- Loading State -->
        <div v-if="isLoading" class="text-center text-gray-500">
          Loading document...
        </div>

        <!-- Error State -->
        <div v-else-if="isError" class="text-center text-red-500">
          Failed to load document.
        </div>

        <!-- Document Details -->
        <div v-else-if="document" class="bg-white shadow rounded-lg">
          <div class="px-6 py-5 border-b border-gray-200">
            <div class="flex items-center justify-between">
              <h1 class="text-xl font-semibold text-gray-900">
                {{ document.name }}
              </h1>
              <StatusBadge
                :status="document.status"
                :label="document.status_label"
              />
            </div>
          </div>

          <div class="px-6 py-5 space-y-4">
            <DescriptionItem
              label="Expiry Date"
              :value="formatDate(document.expires_at)"
            />

            <DescriptionItem
              v-if="document.archived_at"
              label="Archived On"
              :value="formatDate(document.archived_at)"
            />
          </div>

          <div class="px-6 py-4 bg-gray-50 rounded-b-lg flex justify-end gap-3">
            <button
              v-if="canArchive"
              @click="showArchiveConfirm = true"
              :disabled="archiveMutation.isPending.value"
              class="rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-500 disabled:opacity-50"
            >
              {{ archiveMutation.isPending.value ? "Archiving..." : "Archive Document" }}
            </button>
          </div>
        </div>

        <!-- Archive Confirmation Modal -->
        <ConfirmModal
          v-if="showArchiveConfirm"
          title="Archive Document?"
          :message="`This will archive &quot;${document?.name}&quot;. Archived documents can still be viewed but won't appear in the main list.`"
          confirm-label="Archive"
          @confirm="handleArchive"
          @cancel="showArchiveConfirm = false"
        />
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useQuery, useMutation, useQueryClient } from "@tanstack/vue-query";
import { useRouter } from "vue-router";
import { documentsClient } from "../api";
import { formatDate } from "../utils";
import BackLink from "../components/BackLink.vue";
import StatusBadge from "../components/StatusBadge.vue";
import DescriptionItem from "../components/DescriptionItem.vue";
import ConfirmModal from "../components/ConfirmModal.vue";

const props = defineProps<{ documentId: string }>();

const router = useRouter();
const queryClient = useQueryClient();
const showArchiveConfirm = ref(false);

const documentId = computed(() => Number(props.documentId));

const {
  data: document,
  isLoading,
  isError,
} = useQuery({
  queryKey: ["document", documentId],
  queryFn: async () => {
    const response = await documentsClient.getDocument(documentId.value);
    return response.data.data;
  },
});

const canArchive = computed(() => {
  if (!document.value) return false;
  return document.value.status === "expired" && !document.value.archived_at;
});

const archiveMutation = useMutation({
  mutationFn: () => documentsClient.archiveDocument(documentId.value),
  onSuccess: () => {
    showArchiveConfirm.value = false;
    queryClient.invalidateQueries({ queryKey: ["documents"] });
    queryClient.invalidateQueries({ queryKey: ["document", documentId] });
    router.push("/home");
  },
});

function handleArchive() {
  archiveMutation.mutate();
}
</script>