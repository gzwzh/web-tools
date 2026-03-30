import { r as reactExports, u as useResponsive, j as jsxRuntimeExports, B as Binary } from './index-D4tqrQhn.js';
import { L as LoadingButton, A as Alert } from './ErrorHandling-qVdEXxmi.js';
import { u as useToolHistory, F as FavoriteButton } from './FavoriteButton-oMX70MMu.js';
import { c as copyToClipboard, C as Copy } from './clipboard-BYqQ3oM9.js';
import { T as Trash2 } from './trash-2-BVZDdZ14.js';
import { A as ArrowRightLeft } from './arrow-right-left-8i96YPat.js';
import './circle-check-big-D6aBeMCB.js';
import './triangle-alert-BKrWF-6t.js';
import './circle-alert-CFdaw9Hx.js';

function Base64Tool() {
  const [input, setInput] = reactExports.useState("");
  const [output, setOutput] = reactExports.useState("");
  const [mode, setMode] = reactExports.useState("encode");
  const [error, setError] = reactExports.useState("");
  const [copied, setCopied] = reactExports.useState(false);
  const [converting, setConverting] = reactExports.useState(false);
  const { recordToolUsage } = useToolHistory();
  const { isMobile } = useResponsive();
  const inputRef = reactExports.useRef(null);
  const outputRef = reactExports.useRef(null);
  const handleConvert = reactExports.useCallback(async () => {
    if (!input.trim()) {
      setError("请输入要转换的内容");
      return;
    }
    setError("");
    setConverting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 100));
      let result;
      if (mode === "encode") {
        const encoded = btoa(unescape(encodeURIComponent(input)));
        setOutput(encoded);
        result = encoded;
      } else {
        const decoded = decodeURIComponent(escape(atob(input)));
        setOutput(decoded);
        result = decoded;
      }
      recordToolUsage(
        "base64-tool",
        "Base64编解码",
        "编码工具",
        { mode, inputLength: input.length },
        { outputLength: result.length }
      );
    } catch (e) {
      setError(mode === "decode" ? "解码失败，请检查输入是否为有效的Base64字符串" : "编码失败");
    } finally {
      setConverting(false);
    }
  }, [input, mode, recordToolUsage]);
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
    }
  }, [output]);
  const clear = reactExports.useCallback(() => {
    setInput("");
    setOutput("");
    setError("");
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 py-8", role: "main", "aria-label": "Base64编解码工具", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-indigo-400 to-indigo-600 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Binary, { className: "w-8 h-8 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "Base64编解码" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "在线Base64编码和解码工具" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        FavoriteButton,
        {
          toolId: "base64-tool",
          size: isMobile ? "sm" : "md",
          variant: "outline",
          showLabel: false
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mb-6", role: "group", "aria-label": "转换模式选择", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex bg-gray-100 rounded-lg p-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => setMode("encode"),
          className: `px-6 py-2 rounded-lg font-medium transition-colors ${mode === "encode" ? "bg-white text-indigo-600 shadow-sm" : "text-gray-600"}`,
          role: "radio",
          "aria-checked": mode === "encode",
          "aria-label": "编码模式",
          tabIndex: 0,
          children: "编码"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => setMode("decode"),
          className: `px-6 py-2 rounded-lg font-medium transition-colors ${mode === "decode" ? "bg-white text-indigo-600 shadow-sm" : "text-gray-600"}`,
          role: "radio",
          "aria-checked": mode === "decode",
          "aria-label": "解码模式",
          tabIndex: 0,
          children: "解码"
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-medium text-gray-700", htmlFor: "base64-input", children: mode === "encode" ? "原始文本" : "Base64字符串" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: clear,
              className: "text-gray-400 hover:text-gray-600",
              "aria-label": "清空输入",
              title: "清空输入 (Ctrl+L)",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            ref: inputRef,
            id: "base64-input",
            value: input,
            onChange: (e) => setInput(e.target.value),
            placeholder: mode === "encode" ? "输入要编码的文本..." : "输入要解码的Base64字符串...",
            className: "w-full h-48 p-4 border border-gray-200 rounded-lg font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500",
            "aria-label": mode === "encode" ? "输入要编码的文本" : "输入要解码的Base64字符串",
            "aria-describedby": "input-help"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-medium text-gray-700", htmlFor: "base64-output", children: mode === "encode" ? "Base64结果" : "解码结果" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: copyOutput,
              disabled: !output,
              className: "text-gray-400 hover:text-gray-600 disabled:opacity-50",
              "aria-label": "复制结果",
              title: "复制结果 (Ctrl+C)",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-4 h-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            ref: outputRef,
            id: "base64-output",
            value: output,
            readOnly: true,
            placeholder: "结果将显示在这里...",
            className: "w-full h-48 p-4 border border-gray-200 rounded-lg font-mono text-sm resize-none bg-gray-50",
            "aria-label": mode === "encode" ? "Base64编码结果" : "Base64解码结果",
            "aria-describedby": "output-help"
          }
        ),
        output && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { id: "output-help", className: "mt-2 text-sm text-gray-500", children: [
          "字符数: ",
          output.length
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-center gap-4 mt-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        LoadingButton,
        {
          loading: converting,
          onClick: handleConvert,
          className: "px-8 py-3 bg-gradient-to-r from-indigo-500 to-indigo-600 text-white rounded-lg font-medium hover:from-indigo-600 hover:to-indigo-700 transition-colors",
          "aria-label": mode === "encode" ? "执行编码" : "执行解码",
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
    error && /* @__PURE__ */ jsxRuntimeExports.jsx(
      Alert,
      {
        type: "error",
        title: mode === "encode" ? "编码失败" : "解码失败",
        message: error,
        className: "mt-4",
        onClose: () => setError("")
      }
    ),
    copied && /* @__PURE__ */ jsxRuntimeExports.jsx(
      Alert,
      {
        type: "success",
        title: "复制成功",
        message: "结果已复制到剪贴板",
        className: "mt-4",
        onClose: () => setCopied(false)
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 bg-indigo-50 rounded-xl p-6 border border-indigo-100", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-indigo-800 mb-2", children: "什么是 Base64？" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-indigo-700 text-sm leading-relaxed", children: "Base64 是一种基于64个可打印字符来表示二进制数据的编码方式。常用于在URL、Cookie、网页中传输少量二进制数据， 或者在文本协议中嵌入图片等二进制内容。" })
    ] })
  ] });
}

export { Base64Tool as default };
