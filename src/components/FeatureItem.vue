<template>
  <div
    class="flex items-center cursor-pointer transition transform hover:scale-105"
  >
    <div
      class="flex items-center justify-center rounded-xl w-8 h-8 text-white"
      :class="bgColor"
    >
      <img :src="icon" alt="icon" class="w-5 h-5" />
    </div>
    <p class="ml-2 text-[14px] text-gray-800  font-normal font-bold">
      {{ title }}
    </p>
  </div>
</template>

<script setup>
import { defineProps } from "vue";

defineProps({
  title: String,
  icon: String,
  bgColor: String,
});
</script>
