import { r as reactExports, j as jsxRuntimeExports, m as Box } from './index-Zfx9zPz5.js';
import { C as Copy, c as copyToClipboard } from './clipboard-hTKDk98J.js';
import { T as Trash2 } from './trash-2-CuIJkzx-.js';
import { P as Plus } from './plus-CqF71HuK.js';

function CssBoxShadow() {
  const [shadows, setShadows] = reactExports.useState([
    { id: 1, x: 0, y: 4, blur: 20, spread: 0, color: "#000000", opacity: 0.15, inset: false }
  ]);
  const [bgColor, setBgColor] = reactExports.useState("#ffffff");
  const [boxColor, setBoxColor] = reactExports.useState("#6366f1");
  const [borderRadius, setBorderRadius] = reactExports.useState(16);
  const [copied, setCopied] = reactExports.useState(false);
  const addShadow = () => {
    setShadows([...shadows, { id: Date.now(), x: 0, y: 8, blur: 30, spread: 0, color: "#000000", opacity: 0.1, inset: false }]);
  };
  const removeShadow = (id) => {
    if (shadows.length > 1) {
      setShadows(shadows.filter((s) => s.id !== id));
    }
  };
  const updateShadow = (id, field, value) => {
    setShadows(shadows.map((s) => s.id === id ? { ...s, [field]: value } : s));
  };
  const hexToRgba = (hex, opacity) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  };
  const generateShadow = () => {
    return shadows.map((s) => {
      const color = hexToRgba(s.color, s.opacity);
      return `${s.inset ? "inset " : ""}${s.x}px ${s.y}px ${s.blur}px ${s.spread}px ${color}`;
    }).join(",\n    ");
  };
  const generateCss = () => {
    return `box-shadow: ${generateShadow()};`;
  };
  const copyCode = async () => {
    const success = await copyToClipboard(generateCss());
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2e3);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Box, { className: "w-8 h-8 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "DIV元素阴影效果生成" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "可视化调整box-shadow并生成CSS代码" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "rounded-xl p-8 min-h-[300px] flex items-center justify-center",
          style: { backgroundColor: bgColor },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-48 h-48 flex items-center justify-center text-white font-semibold",
              style: {
                backgroundColor: boxColor,
                borderRadius: `${borderRadius}px`,
                boxShadow: generateShadow()
              },
              children: "预览效果"
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-gray-800 mb-4", children: "基本设置" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "背景颜色" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "color", value: bgColor, onChange: (e) => setBgColor(e.target.value), className: "w-10 h-10 rounded cursor-pointer" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", value: bgColor, onChange: (e) => setBgColor(e.target.value), className: "flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "元素颜色" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "color", value: boxColor, onChange: (e) => setBoxColor(e.target.value), className: "w-10 h-10 rounded cursor-pointer" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", value: boxColor, onChange: (e) => setBoxColor(e.target.value), className: "flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: [
                "圆角 (",
                borderRadius,
                "px)"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "range", value: borderRadius, onChange: (e) => setBorderRadius(parseInt(e.target.value)), min: 0, max: 100, className: "w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-500 mt-3" })
            ] })
          ] })
        ] }),
        shadows.map((shadow, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold text-gray-800", children: [
              "阴影 ",
              index + 1
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: shadow.inset, onChange: (e) => updateShadow(shadow.id, "inset", e.target.checked), className: "rounded" }),
                "内阴影"
              ] }),
              shadows.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => removeShadow(shadow.id), className: "text-red-500 hover:text-red-600", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" }) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-3 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SliderControl, { label: "X 偏移", value: shadow.x, onChange: (v) => updateShadow(shadow.id, "x", v), min: -50, max: 50, unit: "px" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SliderControl, { label: "Y 偏移", value: shadow.y, onChange: (v) => updateShadow(shadow.id, "y", v), min: -50, max: 50, unit: "px" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SliderControl, { label: "模糊", value: shadow.blur, onChange: (v) => updateShadow(shadow.id, "blur", v), min: 0, max: 100, unit: "px" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SliderControl, { label: "扩展", value: shadow.spread, onChange: (v) => updateShadow(shadow.id, "spread", v), min: -50, max: 50, unit: "px" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SliderControl, { label: "透明度", value: shadow.opacity, onChange: (v) => updateShadow(shadow.id, "opacity", v), min: 0, max: 1, step: 0.05 }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "颜色" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "color", value: shadow.color, onChange: (e) => updateShadow(shadow.id, "color", e.target.value), className: "w-10 h-10 rounded cursor-pointer" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", value: shadow.color, onChange: (e) => updateShadow(shadow.id, "color", e.target.value), className: "flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm" })
              ] })
            ] })
          ] })
        ] }, shadow.id)),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: addShadow,
            className: "w-full py-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 hover:border-blue-500 hover:text-blue-600 transition-colors flex items-center justify-center gap-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-5 h-5" }),
              " 添加阴影层"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-gray-800", children: "CSS 代码" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: copyCode, className: "px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-4 h-4" }),
              copied ? "已复制" : "复制"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "p-4 bg-gray-800 text-gray-100 rounded-lg overflow-x-auto text-sm font-mono whitespace-pre-wrap", children: generateCss() })
        ] })
      ] })
    ] })
  ] });
}
function SliderControl({ label, value, onChange, min, max, step = 1, unit = "" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between mb-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-sm font-medium text-gray-700", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-gray-500", children: [
        value,
        unit
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "range", value, onChange: (e) => onChange(parseFloat(e.target.value)), min, max, step, className: "w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-500" })
  ] });
}

export { CssBoxShadow as default };
