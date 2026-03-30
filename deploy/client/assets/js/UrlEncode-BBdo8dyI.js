import { r as reactExports, j as jsxRuntimeExports } from './index-BPGXzalj.js';
import { L as LoadingButton, A as Alert } from './ErrorHandling-BQKcrhD1.js';
import { u as useToolHistory, F as FavoriteButton } from './FavoriteButton-_mTy3GHL.js';
import { c as copyToClipboard, C as Copy } from './clipboard-bouQSbLP.js';
import { L as Link } from './link-R5oKI159.js';
import { T as Trash2 } from './trash-2-C8CSP59a.js';
import { A as ArrowRightLeft } from './arrow-right-left-Cv_AM1ZU.js';
import './circle-check-big-sxautf2q.js';
import './triangle-alert-Bkw08fRK.js';
import './circle-alert-fUDQqCnb.js';

function UrlEncode() {
  const [input, setInput] = reactExports.useState("");
  const [output, setOutput] = reactExports.useState("");
  const [mode, setMode] = reactExports.useState("encode");
  const [encodeType, setEncodeType] = reactExports.useState("component");
  const [error, setError] = reactExports.useState("");
  const [copied, setCopied] = reactExports.useState(false);
  const [converting, setConverting] = reactExports.useState(false);
  const { recordToolUsage } = useToolHistory();
  const handleConvert = reactExports.useCallback(async () => {
    if (!input.trim()) return;
    setConverting(true);
    setError("");
    try {
      let result;
      if (mode === "encode") {
        result = encodeType === "component" ? encodeURIComponent(input) : encodeURI(input);
      } else {
        result = encodeType === "component" ? decodeURIComponent(input) : decodeURI(input);
      }
      setOutput(result);
      recordToolUsage("url-encode", "URL编解码", "开发工具", {
        mode,
        encodeType,
        inputLength: input.length,
        outputLength: result.length
      });
    } catch (e) {
      setError("转换失败，请检查输入格式");
    } finally {
      setConverting(false);
    }
  }, [input, mode, encodeType, recordToolUsage]);
  const swapMode = reactExports.useCallback(() => {
    setMode(mode === "encode" ? "decode" : "encode");
    setInput(output);
    setOutput(input);
    setError("");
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
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "w-8 h-8 text-white" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "URL编解码" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "在线URL编码和解码工具" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FavoriteButton, { toolId: "url-encode" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap justify-center gap-4 mb-6", role: "group", "aria-label": "编码模式选择", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex bg-gray-100 rounded-lg p-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => setMode("encode"),
            className: `px-6 py-2 rounded-lg font-medium transition-colors ${mode === "encode" ? "bg-white text-green-600 shadow-sm" : "text-gray-600"}`,
            "aria-pressed": mode === "encode",
            children: "编码"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => setMode("decode"),
            className: `px-6 py-2 rounded-lg font-medium transition-colors ${mode === "decode" ? "bg-white text-green-600 shadow-sm" : "text-gray-600"}`,
            "aria-pressed": mode === "decode",
            children: "解码"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex bg-gray-100 rounded-lg p-1", role: "group", "aria-label": "编码类型选择", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => setEncodeType("component"),
            className: `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${encodeType === "component" ? "bg-white text-green-600 shadow-sm" : "text-gray-600"}`,
            "aria-pressed": encodeType === "component",
            title: "适合编码URL参数值",
            children: "参数编码"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => setEncodeType("full"),
            className: `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${encodeType === "full" ? "bg-white text-green-600 shadow-sm" : "text-gray-600"}`,
            "aria-pressed": encodeType === "full",
            title: "适合编码完整URL",
            children: "完整URL编码"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "url-input", className: "font-medium text-gray-700", children: mode === "encode" ? "原始文本" : "编码后的URL" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: clear,
              className: "text-gray-400 hover:text-gray-600",
              "aria-label": "清空输入",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            id: "url-input",
            value: input,
            onChange: (e) => setInput(e.target.value),
            placeholder: mode === "encode" ? "输入要编码的文本或URL..." : "输入要解码的URL...",
            className: "w-full h-48 p-4 border border-gray-200 rounded-lg font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-green-500",
            "aria-invalid": error ? "true" : "false"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "url-output", className: "font-medium text-gray-700", children: mode === "encode" ? "编码结果" : "解码结果" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: copyOutput,
              disabled: !output,
              className: "text-gray-400 hover:text-gray-600 disabled:opacity-50",
              "aria-label": "复制结果",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-4 h-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            id: "url-output",
            value: output,
            readOnly: true,
            placeholder: "结果将显示在这里...",
            className: "w-full h-48 p-4 border border-gray-200 rounded-lg font-mono text-sm resize-none bg-gray-50",
            "aria-live": "polite"
          }
        ),
        copied && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-green-600 text-sm mt-2", role: "status", "aria-live": "polite", children: "已复制到剪贴板" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-center gap-4 mt-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        LoadingButton,
        {
          loading: converting,
          onClick: handleConvert,
          className: "px-8 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-medium hover:from-green-600 hover:to-green-700 transition-colors",
          children: mode === "encode" ? "编码" : "解码"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          onClick: swapMode,
          className: "px-8 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors flex items-center gap-2",
          "aria-label": "交换输入输出",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRightLeft, { className: "w-4 h-4" }),
            "交换"
          ]
        }
      )
    ] }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { type: "error", message: error }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 bg-green-50 rounded-xl p-6 border border-green-100", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-green-800 mb-2", children: "编码方式说明" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "text-green-700 text-sm leading-relaxed space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "参数编码" }),
          "：编码所有特殊字符，适用于URL参数值",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-600", children: "例如：hello world → hello%20world" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "完整URL编码" }),
          "：保留URL结构字符，适用于完整URL",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-600", children: "例如：https://example.com/路径 → https://example.com/%E8%B7%AF%E5%BE%84" })
        ] })
      ] })
    ] })
  ] });
}

export { UrlEncode as default };
