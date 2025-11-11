<!-- pages/WritingPage.vue -->
<template>
  <div class="p-6 bg-gray-50 min-h-screen flex justify-center">
    <div class="w-[1720px]">
      <div class="text-sm text-gray-500 mb-4">首页 / 公文写作</div>

      <div class="flex border border-gray-200 rounded-md bg-white shadow-sm overflow-hidden">
        <!-- 左侧编辑器 -->
        <div class="w-[1360px] border-r border-gray-100">
          <WritingEditor :insert-content="insertContent" />
        </div>

        <!-- 右侧助手 -->
        <div class="w-[360px] bg-gray-50">
          <WritingAssistant @generate="handleGenerate" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from "vue";
import WritingEditor from "../components/writer/WritingEditor.vue";
import WritingAssistant from "../components/writer/WritingAssistant.vue";
import { useWsAgent } from "../components/writer/useWsAgent"; // ⬅️ 路径根据实际情况改

const insertContent = ref("");
const { connect, send, latestEvent, latestData } = useWsAgent();

onMounted(() => {
});

function handleGenerate(prompt) {
  send({
    action: "outline", // 或你实际用到的动作
    title: prompt,
  });
}

// 监听 WebSocket 消息
watch(latestEvent, () => {
  if (latestEvent.value === "ai_generate_outline") {
    insertContent.value = latestData.value;
  } else if (latestEvent.value === "error") {
    console.error("❌ WebSocket 错误：", latestData.value);
  }
});
</script>
