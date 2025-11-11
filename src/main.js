import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router' // ✅ 引入路由
import { createPinia } from 'pinia';

// 创建应用并挂载
createApp(App)
  .use(router) // ✅ 使用路由
  .use(createPinia())
  .mount('#app')
