import { r as reactExports, j as jsxRuntimeExports, p as Type } from './index-BD_GsljG.js';
import { C as Copy, c as copyToClipboard } from './clipboard-BqK2qN5T.js';
import { T as Trash2 } from './trash-2-DazziLht.js';
import { P as Plus } from './plus-GvjNHbBQ.js';

function CssTextShadow() {
  const [shadows, setShadows] = reactExports.useState([
    { id: 1, x: 2, y: 2, blur: 4, color: "#000000", opacity: 0.3 }
  ]);
  const [text, setText] = reactExports.useState("文字阴影效果");
  const [fontSize, setFontSize] = reactExports.useState(48);
  const [textColor, setTextColor] = reactExports.useState("#333333");
  const [bgColor] = reactExports.useState("#ffffff");
  const [copied, setCopied] = reactExports.useState(false);
  const addShadow = () => {
    setShadows([...shadows, { id: Date.now(), x: 3, y: 3, blur: 6, color: "#000000", opacity: 0.2 }]);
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
      return `${s.x}px ${s.y}px ${s.blur}px ${color}`;
    }).join(", ");
  };
  const generateCss = () => {
    return `text-shadow: ${generateShadow()};`;
  };
  const copyCode = async () => {
    const success = await copyToClipboard(generateCss());
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2e3);
    }
  };
  const presets = [
    { name: "简单阴影", shadows: [{ id: 1, x: 2, y: 2, blur: 4, color: "#000000", opacity: 0.3 }] },
    { name: "发光效果", shadows: [{ id: 1, x: 0, y: 0, blur: 10, color: "#00ff00", opacity: 0.8 }] },
    { name: "霓虹灯", shadows: [
      { id: 1, x: 0, y: 0, blur: 5, color: "#ff00ff", opacity: 1 },
      { id: 2, x: 0, y: 0, blur: 10, color: "#ff00ff", opacity: 0.8 },
      { id: 3, x: 0, y: 0, blur: 20, color: "#ff00ff", opacity: 0.6 }
    ] },
    { name: "立体效果", shadows: [
      { id: 1, x: 1, y: 1, blur: 0, color: "#666666", opacity: 1 },
      { id: 2, x: 2, y: 2, blur: 0, color: "#888888", opacity: 1 },
      { id: 3, x: 3, y: 3, blur: 0, color: "#aaaaaa", opacity: 1 }
    ] },
    { name: "浮雕效果", shadows: [
      { id: 1, x: -1, y: -1, blur: 1, color: "#ffffff", opacity: 0.8 },
      { id: 2, x: 1, y: 1, blur: 1, color: "#000000", opacity: 0.3 }
    ] }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Type, { className: "w-8 h-8 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "CSS文字阴影效果生成" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "可视化调整text-shadow并生成CSS代码" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-gray-500 py-2", children: "预设效果：" }),
      presets.map((preset) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => setShadows(preset.shadows),
          className: "px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-purple-100 hover:text-purple-700 text-sm transition-colors",
          children: preset.name
        },
        preset.name
      ))
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "rounded-xl p-8 min-h-[250px] flex items-center justify-center",
          style: { backgroundColor: bgColor },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              style: {
                fontSize: `${fontSize}px`,
                color: textColor,
                textShadow: generateShadow(),
                fontWeight: "bold"
              },
              children: text
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-gray-800 mb-4", children: "文字设置" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "预览文字" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "text",
                  value: text,
                  onChange: (e) => setText(e.target.value),
                  className: "w-full px-3 py-2 border border-gray-200 rounded-lg"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: [
                "字号 (",
                fontSize,
                "px)"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "range", value: fontSize, onChange: (e) => setFontSize(parseInt(e.target.value)), min: 12, max: 100, className: "w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-500 mt-2" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "文字颜色" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 items-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "color", value: textColor, onChange: (e) => setTextColor(e.target.value), className: "w-12 h-12 rounded-lg cursor-pointer border border-gray-200 flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", value: textColor, onChange: (e) => setTextColor(e.target.value), className: "w-24 px-3 py-2 border border-gray-200 rounded-lg text-sm font-mono" })
              ] })
            ] })
          ] })
        ] }),
        shadows.map((shadow, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold text-gray-800", children: [
              "阴影 ",
              index + 1
            ] }),
            shadows.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => removeShadow(shadow.id), className: "text-red-500 hover:text-red-600", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-3 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SliderControl, { label: "X 偏移", value: shadow.x, onChange: (v) => updateShadow(shadow.id, "x", v), min: -30, max: 30, unit: "px" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SliderControl, { label: "Y 偏移", value: shadow.y, onChange: (v) => updateShadow(shadow.id, "y", v), min: -30, max: 30, unit: "px" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SliderControl, { label: "模糊", value: shadow.blur, onChange: (v) => updateShadow(shadow.id, "blur", v), min: 0, max: 50, unit: "px" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SliderControl, { label: "透明度", value: shadow.opacity, onChange: (v) => updateShadow(shadow.id, "opacity", v), min: 0, max: 1, step: 0.05 }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "颜色" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 items-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "color", value: shadow.color, onChange: (e) => updateShadow(shadow.id, "color", e.target.value), className: "w-12 h-12 rounded-lg cursor-pointer border border-gray-200 flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", value: shadow.color, onChange: (e) => updateShadow(shadow.id, "color", e.target.value), className: "w-24 px-3 py-2 border border-gray-200 rounded-lg text-sm font-mono" })
              ] })
            ] })
          ] })
        ] }, shadow.id)),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: addShadow,
            className: "w-full py-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 hover:border-purple-500 hover:text-purple-600 transition-colors flex items-center justify-center gap-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-5 h-5" }),
              " 添加阴影层"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-gray-800", children: "CSS 代码" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: copyCode, className: "px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors flex items-center gap-2", children: [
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
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "range", value, onChange: (e) => onChange(parseFloat(e.target.value)), min, max, step, className: "w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-500" })
  ] });
}

export { CssTextShadow as default };
