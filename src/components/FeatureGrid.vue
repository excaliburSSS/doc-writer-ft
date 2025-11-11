<template>
  <div class="grid grid-cols-3 gap-x-16 gap-y-6 justify-center items-center">
    <FeatureItem
      v-for="(item, index) in features"
      :key="index"
      :title="item.title"
      :icon="item.icon"
      :bgColor="item.bgColor"
    />
  </div>
</template>

<script setup>
import FeatureItem from "./FeatureItem.vue";

const features = [
  { title: "会议议程", icon: "/ui/会议议程.png", bgColor: "bg-blue-500" },
  { title: "通知", icon: "/ui/通知.png", bgColor: "bg-green-500" },
  { title: "座谈交流", icon: "/ui/座谈交流.png", bgColor: "bg-purple-600" },
  { title: "工作总结", icon: "/ui/工作总结.png", bgColor: "bg-orange-500" },
  { title: "报告", icon: "/ui/报告.png", bgColor: "bg-yellow-500" },
];
</script>
