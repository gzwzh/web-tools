import { r as reactExports, j as jsxRuntimeExports, F as FileText } from './index-DirPq9Ya.js';
import { L as LazyImage } from './LazyImage-DL_Xf3N4.js';
import { C as Copy, c as copyToClipboard } from './clipboard-CxZJAsb4.js';
import { E as Eye } from './eye-f--hhZNA.js';

function MetaGenerator() {
  const [form, setForm] = reactExports.useState({
    title: "",
    description: "",
    keywords: "",
    author: "",
    robots: "index, follow",
    ogTitle: "",
    ogDescription: "",
    ogImage: "",
    ogUrl: "",
    twitterCard: "summary_large_image",
    viewport: "width=device-width, initial-scale=1.0",
    charset: "UTF-8",
    language: "zh-CN"
  });
  const [copied, setCopied] = reactExports.useState(false);
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const generateMeta = () => {
    const lines = [];
    lines.push(`<meta charset="${form.charset}">`);
    lines.push(`<meta name="viewport" content="${form.viewport}">`);
    if (form.title) lines.push(`<title>${form.title}</title>`);
    if (form.description) lines.push(`<meta name="description" content="${form.description}">`);
    if (form.keywords) lines.push(`<meta name="keywords" content="${form.keywords}">`);
    if (form.author) lines.push(`<meta name="author" content="${form.author}">`);
    if (form.robots) lines.push(`<meta name="robots" content="${form.robots}">`);
    if (form.language) lines.push(`<meta http-equiv="content-language" content="${form.language}">`);
    if (form.ogTitle || form.title) {
      lines.push("");
      lines.push("<!-- Open Graph / Facebook -->");
      lines.push('<meta property="og:type" content="website">');
      lines.push(`<meta property="og:title" content="${form.ogTitle || form.title}">`);
      if (form.ogDescription || form.description) {
        lines.push(`<meta property="og:description" content="${form.ogDescription || form.description}">`);
      }
      if (form.ogImage) lines.push(`<meta property="og:image" content="${form.ogImage}">`);
      if (form.ogUrl) lines.push(`<meta property="og:url" content="${form.ogUrl}">`);
    }
    if (form.twitterCard) {
      lines.push("");
      lines.push("<!-- Twitter -->");
      lines.push(`<meta name="twitter:card" content="${form.twitterCard}">`);
      lines.push(`<meta name="twitter:title" content="${form.ogTitle || form.title}">`);
      if (form.ogDescription || form.description) {
        lines.push(`<meta name="twitter:description" content="${form.ogDescription || form.description}">`);
      }
      if (form.ogImage) lines.push(`<meta name="twitter:image" content="${form.ogImage}">`);
    }
    return lines.join("\n");
  };
  const copyCode = async () => {
    const success = await copyToClipboard(generateMeta());
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2e3);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-8 h-8 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "网页Meta标签生成" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "在线生成SEO友好的Meta标签" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-gray-800 mb-4", children: "基本信息" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "页面标题", name: "title", value: form.title, onChange: handleChange, placeholder: "网站标题" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "页面描述", name: "description", value: form.description, onChange: handleChange, placeholder: "网站描述（建议150字以内）", textarea: true }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "关键词", name: "keywords", value: form.keywords, onChange: handleChange, placeholder: "关键词1, 关键词2, 关键词3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "作者", name: "author", value: form.author, onChange: handleChange, placeholder: "作者名称" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "搜索引擎索引" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { name: "robots", value: form.robots, onChange: handleChange, className: "w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "index, follow", children: "允许索引和跟踪链接" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "index, nofollow", children: "允许索引，不跟踪链接" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "noindex, follow", children: "不索引，跟踪链接" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "noindex, nofollow", children: "不索引，不跟踪链接" })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-gray-800 mb-4", children: "社交媒体 (Open Graph)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "OG 标题", name: "ogTitle", value: form.ogTitle, onChange: handleChange, placeholder: "留空则使用页面标题" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "OG 描述", name: "ogDescription", value: form.ogDescription, onChange: handleChange, placeholder: "留空则使用页面描述", textarea: true }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "OG 图片URL", name: "ogImage", value: form.ogImage, onChange: handleChange, placeholder: "https://example.com/image.jpg" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(FormField, { label: "页面URL", name: "ogUrl", value: form.ogUrl, onChange: handleChange, placeholder: "https://example.com/page" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "Twitter 卡片类型" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { name: "twitterCard", value: form.twitterCard, onChange: handleChange, className: "w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "summary", children: "摘要" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "summary_large_image", children: "大图摘要" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "player", children: "播放器" })
              ] })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold text-gray-800 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-5 h-5" }),
              "生成的代码"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: copyCode,
                className: "px-4 py-2 bg-orange-100 text-orange-700 rounded-lg hover:bg-orange-200 transition-colors flex items-center gap-2",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-4 h-4" }),
                  copied ? "已复制" : "复制"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "p-4 bg-gray-800 text-gray-100 rounded-lg overflow-x-auto text-sm font-mono whitespace-pre-wrap", children: generateMeta() })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-gray-800 mb-4", children: "搜索结果预览" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 bg-gray-50 rounded-lg", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-blue-600 text-lg hover:underline cursor-pointer", children: form.title || "页面标题" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-green-700 text-sm", children: form.ogUrl || "https://example.com" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-600 text-sm mt-1", children: form.description || "页面描述将显示在这里..." })
          ] })
        ] }),
        form.ogImage && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-gray-800 mb-4", children: "社交分享预览" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-gray-200 rounded-lg overflow-hidden", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LazyImage, { src: form.ogImage, alt: "OG Preview", className: "w-full h-48 object-cover bg-gray-100", onError: (e) => e.target.style.display = "none" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-gray-800", children: form.ogTitle || form.title || "标题" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-500 mt-1", children: form.ogDescription || form.description || "描述" })
            ] })
          ] })
        ] })
      ] })
    ] })
  ] });
}
function FormField({ label, name, value, onChange, placeholder, textarea }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: label }),
    textarea ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "textarea",
      {
        name,
        value,
        onChange,
        placeholder,
        rows: 3,
        className: "w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type: "text",
        name,
        value,
        onChange,
        placeholder,
        className: "w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
      }
    )
  ] });
}

export { MetaGenerator as default };
