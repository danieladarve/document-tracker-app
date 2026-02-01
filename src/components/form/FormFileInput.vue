<template>
  <div>
    <label :for="id" class="block text-sm font-medium leading-6 text-gray-900">
      {{ label }}
    </label>
    <div class="mt-2">
      <input
        type="file"
        :id="id"
        @change="handleChange"
        :accept="accept"
        :required="required"
        class="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
      />
    </div>
    <p v-if="hint" class="mt-1 text-sm text-gray-500">{{ hint }}</p>
    <p v-if="error" class="mt-2 text-sm text-red-600">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  id: string;
  label: string;
  accept?: string;
  hint?: string;
  required?: boolean;
  error?: string;
}>();

const emit = defineEmits<{
  "update:modelValue": [value: File | null];
}>();

function handleChange(event: Event) {
  const target = event.target as HTMLInputElement;
  emit("update:modelValue", target.files?.[0] ?? null);
}
</script>