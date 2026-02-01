<template>
  <RouterLink :to="to" class="text-sm text-indigo-600 hover:text-indigo-500">
    &larr; {{ label }}
  </RouterLink>
</template>

<script setup lang="ts">
import { RouterLink } from "vue-router";

defineProps<{
  to: string;
  label: string;
}>();
</script>