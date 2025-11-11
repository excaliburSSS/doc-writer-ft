<template>
  <div class="bg-white p-6 rounded-lg shadow">
    <div class="flex justify-between items-center mb-4 border-b border-gray-100 pb-4">
      <h2 class="text-xl font-semibold text-gray-900">{{ title }}</h2>
      <div class="relative w-64">
        <input
          type="text"
          placeholder="请输入标题名称"
          class="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
        />
        <svg
          class="absolute right-3 top-2.5 w-5 h-5 text-gray-400"
          fill="currentColor"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill-rule="evenodd"
            d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
            clip-rule="evenodd"
          ></path>
        </svg>
      </div>
    </div>

    <div class="flex justify-start mb-4">
      <div class="flex space-x-3">
        <button
          style="
            width: 80px;
            height: 32px;
            border-radius: 4px;
            border: 1px solid #fb3d3d;
            font-family: SourceHanSansSC, SourceHanSansSC;
            font-weight: 400;
            font-size: 14px;
            color: #fb3d3d;
            line-height: 20px;
            text-align: center;
            font-style: normal;
          "
        >
          删除
        </button>
        <button
          style="
            width: 96px;
            height: 32px;
            background: #0075ff;
            border-radius: 4px;
            font-family: SourceHanSansSC, SourceHanSansSC;
            font-weight: 400;
            font-size: 14px;
            color: #ffffff;
            line-height: 20px;
            text-align: center;
            font-style: normal;
          "
        >
          同步知识库
        </button>
      </div>
    </div>

    <div class="overflow-x-auto">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-3 py-3 w-8">
              <input type="checkbox" class="rounded text-blue-600" />
            </th>
            <th class="table-header px-6 py-3">文稿名称</th>
            <th class="table-header px-6 py-3 w-20">分类</th>
            <th class="table-header px-6 py-3 w-36">接收时间</th>
            <th class="table-header px-6 py-3 w-48">操作</th>
          </tr>
        </thead>

        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="item in documents" :key="item.id">
            <td class="px-3 py-4 whitespace-nowrap">
              <input type="checkbox" class="rounded text-blue-600" />
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600 hover:text-blue-800 cursor-pointer">
              {{ item.name }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ item.category }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ item.date }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
              <button class="text-red-600 hover:text-red-900">删除</button>
              <button class="text-blue-600 hover:text-blue-900">同步知识库</button>
              <button class="text-gray-600 hover:text-gray-900">查看</button>
              <button class="text-indigo-600 hover:text-indigo-900">编辑</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="mt-4 flex justify-end">
      <nav class="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
        <span class="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700">
          共 {{ totalPages }} 页
        </span>
        <a href="#" class="page-link">1</a>
        <a href="#" class="page-link active">2</a>
        <a href="#" class="page-link">3</a>
        <span class="page-link">...</span>
        <a href="#" class="page-link">10</a>
      </nav>
    </div>
  </div>
</template>

<script setup>
import { defineProps, ref } from "vue";

defineProps({
  title: {
    type: String,
    default: "我的文稿",
  },
  totalPages: {
    type: Number,
    default: 50,
  },
});

const documents = ref([
  {
    id: 1,
    name: "关于印发《安全生产文明施工“奖罚制度”暂行规定》(核西商建[2016]41号).txt",
    category: "法律法规",
    date: "2025-09-09 17:01",
  },
  {
    id: 2,
    name: "年度工作汇报_财务部.docx",
    category: "工作总结",
    date: "2025-09-08 10:30",
  },
  {
    id: 3,
    name: "董事会会议纪要(2025年第一季度).pdf",
    category: "会议纪要",
    date: "2025-09-07 09:15",
  },
  {
    id: 4,
    name: "项目进度沟通邮件模板.eml",
    category: "通知公告",
    date: "2025-09-06 14:55",
  },
  {
    id: 5,
    name: "部门人员调整通知(草稿).doc",
    category: "通知公告",
    date: "2025-09-05 18:22",
  },
]);
</script>

<style scoped>
/* ==== 表头统一样式 ==== */
.table-header {
  font-family: SourceHanSansSC, SourceHanSansSC;
  font-weight: 500;
  font-size: 14px;
  color: rgba(0, 0, 0, 0.85);
  line-height: 20px;
  text-align: left;
  font-style: normal;
  font-weight: bold;
}

/* ==== 分页按钮样式 ==== */
.page-link {
  @apply relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50;
}
.page-link.active {
  @apply bg-blue-500 text-white;
}
</style>
