import { r as reactExports, j as jsxRuntimeExports, l as Square } from './index-C_cpwEMl.js';
import { C as Copy, c as copyToClipboard } from './clipboard-B819kkN8.js';
import { L as Link } from './link-B6yWzmHH.js';
import { U as Unlink } from './unlink-Db2Znt1h.js';

function CssBorderRadius() {
  const [linked, setLinked] = reactExports.useState(true);
  const [topLeft, setTopLeft] = reactExports.useState(16);
  const [topRight, setTopRight] = reactExports.useState(16);
  const [bottomRight, setBottomRight] = reactExports.useState(16);
  const [bottomLeft, setBottomLeft] = reactExports.useState(16);
  const [bgColor, setBgColor] = reactExports.useState("#6366f1");
  const [copied, setCopied] = reactExports.useState(false);
  const handleChange = (corner, value) => {
    if (linked) {
      setTopLeft(value);
      setTopRight(value);
      setBottomRight(value);
      setBottomLeft(value);
    } else {
      switch (corner) {
        case "topLeft":
          setTopLeft(value);
          break;
        case "topRight":
          setTopRight(value);
          break;
        case "bottomRight":
          setBottomRight(value);
          break;
        case "bottomLeft":
          setBottomLeft(value);
          break;
      }
    }
  };
  const generateCss = () => {
    if (topLeft === topRight && topRight === bottomRight && bottomRight === bottomLeft) {
      return `border-radius: ${topLeft}px;`;
    }
    return `border-radius: ${topLeft}px ${topRight}px ${bottomRight}px ${bottomLeft}px;`;
  };
  const copyCode = async () => {
    const success = await copyToClipboard(generateCss());
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2e3);
    }
  };
  const presets = [
    { name: "无圆角", values: [0, 0, 0, 0] },
    { name: "小圆角", values: [4, 4, 4, 4] },
    { name: "中圆角", values: [8, 8, 8, 8] },
    { name: "大圆角", values: [16, 16, 16, 16] },
    { name: "圆形", values: [50, 50, 50, 50] },
    { name: "胶囊", values: [100, 100, 100, 100] },
    { name: "左圆角", values: [16, 0, 0, 16] },
    { name: "右圆角", values: [0, 16, 16, 0] },
    { name: "上圆角", values: [16, 16, 0, 0] },
    { name: "下圆角", values: [0, 0, 16, 16] },
    { name: "对角", values: [16, 0, 16, 0] },
    { name: "叶子", values: [0, 50, 0, 50] }
  ];
  const applyPreset = (values) => {
    setLinked(false);
    setTopLeft(values[0]);
    setTopRight(values[1]);
    setBottomRight(values[2]);
    setBottomLeft(values[3]);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-red-400 to-red-600 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Square, { className: "w-8 h-8 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "CSS圆角效果生成" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "可视化调整border-radius并生成CSS代码" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-gray-500 py-2", children: "预设：" }),
      presets.map((preset) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => applyPreset(preset.values),
          className: "px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-red-100 hover:text-red-700 text-sm transition-colors",
          children: preset.name
        },
        preset.name
      ))
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-gray-100 rounded-xl p-8 min-h-[400px] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "w-64 h-64 flex items-center justify-center text-white font-semibold shadow-lg",
          style: {
            backgroundColor: bgColor,
            borderRadius: `${topLeft}px ${topRight}px ${bottomRight}px ${bottomLeft}px`
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg", children: "预览效果" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm opacity-80 mt-1", children: [
              topLeft,
              " / ",
              topRight,
              " / ",
              bottomRight,
              " / ",
              bottomLeft
            ] })
          ] })
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-gray-800", children: "圆角设置" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: () => setLinked(!linked),
                className: `flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-colors ${linked ? "bg-red-100 text-red-700" : "bg-gray-100 text-gray-600"}`,
                children: [
                  linked ? /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Unlink, { className: "w-4 h-4" }),
                  linked ? "已链接" : "独立调整"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SliderControl,
              {
                label: "左上角",
                value: topLeft,
                onChange: (v) => handleChange("topLeft", v),
                max: 100
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SliderControl,
              {
                label: "右上角",
                value: topRight,
                onChange: (v) => handleChange("topRight", v),
                max: 100
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SliderControl,
              {
                label: "左下角",
                value: bottomLeft,
                onChange: (v) => handleChange("bottomLeft", v),
                max: 100
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SliderControl,
              {
                label: "右下角",
                value: bottomRight,
                onChange: (v) => handleChange("bottomRight", v),
                max: 100
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-gray-800 mb-4", children: "元素颜色" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "color",
                value: bgColor,
                onChange: (e) => setBgColor(e.target.value),
                className: "w-12 h-12 rounded-lg cursor-pointer"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "text",
                value: bgColor,
                onChange: (e) => setBgColor(e.target.value),
                className: "flex-1 px-4 py-2 border border-gray-200 rounded-lg"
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
                className: "px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors flex items-center gap-2",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-4 h-4" }),
                  copied ? "已复制" : "复制"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "p-4 bg-gray-800 text-gray-100 rounded-lg overflow-x-auto text-sm font-mono", children: generateCss() })
        ] })
      ] })
    ] })
  ] });
}
function SliderControl({ label, value, onChange, max }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between mb-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-sm font-medium text-gray-700", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-gray-500", children: [
        value,
        "px"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type: "range",
        value,
        onChange: (e) => onChange(parseInt(e.target.value)),
        min: 0,
        max,
        className: "w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-500"
      }
    )
  ] });
}

export { CssBorderRadius as default };
