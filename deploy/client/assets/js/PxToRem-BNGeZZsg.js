import { r as reactExports, j as jsxRuntimeExports, H as Hash } from './index-CD_DvO-f.js';
import { C as Copy, c as copyToClipboard } from './clipboard-FXKIGRDG.js';

function PxToRem() {
  const [input, setInput] = reactExports.useState("");
  const [output, setOutput] = reactExports.useState("");
  const [baseSize, setBaseSize] = reactExports.useState(16);
  const [precision, setPrecision] = reactExports.useState(4);
  const [copied, setCopied] = reactExports.useState(false);
  const convertPxToRem = (css) => {
    return css.replace(/(\d*\.?\d+)px/g, (_match, num) => {
      const px = parseFloat(num);
      const rem = px / baseSize;
      return `${parseFloat(rem.toFixed(precision))}rem`;
    });
  };
  const convertRemToPx = (css) => {
    return css.replace(/(\d*\.?\d+)rem/g, (_match, num) => {
      const rem = parseFloat(num);
      const px = rem * baseSize;
      return `${parseFloat(px.toFixed(precision))}px`;
    });
  };
  const handleConvert = (direction) => {
    if (direction === "toRem") {
      setOutput(convertPxToRem(input));
    } else {
      setOutput(convertRemToPx(input));
    }
  };
  const copyOutput = async () => {
    const success = await copyToClipboard(output);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2e3);
    }
  };
  const quickConvert = [8, 10, 12, 14, 16, 18, 20, 24, 28, 32, 36, 40, 48, 56, 64];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Hash, { className: "w-8 h-8 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "CSS中PX批量转REM工具" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "批量将CSS代码中的PX单位转为REM单位" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "基准字号 (Root Font Size)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "number",
              value: baseSize,
              onChange: (e) => setBaseSize(parseInt(e.target.value) || 16),
              className: "w-24 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-500", children: "px" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "小数精度" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            value: precision,
            onChange: (e) => setPrecision(parseInt(e.target.value)),
            className: "px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 2, children: "2位" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 3, children: "3位" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 4, children: "4位" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 5, children: "5位" })
            ]
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block font-medium text-gray-700 mb-3", children: "输入 CSS 代码" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            value: input,
            onChange: (e) => setInput(e.target.value),
            placeholder: `.example {
  font-size: 16px;
  padding: 24px 32px;
  margin-bottom: 20px;
  border-radius: 8px;
}`,
            className: "w-full h-64 p-4 border border-gray-200 rounded-lg font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: () => handleConvert("toRem"),
              className: "flex-1 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-lg font-medium hover:from-emerald-600 hover:to-emerald-700 transition-colors",
              children: "PX → REM"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: () => handleConvert("toPx"),
              className: "flex-1 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors",
              children: "REM → PX"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-medium text-gray-700", children: "转换结果" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              onClick: copyOutput,
              disabled: !output,
              className: "px-4 py-2 bg-emerald-100 text-emerald-700 rounded-lg hover:bg-emerald-200 transition-colors flex items-center gap-2 disabled:opacity-50",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-4 h-4" }),
                copied ? "已复制" : "复制"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            value: output,
            readOnly: true,
            placeholder: "转换结果将显示在这里...",
            className: "w-full h-64 p-4 border border-gray-200 rounded-lg font-mono text-sm resize-none bg-gray-50"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold text-gray-800 mb-4", children: [
        "快速参考表 (基准: ",
        baseSize,
        "px)"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 md:grid-cols-5 lg:grid-cols-8 gap-3", children: quickConvert.map((px) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 bg-gray-50 rounded-lg text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-gray-500", children: [
          px,
          "px"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono font-medium text-emerald-600", children: [
          parseFloat((px / baseSize).toFixed(precision)),
          "rem"
        ] })
      ] }, px)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 bg-emerald-50 rounded-xl p-6 border border-emerald-100", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-emerald-800 mb-2", children: "为什么使用 REM？" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "text-emerald-700 text-sm leading-relaxed space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• REM 是相对于根元素 (html) 字体大小的单位" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 使用 REM 可以实现整站字体大小的统一缩放" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 有利于响应式设计和无障碍访问" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 公式：rem = px / 基准字号" })
      ] })
    ] })
  ] });
}

export { PxToRem as default };
