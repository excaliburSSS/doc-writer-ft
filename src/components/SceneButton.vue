<template>
  <div :class="[
      'flex flex-col items-center p-2 rounded-lg text-gray-800 cursor-pointer hover:shadow-md transition',
      color
    ]">
    <div class="w-5 h-5 mb-1 bg-gray-600 rounded-full"></div>
    <span class="text-xs">{{ label }}</span>
  </div>
</template>

<script setup>
import { defineProps } from 'vue';

defineProps({
  label: String,
  color: String,
});
</script>