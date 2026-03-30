import { r as reactExports, j as jsxRuntimeExports, g as FileCode, G as Globe, R as RefreshCw, c as Search, Z as Zap } from './index-BPGXzalj.js';
import { A as API_BASE_URL } from './api-D7O3vOoP.js';
import { C as CircleCheckBig } from './circle-check-big-sxautf2q.js';
import { C as CircleX } from './circle-x-lSlNyGw8.js';

function GzipCheck() {
  const [url, setUrl] = reactExports.useState("");
  const [loading, setLoading] = reactExports.useState(false);
  const [result, setResult] = reactExports.useState(null);
  const [error, setError] = reactExports.useState("");
  const handleCheck = async () => {
    if (!url.trim()) {
      setError("请输入URL");
      return;
    }
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const response = await fetch(`${API_BASE_URL}/api/gzip/check`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() })
      });
      const data = await response.json();
      if (data.success) {
        setResult(data.data);
      } else {
        setError(data.message || "检测失败");
      }
    } catch (err) {
      setError("服务器连接失败，请稍后重试");
    } finally {
      setLoading(false);
    }
  };
  const formatBytes = (bytes) => {
    if (!bytes || bytes === 0) return "-";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
    return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-pink-400 to-pink-600 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileCode, { className: "w-8 h-8 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "网页Gzip压缩检测" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "检测网页是否启用Gzip/Deflate/Brotli压缩" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              value: url,
              onChange: (e) => setUrl(e.target.value),
              onKeyDown: (e) => e.key === "Enter" && handleCheck(),
              placeholder: "输入URL，例如: https://example.com",
              className: "w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: handleCheck,
            disabled: loading,
            className: "px-6 py-3 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-lg font-medium hover:from-pink-600 hover:to-pink-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2",
            children: [
              loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-5 h-5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-5 h-5" }),
              "检测"
            ]
          }
        )
      ] }),
      error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-red-500 text-sm", children: error })
    ] }),
    result && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `rounded-xl p-6 shadow-sm border ${result.isCompressed ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        result.isCompressed ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-12 h-12 text-green-500" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-12 h-12 text-red-500" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: `text-xl font-bold ${result.isCompressed ? "text-green-700" : "text-red-700"}`, children: result.isCompressed ? "已启用压缩" : "未启用压缩" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `${result.isCompressed ? "text-green-600" : "text-red-600"}`, children: result.isCompressed ? `压缩类型: ${result.compressionType.toUpperCase()}` : "建议启用Gzip压缩以提升网站性能" })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold text-gray-800 mb-4", children: "压缩支持情况" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            CompressionCard,
            {
              name: "Gzip",
              enabled: result.isGzipEnabled,
              description: "最常用的压缩方式"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            CompressionCard,
            {
              name: "Deflate",
              enabled: result.isDeflateEnabled,
              description: "较老的压缩方式"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            CompressionCard,
            {
              name: "Brotli",
              enabled: result.isBrEnabled,
              description: "更高效的新压缩方式"
            }
          )
        ] })
      ] }),
      (result.originalSize > 0 || result.compressedSize > 0) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-5 h-5 text-pink-500" }),
          "压缩效果"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center p-4 bg-gray-50 rounded-lg", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-500 mb-1", children: "原始大小" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-gray-800", children: formatBytes(result.originalSize) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center p-4 bg-gray-50 rounded-lg", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-500 mb-1", children: "压缩后大小" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-gray-800", children: formatBytes(result.compressedSize) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center p-4 bg-pink-50 rounded-lg", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-pink-600 mb-1", children: "压缩率" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-pink-600", children: result.compressionRatio !== null ? `${result.compressionRatio}%` : "-" })
          ] })
        ] }),
        result.compressionRatio !== null && result.compressionRatio > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-gray-200 rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-full bg-gradient-to-r from-pink-400 to-pink-600 rounded-full transition-all duration-500",
              style: { width: `${result.compressionRatio}%` }
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-gray-500 mt-2 text-center", children: [
            "节省了 ",
            formatBytes(result.originalSize - result.compressedSize),
            " 的传输数据"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold text-gray-800 mb-4", children: "详细信息" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "URL", value: result.url }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "Content-Type", value: result.contentType || "-" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "Content-Encoding", value: result.compressionType || "none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "Transfer-Encoding", value: result.transferEncoding || "-" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 bg-pink-50 rounded-xl p-6 border border-pink-100", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-pink-800 mb-2", children: "为什么要启用Gzip压缩？" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "text-pink-700 text-sm leading-relaxed space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 减少网页传输大小，通常可压缩 60-80%" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 加快页面加载速度，提升用户体验" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 节省服务器带宽，降低成本" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 有利于 SEO，搜索引擎更青睐快速加载的网站" })
      ] })
    ] })
  ] });
}
function CompressionCard({ name, enabled, description }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `p-4 rounded-lg border-2 text-center ${enabled ? "border-green-300 bg-green-50" : "border-gray-200 bg-gray-50"}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mb-2", children: enabled ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-8 h-8 text-green-500" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-8 h-8 text-gray-400" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `font-semibold ${enabled ? "text-green-700" : "text-gray-500"}`, children: name }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-gray-500 mt-1", children: description })
  ] });
}
function InfoRow({ label, value }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex border-b border-gray-100 pb-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-40 text-gray-500 text-sm", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-gray-800 font-mono text-sm break-all", children: value })
  ] });
}

export { GzipCheck as default };
