import { r as reactExports, j as jsxRuntimeExports, q as Award } from './index-DirPq9Ya.js';
import { L as LazyImage } from './LazyImage-DL_Xf3N4.js';
import { c as copyToClipboard, C as Copy } from './clipboard-CxZJAsb4.js';
import { D as Download } from './download-DSZs-me0.js';

function ShieldBadge() {
  const [label, setLabel] = reactExports.useState("version");
  const [message, setMessage] = reactExports.useState("1.0.0");
  const [color, setColor] = reactExports.useState("blue");
  const [style, setStyle] = reactExports.useState("flat");
  const [logo, setLogo] = reactExports.useState("");
  const [logoColor, setLogoColor] = reactExports.useState("white");
  const [copied, setCopied] = reactExports.useState(false);
  const colors = [
    { name: "brightgreen", hex: "#4c1" },
    { name: "green", hex: "#97ca00" },
    { name: "yellow", hex: "#dfb317" },
    { name: "yellowgreen", hex: "#a4a61d" },
    { name: "orange", hex: "#fe7d37" },
    { name: "red", hex: "#e05d44" },
    { name: "blue", hex: "#007ec6" },
    { name: "lightgrey", hex: "#9f9f9f" },
    { name: "success", hex: "#97ca00" },
    { name: "important", hex: "#fe7d37" },
    { name: "critical", hex: "#e05d44" },
    { name: "informational", hex: "#007ec6" },
    { name: "inactive", hex: "#9f9f9f" }
  ];
  const styles = ["flat", "flat-square", "plastic", "for-the-badge", "social"];
  const logos = ["", "github", "npm", "docker", "python", "javascript", "typescript", "react", "vue", "angular", "nodejs", "java", "go", "rust", "php", "ruby", "swift", "kotlin"];
  const generateUrl = () => {
    let url = `https://img.shields.io/badge/${encodeURIComponent(label)}-${encodeURIComponent(message)}-${color}`;
    const params = new URLSearchParams();
    if (style !== "flat") params.set("style", style);
    if (logo) params.set("logo", logo);
    if (logo && logoColor !== "white") params.set("logoColor", logoColor);
    const queryString = params.toString();
    return queryString ? `${url}?${queryString}` : url;
  };
  const generateMarkdown = () => {
    return `![${label}](${generateUrl()})`;
  };
  const generateHtml = () => {
    return `<img src="${generateUrl()}" alt="${label}">`;
  };
  const copyToClipboard$1 = async (text) => {
    const success = await copyToClipboard(text);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2e3);
    }
  };
  const downloadSvg = async () => {
    try {
      const response = await fetch(generateUrl());
      const svg = await response.text();
      const blob = new Blob([svg], { type: "image/svg+xml" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${label}-${message}.svg`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      alert("下载失败，请稍后重试");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-slate-600 to-slate-800 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "w-8 h-8 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "在线Shield Badge生成" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "在线生成SVG格式的Shield Badge徽章" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-gray-800 mb-4", children: "基本设置" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "标签 (Label)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "text",
                  value: label,
                  onChange: (e) => setLabel(e.target.value),
                  placeholder: "version",
                  className: "w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-500"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "内容 (Message)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "text",
                  value: message,
                  onChange: (e) => setMessage(e.target.value),
                  placeholder: "1.0.0",
                  className: "w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-500"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "颜色" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: colors.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  onClick: () => setColor(c.name),
                  className: `w-8 h-8 rounded-lg border-2 transition-all ${color === c.name ? "border-gray-800 scale-110" : "border-transparent"}`,
                  style: { backgroundColor: c.hex },
                  title: c.name
                },
                c.name
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "样式" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: styles.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  onClick: () => setStyle(s),
                  className: `px-3 py-1.5 rounded-lg text-sm transition-colors ${style === s ? "bg-slate-800 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`,
                  children: s
                },
                s
              )) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-gray-800 mb-4", children: "Logo 设置" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "Logo" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "select",
                {
                  value: logo,
                  onChange: (e) => setLogo(e.target.value),
                  className: "w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-500",
                  children: logos.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: l, children: l || "无" }, l))
                }
              )
            ] }),
            logo && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "Logo 颜色" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "text",
                  value: logoColor,
                  onChange: (e) => setLogoColor(e.target.value),
                  placeholder: "white",
                  className: "w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-500"
                }
              )
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-gray-800 mb-4", children: "预览" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center p-8 bg-gray-50 rounded-lg min-h-[100px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LazyImage, { src: generateUrl(), alt: "badge preview" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              onClick: downloadSvg,
              className: "w-full mt-4 py-2.5 bg-slate-800 text-white rounded-lg hover:bg-slate-900 transition-colors flex items-center justify-center gap-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4" }),
                "下载 SVG"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-gray-800 mb-4", children: "代码" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CodeBlock, { label: "URL", code: generateUrl(), onCopy: copyToClipboard$1 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CodeBlock, { label: "Markdown", code: generateMarkdown(), onCopy: copyToClipboard$1 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CodeBlock, { label: "HTML", code: generateHtml(), onCopy: copyToClipboard$1 })
          ] }),
          copied && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-green-600 text-sm mt-2", children: "已复制到剪贴板" })
        ] })
      ] })
    ] })
  ] });
}
function CodeBlock({ label, code, onCopy }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-gray-700", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => onCopy(code), className: "text-gray-400 hover:text-gray-600", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-4 h-4" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "p-3 bg-gray-50 rounded-lg text-sm font-mono text-gray-700 overflow-x-auto whitespace-pre-wrap break-all", children: code })
  ] });
}

export { ShieldBadge as default };
