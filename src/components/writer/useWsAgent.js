import { ref } from "vue";

let socket = null;
const connected = ref(false);
const latestEvent = ref("");
const latestData = ref("");
let isAnswering = false; // 用来控制是否在回答过程中

// WebSocket 连接逻辑
export function useWsAgent() {
  function connect() {
    if (isAnswering) {
      console.warn("⚠️ 正在回答中，无法建立新连接");
      return;
    }

    if (socket && socket.readyState === WebSocket.OPEN) {
      return; // 已经连接
    }

    socket = new WebSocket("ws://127.0.0.1:8003/official/ws");

    socket.onopen = () => {
      connected.value = true;
      console.log("✅ WebSocket 连接成功");
    };

    socket.onclose = () => {
      connected.value = false;
      console.warn("❌ WebSocket 已断开");
    };

    socket.onerror = (e) => {
      console.error("❌ WebSocket 出错", e);
    };

    socket.onmessage = (event) => {
      try {
        const { event: evt, data } = JSON.parse(event.data);
        latestEvent.value = evt;
        latestData.value = data;
        console.log("📨 收到消息：", evt, data);
      } catch (e) {
        console.warn("⚠️ 收到非 JSON 消息", event.data);
      }
    };
  }

  function send(payload) {
    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify(payload));
    } else {
      console.warn("⚠️ WebSocket 未连接，发送失败");
    }
  }

  function disconnect() {
    if (socket) {
      socket.close(1000, "正常关闭");
      socket = null;
      connected.value = false;
      isAnswering = false;
    }
  }

  // 开始回答：防止多次连接
  function startAnswering() {
    isAnswering = true;
  }

  // 完成回答
  function endAnswering() {
    isAnswering = false;
  }

  return {
    connect,
    send,
    disconnect,
    startAnswering,
    endAnswering,
    connected,
    latestEvent,
    latestData,
  };
}
