<template>
  <div :class="alertClass">
    <p :class="textClass">
      <slot />
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(
  defineProps<{
    variant?: "error" | "success" | "warning" | "info";
  }>(),
  {
    variant: "error",
  }
);

const alertClass = computed(() => {
  const base = "rounded-md p-4";
  switch (props.variant) {
    case "success":
      return `${base} bg-green-50`;
    case "warning":
      return `${base} bg-yellow-50`;
    case "info":
      return `${base} bg-blue-50`;
    default:
      return `${base} bg-red-50`;
  }
});

const textClass = computed(() => {
  const base = "text-sm";
  switch (props.variant) {
    case "success":
      return `${base} text-green-700`;
    case "warning":
      return `${base} text-yellow-700`;
    case "info":
      return `${base} text-blue-700`;
    default:
      return `${base} text-red-700`;
  }
});
</script>