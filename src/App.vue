<script setup>
// App.vue 保持空脚本
</script>

<template>
  <div class="app-container">
    <router-view />
  </div>
</template>

<style scoped>
/* 页面整体居中 */
.app-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh; /* 高度撑满视口 */
  background-color: #f9f9f9; /* 可选背景色 */
  padding: 2rem; /* 防止太贴边 */
  box-sizing: border-box;
}

/* 以下为你原来的 logo 样式 */
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
