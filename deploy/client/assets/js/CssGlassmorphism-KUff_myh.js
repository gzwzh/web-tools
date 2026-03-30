import { r as reactExports, j as jsxRuntimeExports, l as Square } from './index-BPGXzalj.js';
import { C as Copy, c as copyToClipboard } from './clipboard-bouQSbLP.js';

function CssGlassmorphism() {
  const [blur, setBlur] = reactExports.useState(10);
  const [transparency, setTransparency] = reactExports.useState(0.25);
  const [saturation, setSaturation] = reactExports.useState(180);
  const [borderRadius, setBorderRadius] = reactExports.useState(16);
  const [borderOpacity, setBorderOpacity] = reactExports.useState(0.18);
  const [copied, setCopied] = reactExports.useState(false);
  const generateCss = () => {
    return `background: rgba(255, 255, 255, ${transparency});
border-radius: ${borderRadius}px;
box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
backdrop-filter: blur(${blur}px) saturate(${saturation}%);
-webkit-backdrop-filter: blur(${blur}px) saturate(${saturation}%);
border: 1px solid rgba(255, 255, 255, ${borderOpacity});`;
  };
  const copyCode = async () => {
    const success = await copyToClipboard(generateCss());
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2e3);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-sky-400 to-sky-600 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Square, { className: "w-8 h-8 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "CSS毛玻璃效果生成器" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "一键生成Glassmorphism毛玻璃效果CSS代码" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "rounded-xl p-6 min-h-[400px] flex items-center justify-center overflow-hidden",
          style: {
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-10 -left-10 w-32 h-32 bg-pink-400 rounded-full opacity-70" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-10 -right-10 w-40 h-40 bg-blue-400 rounded-full opacity-70" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-20 right-10 w-24 h-24 bg-yellow-400 rounded-full opacity-70" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "relative z-10 w-72 p-8",
                style: {
                  background: `rgba(255, 255, 255, ${transparency})`,
                  borderRadius: `${borderRadius}px`,
                  boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
                  backdropFilter: `blur(${blur}px) saturate(${saturation}%)`,
                  WebkitBackdropFilter: `blur(${blur}px) saturate(${saturation}%)`,
                  border: `1px solid rgba(255, 255, 255, ${borderOpacity})`
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-bold text-white mb-2", children: "毛玻璃效果" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-sm", children: "Glassmorphism 是一种现代UI设计风格，通过模糊背景创造出玻璃质感。" })
                ]
              }
            )
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-gray-800 mb-4", children: "调整参数" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SliderControl,
              {
                label: "模糊程度",
                value: blur,
                onChange: setBlur,
                min: 0,
                max: 30,
                unit: "px"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SliderControl,
              {
                label: "背景透明度",
                value: transparency,
                onChange: setTransparency,
                min: 0,
                max: 1,
                step: 0.05
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SliderControl,
              {
                label: "饱和度",
                value: saturation,
                onChange: setSaturation,
                min: 100,
                max: 300,
                unit: "%"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SliderControl,
              {
                label: "圆角",
                value: borderRadius,
                onChange: setBorderRadius,
                min: 0,
                max: 50,
                unit: "px"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SliderControl,
              {
                label: "边框透明度",
                value: borderOpacity,
                onChange: setBorderOpacity,
                min: 0,
                max: 1,
                step: 0.05
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-gray-800", children: "CSS 代码" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: copyCode,
                className: "px-4 py-2 bg-sky-100 text-sky-700 rounded-lg hover:bg-sky-200 transition-colors flex items-center gap-2",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-4 h-4" }),
                  copied ? "已复制" : "复制"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "p-4 bg-gray-800 text-gray-100 rounded-lg overflow-x-auto text-sm font-mono whitespace-pre-wrap", children: generateCss() })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 bg-sky-50 rounded-xl p-6 border border-sky-100", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sky-800 mb-2", children: "浏览器兼容性" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sky-700 text-sm", children: "backdrop-filter 在现代浏览器中支持良好，但在 Firefox 中需要用户手动启用。 建议添加 -webkit- 前缀以支持 Safari。对于不支持的浏览器，可以使用纯色背景作为降级方案。" })
    ] })
  ] });
}
function SliderControl({ label, value, onChange, min, max, step = 1, unit = "" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between mb-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-sm font-medium text-gray-700", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-gray-500", children: [
        value,
        unit
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type: "range",
        value,
        onChange: (e) => onChange(parseFloat(e.target.value)),
        min,
        max,
        step,
        className: "w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-sky-500"
      }
    )
  ] });
}

export { CssGlassmorphism as default };
