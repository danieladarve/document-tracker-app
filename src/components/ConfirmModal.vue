<template>
  <div
    class="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50"
  >
    <div class="bg-white rounded-lg p-6 max-w-sm mx-4">
      <h3 class="text-lg font-semibold text-gray-900 mb-2">
        {{ title }}
      </h3>
      <p class="text-sm text-gray-500 mb-4" v-html="message" />
      <div class="flex justify-end gap-3">
        <button
          @click="$emit('cancel')"
          class="rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
        >
          {{ cancelLabel }}
        </button>
        <button
          @click="$emit('confirm')"
          :class="confirmButtonClass"
        >
          {{ confirmLabel }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(
  defineProps<{
    title: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
    variant?: "danger" | "primary";
  }>(),
  {
    confirmLabel: "Confirm",
    cancelLabel: "Cancel",
    variant: "danger",
  }
);

defineEmits<{
  confirm: [];
  cancel: [];
}>();

const confirmButtonClass = computed(() => {
  const base = "rounded-md px-3 py-2 text-sm font-semibold text-white shadow-sm";
  if (props.variant === "primary") {
    return `${base} bg-indigo-600 hover:bg-indigo-500`;
  }
  return `${base} bg-red-600 hover:bg-red-500`;
});
</script>