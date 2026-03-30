import { r as reactExports, j as jsxRuntimeExports, M as Mail, S as Shield } from './index-DPnHtOoh.js';
import { C as Copy, c as copyToClipboard } from './clipboard-CJtpDwPA.js';

function EmailEncrypt() {
  const [email, setEmail] = reactExports.useState("");
  const [copied, setCopied] = reactExports.useState(null);
  const encodeToUnicode = (str) => {
    return Array.from(str).map((char) => `&#${char.charCodeAt(0)};`).join("");
  };
  const encodeToHex = (str) => {
    return Array.from(str).map((char) => `&#x${char.charCodeAt(0).toString(16)};`).join("");
  };
  const encodeToJs = (str) => {
    const encoded = Array.from(str).map((char) => `\\x${char.charCodeAt(0).toString(16).padStart(2, "0")}`).join("");
    return `<script>document.write("${encoded}")<\/script>`;
  };
  const encodeToMailto = (str) => {
    const encoded = encodeToUnicode(str);
    return `<a href="mailto:${encoded}">${encoded}</a>`;
  };
  const encodeToCss = (str) => {
    const id = "email-" + Math.random().toString(36).substr(2, 9);
    const reversed = str.split("").reverse().join("");
    return `<style>#${id}::after{content:"${reversed}";direction:rtl;unicode-bidi:bidi-override}</style><span id="${id}"></span>`;
  };
  const copyToClipboard$1 = async (text, type) => {
    const success = await copyToClipboard(text);
    if (success) {
      setCopied(type);
      setTimeout(() => setCopied(null), 2e3);
    }
  };
  const results = email ? [
    { name: "Unicode 十进制编码", code: encodeToUnicode(email), desc: "将字符转换为十进制Unicode编码" },
    { name: "Unicode 十六进制编码", code: encodeToHex(email), desc: "将字符转换为十六进制Unicode编码" },
    { name: "JavaScript 编码", code: encodeToJs(email), desc: "使用JavaScript动态输出邮箱" },
    { name: "Mailto 链接", code: encodeToMailto(email), desc: "生成加密的mailto链接" },
    { name: "CSS 反向显示", code: encodeToCss(email), desc: "使用CSS反向显示文本" }
  ] : [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-rose-400 to-rose-600 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-8 h-8 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "在线Email邮箱地址加密" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "将邮箱地址加密防止被爬虫采集" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "输入邮箱地址" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "email",
            value: email,
            onChange: (e) => setEmail(e.target.value),
            placeholder: "example@domain.com",
            className: "w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
          }
        )
      ] }) })
    ] }),
    results.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: results.map((result) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-gray-800", children: result.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-500", children: result.desc })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: () => copyToClipboard$1(result.code, result.name),
            className: "px-4 py-2 bg-rose-100 text-rose-700 rounded-lg hover:bg-rose-200 transition-colors flex items-center gap-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-4 h-4" }),
              copied === result.name ? "已复制" : "复制"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "p-4 bg-gray-50 rounded-lg overflow-x-auto text-sm font-mono text-gray-700 whitespace-pre-wrap break-all", children: result.code })
    ] }, result.name)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 bg-rose-50 rounded-xl p-6 border border-rose-100", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-semibold text-rose-800 mb-2 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-5 h-5" }),
        "为什么要加密邮箱地址？"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "text-rose-700 text-sm leading-relaxed space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 防止垃圾邮件发送者通过爬虫采集您的邮箱地址" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 加密后的邮箱在浏览器中正常显示，但爬虫难以识别" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 多种加密方式可以组合使用，提高防护效果" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 建议同时使用服务器端的反垃圾邮件措施" })
      ] })
    ] })
  ] });
}

export { EmailEncrypt as default };
