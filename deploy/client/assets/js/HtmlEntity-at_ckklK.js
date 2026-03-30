import { r as reactExports, j as jsxRuntimeExports, i as Code } from './index-BPGXzalj.js';
import { L as LoadingButton, A as Alert } from './ErrorHandling-BQKcrhD1.js';
import { u as useToolHistory, F as FavoriteButton } from './FavoriteButton-_mTy3GHL.js';
import { c as copyToClipboard, C as Copy } from './clipboard-bouQSbLP.js';
import { T as Trash2 } from './trash-2-C8CSP59a.js';
import { A as ArrowRightLeft } from './arrow-right-left-Cv_AM1ZU.js';
import './circle-check-big-sxautf2q.js';
import './triangle-alert-Bkw08fRK.js';
import './circle-alert-fUDQqCnb.js';

const HTML_ENTITIES = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
  " ": "&nbsp;",
  "©": "&copy;",
  "®": "&reg;",
  "™": "&trade;",
  "€": "&euro;",
  "£": "&pound;",
  "¥": "&yen;",
  "°": "&deg;",
  "±": "&plusmn;",
  "×": "&times;",
  "÷": "&divide;"
};
const REVERSE_ENTITIES = Object.fromEntries(
  Object.entries(HTML_ENTITIES).map(([k, v]) => [v, k])
);
function HtmlEntity() {
  const [input, setInput] = reactExports.useState("");
  const [output, setOutput] = reactExports.useState("");
  const [mode, setMode] = reactExports.useState("encode");
  const [encodeAll, setEncodeAll] = reactExports.useState(false);
  const [copied, setCopied] = reactExports.useState(false);
  const [converting, setConverting] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  const { recordToolUsage } = useToolHistory();
  const handleConvert = reactExports.useCallback(async () => {
    if (!input.trim()) return;
    setConverting(true);
    setError("");
    try {
      let result;
      if (mode === "encode") {
        if (encodeAll) {
          result = Array.from(input).map((char) => `&#${char.charCodeAt(0)};`).join("");
        } else {
          result = input.replace(/[&<>"']/g, (char) => HTML_ENTITIES[char] || char);
        }
      } else {
        let decoded = input;
        Object.entries(REVERSE_ENTITIES).forEach(([entity, char]) => {
          decoded = decoded.split(entity).join(char);
        });
        decoded = decoded.replace(/&#(\d+);/g, (_, code) => String.fromCharCode(parseInt(code)));
        decoded = decoded.replace(/&#x([0-9a-fA-F]+);/g, (_, code) => String.fromCharCode(parseInt(code, 16)));
        result = decoded;
      }
      setOutput(result);
      await recordToolUsage("html-entity", "HTML实体编解码", "开发工具", {
        mode,
        encodeAll,
        inputLength: input.length,
        outputLength: result.length
      });
    } catch (e) {
      setError("转换失败，请检查输入格式");
    } finally {
      setConverting(false);
    }
  }, [input, mode, encodeAll, recordToolUsage]);
  const swapMode = reactExports.useCallback(() => {
    setMode(mode === "encode" ? "decode" : "encode");
    setInput(output);
    setOutput(input);
  }, [mode, input, output]);
  const copyOutput = reactExports.useCallback(async () => {
    if (!output) return;
    const success = await copyToClipboard(output);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2e3);
    } else {
      setError("复制失败，请重试");
    }
  }, [output]);
  const clear = reactExports.useCallback(() => {
    setInput("");
    setOutput("");
    setError("");
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Code, { className: "w-8 h-8 text-white" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "HTML实体编解码" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "在线HTML实体编码和解码工具" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FavoriteButton, { toolId: "html-entity" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap justify-center gap-4 mb-6", role: "group", "aria-label": "编码模式选择", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex bg-gray-100 rounded-lg p-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => setMode("encode"),
            className: `px-6 py-2 rounded-lg font-medium transition-colors ${mode === "encode" ? "bg-white text-orange-600 shadow-sm" : "text-gray-600"}`,
            "aria-pressed": mode === "encode",
            "aria-label": "切换到编码模式 (Alt+1)",
            title: "切换到编码模式 (Alt+1)",
            children: "编码"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => setMode("decode"),
            className: `px-6 py-2 rounded-lg font-medium transition-colors ${mode === "decode" ? "bg-white text-orange-600 shadow-sm" : "text-gray-600"}`,
            "aria-pressed": mode === "decode",
            "aria-label": "切换到解码模式 (Alt+2)",
            title: "切换到解码模式 (Alt+2)",
            children: "解码"
          }
        )
      ] }),
      mode === "encode" && /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 text-sm text-gray-600", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "checkbox",
            id: "encode-all",
            checked: encodeAll,
            onChange: (e) => setEncodeAll(e.target.checked),
            className: "rounded border-gray-300",
            "aria-describedby": "encode-all-description"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { id: "encode-all-description", children: "编码所有字符" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "html-input", className: "font-medium text-gray-700", children: mode === "encode" ? "原始文本" : "HTML实体" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: clear,
              className: "text-gray-400 hover:text-gray-600",
              "aria-label": "清空输入 (Ctrl+L)",
              title: "清空输入 (Ctrl+L)",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            id: "html-input",
            value: input,
            onChange: (e) => setInput(e.target.value),
            placeholder: mode === "encode" ? "输入要编码的HTML文本..." : "输入要解码的HTML实体...",
            className: "w-full h-48 p-4 border border-gray-200 rounded-lg font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-orange-500",
            "aria-describedby": "input-description",
            "aria-invalid": error ? "true" : "false"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { id: "input-description", className: "sr-only", children: [
          "输入需要",
          mode === "encode" ? "编码" : "解码",
          "的HTML内容"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "html-output", className: "font-medium text-gray-700", children: mode === "encode" ? "编码结果" : "解码结果" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: copyOutput,
              disabled: !output,
              className: "text-gray-400 hover:text-gray-600 disabled:opacity-50",
              "aria-label": "复制结果 (Ctrl+C)",
              title: "复制结果 (Ctrl+C)",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-4 h-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            id: "html-output",
            value: output,
            readOnly: true,
            placeholder: "结果将显示在这里...",
            className: "w-full h-48 p-4 border border-gray-200 rounded-lg font-mono text-sm resize-none bg-gray-50",
            "aria-describedby": "output-description",
            "aria-live": "polite"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { id: "output-description", className: "sr-only", children: [
          mode === "encode" ? "编码" : "解码",
          "后的HTML实体"
        ] }),
        copied && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-green-600 text-sm mt-2", role: "status", "aria-live": "polite", children: "已复制到剪贴板" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-center gap-4 mt-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        LoadingButton,
        {
          loading: converting,
          onClick: handleConvert,
          className: "px-8 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg font-medium hover:from-orange-600 hover:to-orange-700 transition-colors",
          "aria-label": mode === "encode" ? "执行编码" : "执行解码",
          title: mode === "encode" ? "执行编码 (Ctrl+Enter)" : "执行解码 (Ctrl+Enter)",
          children: mode === "encode" ? "编码" : "解码"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          onClick: swapMode,
          className: "px-8 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors flex items-center gap-2",
          "aria-label": "交换输入输出",
          title: "交换模式 (Ctrl+S)",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRightLeft, { className: "w-4 h-4" }),
            "交换"
          ]
        }
      )
    ] }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { type: "error", message: error }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 bg-orange-50 rounded-xl p-6 border border-orange-100", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-orange-800 mb-3", children: "常用HTML实体" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3 text-sm", children: Object.entries(HTML_ENTITIES).slice(0, 12).map(([char, entity]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-2 bg-white rounded-lg", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-orange-600", children: entity }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-600", children: char === " " ? "(空格)" : char })
      ] }, entity)) })
    ] })
  ] });
}

export { HtmlEntity as default };
