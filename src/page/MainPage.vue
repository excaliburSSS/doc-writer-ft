<template>
  <div class="main-container">
    <div class="p-6">
      <header class="mb-6 relative">
        <h1 class="text-sm text-gray-500 mb-4">首页</h1>
        <div class="absolute top-6 right-6">
          <svg
            class="w-6 h-6 text-gray-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            ></path>
          </svg>
        </div>
      </header>

      <section
        class="grid grid-flow-col auto-cols-max gap-6 mb-8 justify-center"
      >
        <FunctionCard
          title="自由创作"
          description="调用大模型能力完成对话式写作"
          icon-bg-color="bg-blue-50"
          cardWidth="378px"
          cardHeight="223px"
        >
          <div class="absolute bottom-4 right-4">
            <img
              src="/ui/自由创作.png"
              class="w-[155px] h-[154px]"
              alt="自由创作"
            />
          </div>
        </FunctionCard>

        <FunctionCard
          title="以稿写稿"
          description="借鉴参考文稿进行撰写"
          icon-bg-color="bg-sky-50"
          cardWidth="378px"
          cardHeight="223px"
        >
        <div class="absolute bottom-4 right-4">
            <img
              src="/ui/以稿写稿.png"
              class="w-[145px] h-[144px]"
              alt="以稿写稿"
            />
          </div>
        </FunctionCard>

        <FunctionCard
          title="导入文稿"
          description="导入后再编辑"
          icon-bg-color="bg-indigo-50"
          cardWidth="280px"
          cardHeight="223px"
        >
        <div class="absolute bottom-4 right-4">
            <img
              src="/ui/导入文稿.png"
              class="w-[145px] h-[144px]"
              alt="自由创作"
            />
          </div>
        </FunctionCard>

        <FunctionCard
          title="场景写作"
          description="细分场景，智能搭配格式内容"
          icon-bg-color="bg-gray-50"
          cardWidth="524px"
          cardHeight="223px"
        >
        <div>
            <FeatureGrid />
        </div>
        </FunctionCard>
      </section>

      <DocumentList title="我的文稿" :total-pages="50" />
    </div>
  </div>
</template>

<script setup>
// 导入组件
import FunctionCard from "../components/FunctionCard.vue";
import SceneButton from "../components/SceneButton.vue";
// ***新增：导入新的列表组件***
import DocumentList from "../components/DocumentList.vue";
import FeatureGrid from "../components/FeatureGrid.vue";
</script>

<style scoped>
/* =================================================
   全局样式 (保持不变)
   ================================================= 
*/
.main-container {
  width: 1680px;
  height: 1080px;
  background: #f5f7fa;

  /* 关键修改：实现全局居中 (相对于视口/浏览器窗口) */
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  overflow: auto;
}

/* 覆盖默认按钮过渡效果 */
button {
  transition: color 0.15s ease-in-out, background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out;
}
</style>