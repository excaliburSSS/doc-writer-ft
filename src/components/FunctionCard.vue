<template>
  <div 
    class="custom-card-style flex flex-col items-start hover:shadow-lg transition duration-300 cursor-pointer p-6"
    :style="{ 
      '--card-w': cardWidth || 'auto', 
      '--card-h': cardHeight || 'auto' 
    }"
  >
    <h3 class="card-title mb-2">{{ title }}</h3>
    <p class="card-desc mb-4">{{ description }}</p>
    <!-- <div :class="`p-4 rounded-full ${iconBgColor} self-center`">
      <slot></slot>
    </div> -->
          <slot></slot>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

defineProps({
  title: String,
  description: String,
  iconBgColor: String,
  cardWidth: {
    type: String,
    default: null
  },
  cardHeight: {
    type: String,
    default: null
  }
})
</script>

<style scoped>
.custom-card-style {
  width: var(--card-w, auto);
  height: var(--card-h, auto);
  background: linear-gradient(180deg, #F3F4F8 0%, #FFFFFF 100%);
  border-radius: 8px;
  border: 2px solid #FFFFFF;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1),
              0 2px 4px -2px rgba(0, 0, 0, 0.06);
}

/* ========== 大字样式（标题） ========== */
.card-title {
  width: 80px;
  height: 29px;
  font-family: 'SourceHanSansSC', sans-serif;
  font-weight: bold;
  font-size: 20px;
  color: rgba(0, 0, 0, 0.85);
  line-height: 32px;
  text-align: left;
  font-style: normal;
}

/* ========== 小字样式（描述） ========== */
.card-desc {
  width: 176px;
  height: 44px;
  font-family: 'SourceHanSansSC', sans-serif;
  font-weight: 400;
  font-size: 12px;
  color: rgba(0, 0, 0, 0.45);
  line-height: 26px;
  text-align: left;
  font-style: normal;
}
</style>
