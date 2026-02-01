<template>
  <main>
    <div class="py-16">
      <div class="px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto">
        <div class="mb-8">
          <BackLink to="/home" label="Back to documents" />
        </div>

        <h1 class="text-2xl font-semibold text-gray-900 mb-8">
          Upload Document
        </h1>

        <form @submit.prevent="handleSubmit" class="space-y-6">
          <FormInput
            id="name"
            label="Document Name"
            v-model="form.name"
            placeholder="e.g. Working With Children Check"
            required
            :error="errors.name"
          />

          <FormFileInput
            id="file"
            label="PDF File"
            accept=".pdf,application/pdf"
            hint="PDF files only, max 10MB"
            required
            :error="errors.file"
            @update:model-value="form.file = $event"
          />

          <FormDateInput
            id="expires_at"
            label="Expiry Date"
            v-model="form.expiresAt"
            :min="minDate"
            optional
            :error="errors.expires_at"
          />

          <FormAlert v-if="mutation.isError.value" variant="error">
            Failed to upload document. Please try again.
          </FormAlert>

          <div class="flex justify-end gap-3">
            <RouterLink
              to="/home"
              class="rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
            >
              Cancel
            </RouterLink>
            <button
              type="submit"
              :disabled="mutation.isPending.value"
              class="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ mutation.isPending.value ? "Uploading..." : "Upload Document" }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { reactive, computed } from "vue";
import { useMutation, useQueryClient } from "@tanstack/vue-query";
import { useRouter, RouterLink } from "vue-router";
import { documentsClient } from "../api";
import { FormInput, FormFileInput, FormDateInput, FormAlert } from "../components/form";
import BackLink from "../components/BackLink.vue";
import type { AxiosError } from "axios";

const router = useRouter();
const queryClient = useQueryClient();

const form = reactive({
  name: "",
  file: null as File | null,
  expiresAt: "",
});

const errors = reactive<Record<string, string>>({});

const minDate = computed(() => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split("T")[0];
});

const mutation = useMutation({
  mutationFn: (formData: FormData) => documentsClient.createDocument(formData),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["documents"] });
    router.push("/home");
  },
  onError: (error: AxiosError<{ errors?: Record<string, string[]> }>) => {
    Object.keys(errors).forEach((key) => delete errors[key]);

    const apiErrors = error.response?.data?.errors;
    if (apiErrors) {
      Object.entries(apiErrors).forEach(([key, messages]) => {
        errors[key] = messages[0];
      });
    }
  },
});

function handleSubmit() {
  Object.keys(errors).forEach((key) => delete errors[key]);

  if (!form.name.trim()) {
    errors.name = "Document name is required";
    return;
  }
  if (!form.file) {
    errors.file = "Please select a PDF file";
    return;
  }

  const formData = new FormData();
  formData.append("name", form.name);
  formData.append("file", form.file);
  if (form.expiresAt) {
    formData.append("expires_at", form.expiresAt);
  }

  mutation.mutate(formData);
}
</script>