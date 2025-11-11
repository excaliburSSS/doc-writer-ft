<template>
  <div class="h-[calc(100vh-160px)] flex flex-col">
    <QuillEditor
      ref="editorRef"
      v-model:content="content"
      contentType="html"
      theme="snow"
      class="flex-1"
      :options="editorOptions"
    />

    <!-- <div class="mt-4 flex space-x-4">
      <button @click="insertThreeChars" class="p-2 bg-green-500 text-white rounded hover:bg-green-600 transition">
        🚀 模拟流式追加
      </button>

      <button @click="resetInsertIndex" class="p-2 bg-red-500 text-white rounded hover:bg-red-600 transition">
        🧹 清除插入位置
      </button>
    </div> -->
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from "vue";
import { QuillEditor } from "@vueup/vue-quill";
import { useWsAgent } from "./useWsAgent"; // 假设这是您的 WebSocket 工具

import "@vueup/vue-quill/dist/vue-quill.snow.css";

const content = ref("");
const editorRef = ref(null);

// 【核心变量】用于存储流式插入的起始位置
let insertIndex = null; 

// 引入 WebSocket 功能并连接
const { connect, latestEvent, latestData } = useWsAgent();

// 在组件挂载时连接 WebSocket
onMounted(() => {
  connect();
});

/**
 * 🧹 重置流式插入索引
 * 当用户在编辑器中点击或手动输入后，流式插入应该重新从光标位置开始。
 */
function resetInsertIndex() {
  insertIndex = null;
  console.log("✅ 插入位置已重置。下次流式内容将从当前光标处开始。");
}


// ✅ 监听 WebSocket 返回的最新数据
watch(latestData, (val) => {
  if (val) {
    insertToEditor(val); // 将返回的文本插入编辑器
  }
});

// 插入到编辑器的方法
function insertToEditor(text) {
  if (!editorRef.value) {
    console.warn("⚠️ editorRef 未定义");
    return;
  }

  const quill = editorRef.value.getQuill ? editorRef.value.getQuill() : editorRef.value.getEditor();

  if (!quill) {
    console.warn("⚠️ Quill 实例尚未初始化");
    return;
  }

  // 1. 清理文本中的换行符，避免 Quill 将其转换为段落
  const contentToInsert = text
  // 忽略空字符串
  if (!contentToInsert) {
    return;
  }

  try {
    // 2. 第一次插入时，获取当前光标位置作为起始位置
    if (insertIndex === null) {
        // 获取当前光标位置。`true` 确保它返回最新的 selection
        const selection = quill.getSelection(true); 
        // 如果有选区，使用选区起点；否则，使用文档末尾。
        insertIndex = selection ? selection.index : quill.getLength(); 
    }

    // 3. 插入文本到 insertIndex 位置
    // 使用 'user' source 可以触发相应的 change 事件
    quill.insertText(insertIndex, contentToInsert, 'user'); 
    console.log(`📝 AI 内容已成功插入编辑器。位置: ${insertIndex}, 内容: ${contentToInsert}`);

    // 4. 更新 insertIndex，使其指向新插入内容之后
    insertIndex += contentToInsert.length;
    
    // 5. 插入后，将光标移动到新插入内容的末尾，保持流式插入
    quill.setSelection(insertIndex, 0, 'silent'); 

  } catch (err) {
    console.error("❌ 插入失败:", err);
  }
}

// 模拟流式插入 3 个字
function insertThreeChars() {
  const newContent = "假流式"; // 每次插入的内容
  const quill = editorRef.value.getQuill ? editorRef.value.getQuill() : editorRef.value.getEditor();

  if (!quill) {
    console.warn("⚠️ Quill 实例尚未初始化");
    return;
  }

  // 模拟流式追加，使用 insertToEditor 逻辑
  insertToEditor(newContent);
}


// 保存按钮逻辑（为完整性保留）
function handleSave() {
  console.log("✅ 保存内容：", content.value);
  alert("内容已保存！");
}

const editorOptions = {
  theme: "snow",
  // 可以自定义工具栏
  modules: {
    toolbar: [
        ['bold', 'italic', 'underline'], 
        [{ 'header': 1 }, { 'header': 2 }],
        ['clean']
    ],
  },
};
</script>

<style scoped>
/* 编辑器样式 */
/* 确保编辑器占据剩余高度 */
.ql-container {
  flex: 1;
  /* 确保最小高度 */
  min-height: calc(100vh - 220px); 
}

/* 确保插入文本格式规范，避免乱排版 */
.ql-editor {
  padding: 10px;
  font-size: 16px;
  line-height: 1.6;
  white-space: pre-wrap; /* 保证文本换行和格式正确显示 */
  word-wrap: break-word; /* 防止长单词导致布局错乱 */
}
</style>