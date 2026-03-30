import { f as createLucideIcon, r as reactExports, j as jsxRuntimeExports, W as Wifi } from './index-D4tqrQhn.js';
import { U as Unlink } from './unlink-D0LL5mUh.js';
import { L as Link } from './link-CrU5Mn12.js';
import { T as Trash2 } from './trash-2-BVZDdZ14.js';
import { C as Clock } from './clock-CwNAOsxx.js';

/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */


const __iconNode = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode);

function WebSocketTest() {
  const [url, setUrl] = reactExports.useState("wss://echo.websocket.org");
  const [message, setMessage] = reactExports.useState("");
  const [messages, setMessages] = reactExports.useState([]);
  const [connected, setConnected] = reactExports.useState(false);
  const [connecting, setConnecting] = reactExports.useState(false);
  const wsRef = reactExports.useRef(null);
  const messagesEndRef = reactExports.useRef(null);
  const messagesContainerRef = reactExports.useRef(null);
  const idRef = reactExports.useRef(0);
  const scrollToBottom = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  };
  reactExports.useEffect(() => {
    scrollToBottom();
  }, [messages]);
  reactExports.useEffect(() => {
    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, []);
  const addMessage = (type, content) => {
    setMessages((prev) => [...prev, {
      id: ++idRef.current,
      type,
      content,
      timestamp: /* @__PURE__ */ new Date()
    }]);
  };
  const connect = () => {
    if (!url.trim()) return;
    setConnecting(true);
    addMessage("system", `正在连接 ${url}...`);
    try {
      const ws = new WebSocket(url);
      wsRef.current = ws;
      ws.onopen = () => {
        setConnected(true);
        setConnecting(false);
        addMessage("system", "✓ 连接成功");
      };
      ws.onmessage = (event) => {
        addMessage("received", event.data);
      };
      ws.onerror = () => {
        addMessage("system", "✗ 连接错误");
        setConnecting(false);
      };
      ws.onclose = (event) => {
        setConnected(false);
        setConnecting(false);
        addMessage("system", `连接已关闭 (Code: ${event.code})`);
        wsRef.current = null;
      };
    } catch (error) {
      addMessage("system", `✗ 连接失败: ${error.message}`);
      setConnecting(false);
    }
  };
  const disconnect = () => {
    if (wsRef.current) {
      wsRef.current.close();
      addMessage("system", "正在断开连接...");
    }
  };
  const sendMessage = () => {
    if (!message.trim() || !wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) return;
    wsRef.current.send(message);
    addMessage("sent", message);
    setMessage("");
  };
  const clearMessages = () => {
    setMessages([]);
  };
  const formatTime = (date) => {
    return date.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-violet-400 to-violet-600 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Wifi, { className: "w-8 h-8 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "在线WebSocket接口测试" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "测试WebSocket连接和消息收发" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Wifi, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              value: url,
              onChange: (e) => setUrl(e.target.value),
              placeholder: "输入 WebSocket URL，例如: wss://echo.websocket.org",
              disabled: connected,
              className: "w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 disabled:bg-gray-100"
            }
          )
        ] }),
        connected ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: disconnect,
            className: "px-6 py-3 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors flex items-center justify-center gap-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Unlink, { className: "w-5 h-5" }),
              "断开"
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: connect,
            disabled: connecting,
            className: "px-6 py-3 bg-gradient-to-r from-violet-500 to-violet-600 text-white rounded-lg font-medium hover:from-violet-600 hover:to-violet-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "w-5 h-5" }),
              connecting ? "连接中..." : "连接"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `w-2 h-2 rounded-full ${connected ? "bg-green-500" : "bg-gray-400"}` }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-gray-500", children: connected ? "已连接" : connecting ? "连接中..." : "未连接" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl shadow-sm border border-gray-100 mb-6 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-6 py-4 border-b border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-gray-800", children: "消息记录" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: clearMessages,
            className: "text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" }),
              "清空"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: messagesContainerRef, className: "h-80 overflow-y-auto p-4 bg-gray-50", children: messages.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full flex items-center justify-center text-gray-400", children: "暂无消息" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        messages.map((msg) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `flex ${msg.type === "sent" ? "justify-end" : "justify-start"}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `max-w-[80%] ${msg.type === "system" ? "w-full text-center" : ""}`, children: msg.type === "system" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-gray-500 py-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3 inline mr-1" }),
              formatTime(msg.timestamp),
              " - ",
              msg.content
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded-lg px-4 py-2 ${msg.type === "sent" ? "bg-violet-500 text-white" : "bg-white border border-gray-200"}`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm break-all whitespace-pre-wrap", children: msg.content }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-xs mt-1 ${msg.type === "sent" ? "text-violet-200" : "text-gray-400"}`, children: formatTime(msg.timestamp) })
            ] }) })
          },
          msg.id
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: messagesEndRef })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          value: message,
          onChange: (e) => setMessage(e.target.value),
          onKeyDown: (e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              sendMessage();
            }
          },
          placeholder: "输入要发送的消息... (Enter 发送, Shift+Enter 换行)",
          disabled: !connected,
          className: "flex-1 p-4 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-violet-500 disabled:bg-gray-100",
          rows: 3
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: sendMessage,
          disabled: !connected || !message.trim(),
          className: "px-6 bg-gradient-to-r from-violet-500 to-violet-600 text-white rounded-lg font-medium hover:from-violet-600 hover:to-violet-700 transition-colors disabled:opacity-50 flex items-center justify-center",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-5 h-5" })
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 bg-violet-50 rounded-xl p-6 border border-violet-100", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-violet-800 mb-2", children: "WebSocket 测试说明" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "text-violet-700 text-sm leading-relaxed space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 默认使用 echo.websocket.org 测试服务器，会原样返回发送的消息" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 支持 ws:// 和 wss:// 协议" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 按 Enter 发送消息，Shift+Enter 换行" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 紫色气泡为发送的消息，白色气泡为接收的消息" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-violet-800 mt-4 mb-2", children: "可用的测试地址" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-violet-700 text-sm space-y-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: "公共 Echo 服务：" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "ml-4 space-y-1 mt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• wss://echo.websocket.org （默认）" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• wss://ws.postman-echo.com/raw" })
        ] })
      ] }) })
    ] })
  ] });
}

export { WebSocketTest as default };
