<template>
  <div class="border-b border-gray-200">
    <nav class="-mb-px flex space-x-8">
      <button
        v-for="tab in tabs"
        :key="tab.label"
        @click="$emit('update:modelValue', tab.value)"
        :class="[
          modelValue === tab.value
            ? 'border-indigo-500 text-indigo-600'
            : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700',
          'whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium',
        ]"
      >
        {{ tab.label }}
      </button>
    </nav>
  </div>
</template>

<script setup lang="ts">
import type { DocumentStatus } from "../types";

type Tab = {
  label: string;
  value: DocumentStatus | undefined;
};

defineProps<{
  modelValue: DocumentStatus | undefined;
  tabs: Tab[];
}>();

defineEmits<{
  "update:modelValue": [value: DocumentStatus | undefined];
}>();
</script>