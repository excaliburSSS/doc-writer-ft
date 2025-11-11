<template>
  <div class="flex flex-col h-full p-4">
    <div class="flex-1 flex flex-col justify-center items-center text-center">
      <img src="/ui/助手.png" alt="assistant" class="w-16 h-16 mb-3" />
      <h2 class="text-base font-semibold text-gray-900 mb-2">
        你好！我是写作助手
      </h2>
      <p class="text-sm text-gray-500 mb-4 leading-relaxed">
        你可以输入：<br />
        文章标题是"关于优化城市交通流量的通知"，<br />
        文章篇幅中等，风格正式。
      </p>
    </div>

    <div class="border-t border-gray-200 pt-4">
      <textarea
        v-model="prompt"
        placeholder="请输入想要撰写的文章内容..."
        class="w-full border border-gray-300 rounded-md p-2 text-sm resize-none h-20 focus:ring-blue-500 focus:border-blue-500"
        :disabled="isGenerating"
      ></textarea>
      
      <div class="flex justify-between items-center mt-3">
        <select
          v-model="model"
          class="text-sm border-gray-300 rounded-md px-2 py-1 text-gray-600"
          :disabled="isGenerating"
        >
          <option>glm-4</option>
          <option>qwen-turbo</option>
          <option>gpt-4o-mini</option>
        </select>
        
        <button
          class="bg-blue-500 text-white text-sm px-3 py-1.5 rounded-md hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          @click="handleGenerate"
          :disabled="isGenerating || !prompt.trim()"
        >
          {{ buttonText }}
        </button>
      </div>

      <!-- 状态提示 -->
      <div v-if="statusMessage" class="mt-2 text-xs text-gray-600">
        {{ statusMessage }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed } from "vue";
import { useWsAgent } from "./useWsAgent";

const prompt = ref("");
const model = ref("glm-4");
const history = ref([]); // 存储历史
const isGenerating = ref(false); // 是否正在生成
const statusMessage = ref(""); // 状态消息

// WebSocket连接和相关操作
const { send, connected, latestEvent, latestData, connect, disconnect } = useWsAgent();

// 按钮文本
const buttonText = computed(() => {
  if (isGenerating.value) {
    if (!connected.value) return "连接中...";
    return "生成中...";
  }
  return "生成";
});

// 生成请求
async function handleGenerate() {
  if (!prompt.value.trim() || isGenerating.value) return;

  isGenerating.value = true;
  statusMessage.value = "正在连接...";

  try {
    // 把当前用户输入加入历史
    history.value.push({
      role: "user",
      content: prompt.value,
    });

    const currentPrompt = prompt.value;
    prompt.value = ""; // 清空输入框

    // 连接 WebSocket
    await connect();
    
    statusMessage.value = "正在生成内容...";

    // 发送数据到后端
    send({
      action: "write",
      text: currentPrompt,
      model: model.value,
      history: history.value,
    });

    console.log("📤 已发送请求:", currentPrompt);
  } catch (error) {
    console.error("❌ 连接失败:", error);
    statusMessage.value = "连接失败，请重试";
    // 如果连接失败，从历史中移除刚添加的用户输入
    history.value.pop();
    isGenerating.value = false;
  }
}

// 监听返回并加入历史
watch(latestEvent, () => {
  if (latestEvent.value === "ai_generate_text") {
    history.value.push({
      role: "assistant",
      content: latestData.value,
    });
    console.log("📥 返回内容：", latestData.value);
    
    statusMessage.value = "生成完成";
    
    // 延迟重置状态
    setTimeout(() => {
      isGenerating.value = false;
      statusMessage.value = "";
      // 断开 WebSocket 连接
      disconnect();
    }, 1000);
  }
});

// 监听连接状态
watch(connected, (newVal) => {
  if (newVal && isGenerating.value) {
    statusMessage.value = "连接成功，正在生成...";
  }
});
</script>

<style scoped>
textarea {
  font-family: "Microsoft YaHei", sans-serif;
}

textarea:disabled,
select:disabled {
  background-color: #f3f4f6;
  cursor: not-allowed;
}
</style>