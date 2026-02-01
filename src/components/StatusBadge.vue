<template>
  <span :class="badgeClass">
    {{ label }}
  </span>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { DocumentStatus } from "../types";

const props = defineProps<{
  status: DocumentStatus;
  label: string;
}>();

const badgeClass = computed(() => {
  const base =
    "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium";
  switch (props.status) {
    case "expiring_soon":
      return `${base} bg-yellow-100 text-yellow-800`;
    case "expired":
      return `${base} bg-red-100 text-red-800`;
    case "archived":
      return `${base} bg-gray-100 text-gray-800`;
    default:
      return `${base} bg-green-100 text-green-800`;
  }
});
</script>