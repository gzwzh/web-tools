import { r as reactExports, j as jsxRuntimeExports, n as Minimize2 } from './index-BD_GsljG.js';
import { A as Alert, L as LoadingButton } from './ErrorHandling-Dc8tQzP5.js';
import { u as useToolHistory, F as FavoriteButton } from './FavoriteButton-9gaXNPQs.js';
import { C as Copy, c as copyToClipboard } from './clipboard-BqK2qN5T.js';
import { A as ArrowRightLeft } from './arrow-right-left-d62NVz6w.js';
import './circle-check-big-CmUq1Dzh.js';
import './triangle-alert-BgP9SOjQ.js';
import './circle-alert-BrPK6lf2.js';

function JsMinify() {
  const [input, setInput] = reactExports.useState("");
  const [output, setOutput] = reactExports.useState("");
  const [mode, setMode] = reactExports.useState("minify");
  const [copied, setCopied] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  const { recordToolUsage } = useToolHistory();
  reactExports.useEffect(() => {
    recordToolUsage("js-minify", "JavaScript压缩/格式化", "开发工具");
  }, [recordToolUsage]);
  const inputRef = reactExports.useRef(null);
  const outputRef = reactExports.useRef(null);
  const minifyJs = (code) => {
    let result = code;
    result = result.replace(/\/\/.*$/gm, "");
    result = result.replace(/\/\*[\s\S]*?\*\//g, "");
    result = result.replace(/\s+/g, " ");
    result = result.replace(/\s*([{}\[\]();,:<>+\-*\/=!&|?])\s*/g, "$1");
    result = result.replace(/\bfunction\(/g, "function (");
    result = result.replace(/\bif\(/g, "if (");
    result = result.replace(/\bfor\(/g, "for (");
    result = result.replace(/\bwhile\(/g, "while (");
    result = result.replace(/\bswitch\(/g, "switch (");
    result = result.replace(/\breturn\{/g, "return {");
    result = result.trim();
    return result;
  };
  const beautifyJs = (code) => {
    let result = code;
    let indent = 0;
    const lines = [];
    let currentLine = "";
    for (let i = 0; i < result.length; i++) {
      const char = result[i];
      if (char === "{" || char === "[") {
        currentLine += char;
        lines.push("  ".repeat(indent) + currentLine.trim());
        currentLine = "";
        indent++;
      } else if (char === "}" || char === "]") {
        if (currentLine.trim()) {
          lines.push("  ".repeat(indent) + currentLine.trim());
          currentLine = "";
        }
        indent = Math.max(0, indent - 1);
        lines.push("  ".repeat(indent) + char);
      } else if (char === ";") {
        currentLine += char;
        lines.push("  ".repeat(indent) + currentLine.trim());
        currentLine = "";
      } else if (char === ",") {
        currentLine += char;
        if (result[i + 1] !== " " && result[i + 1] !== "\n") {
          currentLine += " ";
        }
      } else {
        currentLine += char;
      }
    }
    if (currentLine.trim()) {
      lines.push("  ".repeat(indent) + currentLine.trim());
    }
    return lines.filter((l) => l.trim()).join("\n");
  };
  const handleConvert = () => {
    try {
      setError(null);
      let result;
      if (mode === "minify") {
        result = minifyJs(input);
      } else {
        result = beautifyJs(input);
      }
      setOutput(result);
      recordToolUsage(
        "js-minify",
        "JS压缩与格式化",
        "开发工具",
        { mode, inputLength: input.length, outputLength: result.length },
        { result }
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "处理失败");
    }
  };
  const copyOutput = async () => {
    const success = await copyToClipboard(output);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2e3);
    } else {
      setError("复制失败，请手动复制");
    }
  };
  const clear = () => {
    setInput("");
    setOutput("");
    setError(null);
    inputRef.current?.focus();
  };
  const getStats = () => {
    const inputSize = new Blob([input]).size;
    const outputSize = new Blob([output]).size;
    const ratio = inputSize > 0 ? Math.round((1 - outputSize / inputSize) * 100) : 0;
    return { inputSize, outputSize, ratio };
  };
  const stats = getStats();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-yellow-500 to-amber-600 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minimize2, { className: "w-8 h-8 text-white" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "JS压缩与格式化" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "在线JavaScript代码压缩与美化工具" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FavoriteButton, { toolId: "js-minify" }) })
    ] }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { type: "error", message: error, onClose: () => setError(null) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex bg-gray-100 rounded-lg p-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => setMode("minify"),
          className: `px-6 py-2 rounded-lg font-medium transition-colors ${mode === "minify" ? "bg-white text-yellow-600 shadow-sm" : "text-gray-600"}`,
          "aria-label": "切换到压缩模式",
          title: "切换到压缩模式 (Alt+1)",
          children: "压缩"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => setMode("beautify"),
          className: `px-6 py-2 rounded-lg font-medium transition-colors ${mode === "beautify" ? "bg-white text-yellow-600 shadow-sm" : "text-gray-600"}`,
          "aria-label": "切换到格式化模式",
          title: "切换到格式化模式 (Alt+2)",
          children: "格式化"
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 bg-gray-50 border-b border-gray-100 flex justify-between items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-gray-700", children: "输入" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-gray-500", children: [
            stats.inputSize,
            " bytes"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            ref: inputRef,
            value: input,
            onChange: (e) => setInput(e.target.value),
            placeholder: "在这里粘贴 JavaScript 代码...",
            className: "w-full h-80 p-4 font-mono text-sm resize-none focus:outline-none",
            spellCheck: false,
            "aria-label": "JavaScript输入区域",
            title: "按 Ctrl+Enter 执行转换，Ctrl+L 清空输入"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 bg-gray-50 border-b border-gray-100 flex justify-between items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-gray-700", children: "输出" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-gray-500", children: [
              stats.outputSize,
              " bytes"
            ] }),
            mode === "minify" && stats.ratio > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-green-600", children: [
              "-",
              stats.ratio,
              "%"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: copyOutput,
                disabled: !output,
                className: "text-gray-400 hover:text-gray-600 disabled:opacity-50",
                "aria-label": "复制输出结果",
                title: "复制结果 (Ctrl+C)",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-4 h-4" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            ref: outputRef,
            value: output,
            readOnly: true,
            placeholder: "结果将显示在这里...",
            className: "w-full h-80 p-4 font-mono text-sm resize-none bg-gray-50",
            "aria-label": "JavaScript输出区域"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-center gap-4 mt-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        LoadingButton,
        {
          loading: false,
          onClick: handleConvert,
          className: "px-8 py-3 bg-gradient-to-r from-yellow-500 to-amber-600 text-white rounded-lg font-medium hover:from-yellow-600 hover:to-amber-700 transition-colors",
          "aria-label": mode === "minify" ? "执行压缩" : "执行格式化",
          title: mode === "minify" ? "执行压缩 (Ctrl+Enter)" : "执行格式化 (Ctrl+Enter)",
          children: mode === "minify" ? "压缩代码" : "格式化代码"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          onClick: () => {
            setInput(output);
            setOutput("");
          },
          disabled: !output,
          className: "px-8 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors disabled:opacity-50 flex items-center gap-2",
          "aria-label": "交换输入输出",
          title: "交换模式 (Ctrl+S)",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRightLeft, { className: "w-4 h-4" }),
            "交换"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: clear,
          className: "px-8 py-3 bg-red-100 text-red-700 rounded-lg font-medium hover:bg-red-200 transition-colors",
          "aria-label": "清空输入",
          title: "清空输入 (Ctrl+L)",
          children: "清空"
        }
      )
    ] }),
    copied && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-green-600 mt-4", children: "已复制到剪贴板" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 bg-yellow-50 rounded-xl p-6 border border-yellow-100", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-yellow-800 mb-2", children: "功能说明" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "text-yellow-700 text-sm leading-relaxed space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 压缩：移除注释、空白字符，减小文件体积" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 格式化：添加缩进和换行，提高代码可读性" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 注意：这是简化版工具，复杂代码建议使用专业工具如 Terser" })
      ] })
    ] })
  ] });
}

export { JsMinify as default };
