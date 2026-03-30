import { r as reactExports, j as jsxRuntimeExports, i as Code, G as Globe, R as RefreshCw, c as Search, F as FileText } from './index-Zfx9zPz5.js';
import { C as Copy, c as copyToClipboard } from './clipboard-hTKDk98J.js';
import { A as API_BASE_URL } from './api-D7O3vOoP.js';
import { D as Download } from './download-kMSd1Hgb.js';

function ViewSource() {
  const [url, setUrl] = reactExports.useState("");
  const [loading, setLoading] = reactExports.useState(false);
  const [result, setResult] = reactExports.useState(null);
  const [error, setError] = reactExports.useState("");
  const [copied, setCopied] = reactExports.useState(false);
  const handleFetch = async () => {
    if (!url.trim()) {
      setError("请输入URL");
      return;
    }
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const response = await fetch(`${API_BASE_URL}/api/source/fetch`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() })
      });
      const data = await response.json();
      if (data.success) {
        setResult(data.data);
      } else {
        setError(data.message || "获取失败");
      }
    } catch (err) {
      setError("服务器连接失败，请稍后重试");
    } finally {
      setLoading(false);
    }
  };
  const copyToClipboard$1 = async () => {
    if (result) {
      const success = await copyToClipboard(result.html);
      if (success) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2e3);
      }
    }
  };
  const downloadSource = () => {
    if (result) {
      const blob = new Blob([result.html], { type: "text/html" });
      const downloadUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = downloadUrl;
      a.download = "source.html";
      a.click();
      URL.revokeObjectURL(downloadUrl);
    }
  };
  const formatBytes = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
    return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-gray-500 to-gray-700 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Code, { className: "w-8 h-8 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "查看网页源码" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "在线查看任意网页的HTML源代码" })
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
              onKeyDown: (e) => e.key === "Enter" && handleFetch(),
              placeholder: "输入URL，例如: https://example.com",
              className: "w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: handleFetch,
            disabled: loading,
            className: "px-6 py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white rounded-lg font-medium hover:from-gray-700 hover:to-gray-800 transition-colors disabled:opacity-50 flex items-center justify-center gap-2",
            children: [
              loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-5 h-5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-5 h-5" }),
              "获取源码"
            ]
          }
        )
      ] }),
      error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-red-500 text-sm", children: error })
    ] }),
    result && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-5 h-5 text-gray-400" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-gray-600", children: [
              result.lineCount,
              " 行"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gray-600", children: formatBytes(result.contentLength) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `px-2 py-1 rounded text-sm ${result.statusCode === 200 ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`, children: result.statusCode })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              onClick: copyToClipboard$1,
              className: "px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center gap-2 transition-colors",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-4 h-4" }),
                copied ? "已复制" : "复制"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              onClick: downloadSource,
              className: "px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center gap-2 transition-colors",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4" }),
                "下载"
              ]
            }
          )
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-gray-800 text-gray-300 p-4 overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "text-sm font-mono leading-relaxed", children: /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: result.html.split("\n").map((line, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex hover:bg-gray-700/50", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-12 text-gray-500 text-right pr-4 select-none shrink-0", children: index + 1 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 whitespace-pre-wrap break-all", children: highlightHtml(line) })
      ] }, index)) }) }) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 bg-gray-100 rounded-xl p-6 border border-gray-200", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-gray-800 mb-2", children: "使用说明" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "text-gray-600 text-sm leading-relaxed space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 输入完整的网页URL，点击获取源码" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 支持查看任意公开网页的HTML源代码" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 可以复制或下载源代码进行分析" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 部分网站可能因为安全策略无法获取" })
      ] })
    ] })
  ] });
}
function highlightHtml(line) {
  const parts = [];
  let key = 0;
  const tagRegex = /<\/?[\w-]+[^>]*>/g;
  let match;
  let lastIndex = 0;
  while ((match = tagRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(/* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: line.slice(lastIndex, match.index) }, key++));
    }
    parts.push(
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-cyan-400", children: match[0] }, key++)
    );
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < line.length) {
    parts.push(/* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: line.slice(lastIndex) }, key++));
  }
  return parts.length > 0 ? parts : line;
}

export { ViewSource as default };
