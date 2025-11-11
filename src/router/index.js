import { createWebHistory, createRouter } from 'vue-router'
import MainPage from '../page/MainPage.vue' // ✅ 引入组件
import WritingPage from '../page/WritingPage.vue'

const routes = [
  { path: '/', component: MainPage } // ✅ 路由绑定组件
  ,
  {
    path: '/writing',
    name: 'writing',
    component: WritingPage,
    meta: { title: '公文写作' },
  }
]

const router = createRouter({
    history: createWebHistory(),
    routes,
  })
  

export default router
