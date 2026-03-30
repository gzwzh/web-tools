import { r as reactExports, j as jsxRuntimeExports, m as Box } from './index-D4tqrQhn.js';
import { C as Copy, c as copyToClipboard } from './clipboard-BYqQ3oM9.js';

function CssNeumorphism() {
  const [bgColor, setBgColor] = reactExports.useState("#e0e5ec");
  const [size, setSize] = reactExports.useState(200);
  const [radius, setRadius] = reactExports.useState(50);
  const [distance, setDistance] = reactExports.useState(20);
  const [intensity, setIntensity] = reactExports.useState(0.15);
  const [blur, setBlur] = reactExports.useState(60);
  const [shape, setShape] = reactExports.useState("flat");
  const [copied, setCopied] = reactExports.useState(false);
  const adjustColor = (hex, amount) => {
    const num = parseInt(hex.slice(1), 16);
    const r = Math.min(255, Math.max(0, (num >> 16) + amount));
    const g = Math.min(255, Math.max(0, (num >> 8 & 255) + amount));
    const b = Math.min(255, Math.max(0, (num & 255) + amount));
    return `#${(r << 16 | g << 8 | b).toString(16).padStart(6, "0")}`;
  };
  const lightColor = adjustColor(bgColor, Math.round(255 * intensity));
  const darkColor = adjustColor(bgColor, -Math.round(255 * intensity));
  const generateShadow = () => {
    const d = distance;
    const b = blur;
    switch (shape) {
      case "concave":
        return `inset ${d}px ${d}px ${b}px ${darkColor}, inset -${d}px -${d}px ${b}px ${lightColor}`;
      case "convex":
        return `${d}px ${d}px ${b}px ${darkColor}, -${d}px -${d}px ${b}px ${lightColor}, inset ${d}px ${d}px ${b}px ${lightColor}, inset -${d}px -${d}px ${b}px ${darkColor}`;
      case "pressed":
        return `inset ${d}px ${d}px ${b}px ${darkColor}, inset -${d}px -${d}px ${b}px ${lightColor}`;
      default:
        return `${d}px ${d}px ${b}px ${darkColor}, -${d}px -${d}px ${b}px ${lightColor}`;
    }
  };
  const generateBackground = () => {
    switch (shape) {
      case "concave":
        return `linear-gradient(145deg, ${darkColor}, ${lightColor})`;
      case "convex":
        return `linear-gradient(145deg, ${lightColor}, ${darkColor})`;
      default:
        return bgColor;
    }
  };
  const generateCss = () => {
    const bg = shape === "concave" || shape === "convex" ? `background: ${generateBackground()};` : `background: ${bgColor};`;
    return `${bg}
border-radius: ${radius}px;
box-shadow: ${generateShadow()};`;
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
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-gray-400 to-gray-600 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Box, { className: "w-8 h-8 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "新拟态风格CSS代码生成器" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "一键生成Neumorphism新拟态风格CSS代码" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "rounded-xl p-8 min-h-[400px] flex items-center justify-center transition-colors",
          style: { backgroundColor: bgColor },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex items-center justify-center text-gray-500 font-medium transition-all",
              style: {
                width: `${size}px`,
                height: `${size}px`,
                borderRadius: `${radius}px`,
                background: generateBackground(),
                boxShadow: generateShadow()
              },
              children: "新拟态"
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-gray-800 mb-4", children: "形状类型" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-2", children: [
            { value: "flat", label: "平面" },
            { value: "concave", label: "凹面" },
            { value: "convex", label: "凸面" },
            { value: "pressed", label: "按下" }
          ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: () => setShape(item.value),
              className: `py-3 rounded-lg font-medium transition-colors ${shape === item.value ? "bg-gray-800 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`,
              children: item.label
            },
            item.value
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-gray-800 mb-4", children: "颜色设置" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "预设颜色" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: [
              { color: "#e0e5ec", name: "经典灰" },
              { color: "#f0f0f3", name: "浅灰" },
              { color: "#d1d9e6", name: "蓝灰" },
              { color: "#e8dfd5", name: "米色" },
              { color: "#dfe6e9", name: "冷灰" },
              { color: "#ffeaa7", name: "暖黄" },
              { color: "#dfe4ea", name: "银灰" },
              { color: "#f8e1e7", name: "粉色" },
              { color: "#d5f5e3", name: "薄荷" },
              { color: "#e8daef", name: "淡紫" }
            ].map((preset) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: () => setBgColor(preset.color),
                className: `w-10 h-10 rounded-lg border-2 transition-all hover:scale-110 ${bgColor === preset.color ? "border-gray-800 ring-2 ring-gray-400" : "border-gray-200"}`,
                style: { backgroundColor: preset.color },
                title: preset.name
              },
              preset.color
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "背景色" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 items-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "color",
                    value: bgColor,
                    onChange: (e) => setBgColor(e.target.value),
                    className: "w-12 h-12 rounded-lg cursor-pointer border border-gray-200 flex-shrink-0"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "text",
                    value: bgColor,
                    onChange: (e) => setBgColor(e.target.value),
                    className: "w-28 px-3 py-2 border border-gray-200 rounded-lg text-sm font-mono"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "亮色 (自动计算)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 items-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-12 h-12 rounded-lg border border-gray-200 flex-shrink-0",
                      style: { backgroundColor: lightColor }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-mono text-gray-500", children: lightColor })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "暗色 (自动计算)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 items-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-12 h-12 rounded-lg border border-gray-200 flex-shrink-0",
                      style: { backgroundColor: darkColor }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-mono text-gray-500", children: darkColor })
                ] })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-gray-800 mb-4", children: "参数调整" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SliderControl, { label: "尺寸", value: size, onChange: setSize, min: 50, max: 300, unit: "px" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SliderControl, { label: "圆角", value: radius, onChange: setRadius, min: 0, max: 150, unit: "px" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SliderControl, { label: "阴影距离", value: distance, onChange: setDistance, min: 5, max: 50, unit: "px" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SliderControl, { label: "模糊程度", value: blur, onChange: setBlur, min: 10, max: 100, unit: "px" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SliderControl, { label: "对比度", value: intensity, onChange: setIntensity, min: 0.05, max: 0.3, step: 0.01 })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-gray-800", children: "CSS 代码" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: copyCode, className: "px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-4 h-4" }),
              copied ? "已复制" : "复制"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "p-4 bg-gray-800 text-gray-100 rounded-lg overflow-x-auto text-sm font-mono whitespace-pre-wrap", children: generateCss() })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 bg-gray-100 rounded-xl p-6 border border-gray-200", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-gray-800 mb-2", children: "什么是新拟态 (Neumorphism)？" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-600 text-sm leading-relaxed", children: "新拟态是一种UI设计风格，通过柔和的阴影和高光创造出元素从背景中凸起或凹陷的效果。 它结合了扁平化设计的简洁和拟物化设计的立体感，给人一种柔软、舒适的视觉体验。 使用时建议选择柔和的背景色，避免纯白或纯黑。" })
    ] })
  ] });
}
function SliderControl({ label, value, onChange, min, max, step = 1, unit = "" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between mb-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-sm font-medium text-gray-700", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-gray-500", children: [
        typeof value === "number" && value < 1 ? value.toFixed(2) : value,
        unit
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "range", value, onChange: (e) => onChange(parseFloat(e.target.value)), min, max, step, className: "w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gray-600" })
  ] });
}

export { CssNeumorphism as default };
