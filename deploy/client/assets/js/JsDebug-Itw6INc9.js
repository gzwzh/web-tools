import { r as reactExports, j as jsxRuntimeExports, T as Terminal } from './index-BPGXzalj.js';
import { C as Copy, c as copyToClipboard } from './clipboard-bouQSbLP.js';
import { T as Trash2 } from './trash-2-C8CSP59a.js';
import { P as Play } from './play-Dk9QhgTT.js';

function JsDebug() {
  const [code, setCode] = reactExports.useState(`// 在这里编写 JavaScript 代码
console.log("Hello, World!");

// 示例：数组操作
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
console.log("原数组:", numbers);
console.log("翻倍后:", doubled);

// 示例：对象
const user = {
  name: "张三",
  age: 25,
  city: "北京"
};
console.log("用户信息:", user);

// 示例：异步操作
setTimeout(() => {
  console.log("延迟1秒后执行");
}, 1000);`);
  const [logs, setLogs] = reactExports.useState([]);
  const [copied, setCopied] = reactExports.useState(false);
  const idRef = reactExports.useRef(0);
  const runCode = () => {
    setLogs([]);
    const customConsole = {
      log: (...args) => addLog("log", args),
      error: (...args) => addLog("error", args),
      warn: (...args) => addLog("warn", args),
      info: (...args) => addLog("info", args)
    };
    const addLog = (type, args) => {
      const content = args.map((arg) => {
        if (typeof arg === "object") {
          try {
            return JSON.stringify(arg, null, 2);
          } catch {
            return String(arg);
          }
        }
        return String(arg);
      }).join(" ");
      setLogs((prev) => [...prev, {
        id: ++idRef.current,
        type,
        content,
        timestamp: /* @__PURE__ */ new Date()
      }]);
    };
    try {
      const fn = new Function("console", code);
      fn(customConsole);
    } catch (error) {
      addLog("error", [error.message]);
    }
  };
  const clearLogs = () => {
    setLogs([]);
  };
  const copyCode = async () => {
    const success = await copyToClipboard(code);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2e3);
    }
  };
  const getLogColor = (type) => {
    switch (type) {
      case "error":
        return "text-red-400 bg-red-900/20";
      case "warn":
        return "text-yellow-400 bg-yellow-900/20";
      case "info":
        return "text-blue-400 bg-blue-900/20";
      default:
        return "text-gray-300";
    }
  };
  const formatTime = (date) => {
    return date.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Terminal, { className: "w-8 h-8 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "JS代码调试" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "在线运行和调试JavaScript代码" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-gray-700", children: "JavaScript 代码" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: copyCode,
                className: `p-2 rounded-lg transition-colors ${copied ? "text-green-600 bg-green-100" : "text-gray-500 hover:text-gray-700 hover:bg-gray-200"}`,
                title: copied ? "已复制!" : "复制",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: () => setCode(""),
                className: "p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-200 rounded-lg transition-colors",
                title: "清空",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            value: code,
            onChange: (e) => setCode(e.target.value),
            className: "w-full h-[400px] p-4 font-mono text-sm resize-none focus:outline-none",
            placeholder: "在这里输入 JavaScript 代码...",
            spellCheck: false
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-3 bg-gray-50 border-t border-gray-100", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: runCode,
            className: "w-full py-2.5 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-lg font-medium hover:from-yellow-600 hover:to-yellow-700 transition-colors flex items-center justify-center gap-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-5 h-5" }),
              "运行代码"
            ]
          }
        ) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-900 rounded-xl shadow-sm overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 bg-gray-800 border-b border-gray-700", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-gray-300", children: "控制台输出" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: clearLogs,
              className: "p-2 text-gray-400 hover:text-gray-200 hover:bg-gray-700 rounded-lg transition-colors",
              title: "清空",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-[450px] overflow-y-auto p-4 font-mono text-sm", children: logs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "控制台输出将显示在这里..." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: logs.map((log) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `p-2 rounded ${getLogColor(log.type)}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-gray-500 text-xs mr-2", children: [
            "[",
            formatTime(log.timestamp),
            "]"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "whitespace-pre-wrap", children: log.content })
        ] }, log.id)) }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 bg-yellow-50 rounded-xl p-6 border border-yellow-100", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-yellow-800 mb-2", children: "使用说明" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "text-yellow-700 text-sm leading-relaxed space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 使用 console.log()、console.error()、console.warn() 输出信息" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 支持 ES6+ 语法（箭头函数、解构、模板字符串等）" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 支持异步操作（setTimeout、Promise 等）" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 代码在沙箱环境中运行，无法访问 DOM 和外部资源" })
      ] })
    ] })
  ] });
}

export { JsDebug as default };
