import { r as reactExports, j as jsxRuntimeExports, A as Activity, G as Globe, R as RefreshCw, c as Search } from './index-CD_DvO-f.js';
import { A as API_BASE_URL } from './api-D7O3vOoP.js';
import { C as Clock } from './clock-CHNDhSVp.js';
import { C as ChevronUp, a as ChevronDown } from './chevron-up-D4HuBXd-.js';
import { E as ExternalLink } from './external-link-DDV-MWzY.js';

const HTTP_METHODS = ["GET", "HEAD", "POST", "PUT", "DELETE", "OPTIONS"];
const STATUS_COLORS = {
  "1": "bg-blue-100 text-blue-700",
  // 1xx
  "2": "bg-green-100 text-green-700",
  // 2xx
  "3": "bg-yellow-100 text-yellow-700",
  // 3xx
  "4": "bg-orange-100 text-orange-700",
  // 4xx
  "5": "bg-red-100 text-red-700"
  // 5xx
};
const STATUS_DESCRIPTIONS = {
  100: "继续",
  101: "切换协议",
  200: "成功",
  201: "已创建",
  204: "无内容",
  301: "永久重定向",
  302: "临时重定向",
  304: "未修改",
  307: "临时重定向",
  308: "永久重定向",
  400: "错误请求",
  401: "未授权",
  403: "禁止访问",
  404: "未找到",
  405: "方法不允许",
  408: "请求超时",
  429: "请求过多",
  500: "服务器内部错误",
  502: "网关错误",
  503: "服务不可用",
  504: "网关超时"
};
function HttpStatus() {
  const [url, setUrl] = reactExports.useState("");
  const [method, setMethod] = reactExports.useState("GET");
  const [followRedirects, setFollowRedirects] = reactExports.useState(false);
  const [loading, setLoading] = reactExports.useState(false);
  const [result, setResult] = reactExports.useState(null);
  const [error, setError] = reactExports.useState("");
  const [showHeaders, setShowHeaders] = reactExports.useState(false);
  const handleCheck = async () => {
    if (!url.trim()) {
      setError("请输入URL");
      return;
    }
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const response = await fetch(`${API_BASE_URL}/api/http/check`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim(), method, followRedirects })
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
  const getStatusColor = (code) => {
    const firstDigit = String(code)[0];
    return STATUS_COLORS[firstDigit] || "bg-gray-100 text-gray-700";
  };
  const formatBytes = (bytes) => {
    if (!bytes) return "-";
    const num = parseInt(bytes);
    if (isNaN(num)) return bytes;
    if (num < 1024) return `${num} B`;
    if (num < 1024 * 1024) return `${(num / 1024).toFixed(2)} KB`;
    return `${(num / 1024 / 1024).toFixed(2)} MB`;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-slate-500 to-slate-700 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-8 h-8 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "HTTP状态查询工具" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "在线检测网页的HTTP状态码和响应信息" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              value: method,
              onChange: (e) => setMethod(e.target.value),
              className: "px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-500 bg-white font-medium",
              children: HTTP_METHODS.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: m, children: m }, m))
            }
          ),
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
                className: "w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-500"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              onClick: handleCheck,
              disabled: loading,
              className: "px-6 py-3 bg-gradient-to-r from-slate-600 to-slate-700 text-white rounded-lg font-medium hover:from-slate-700 hover:to-slate-800 transition-colors disabled:opacity-50 flex items-center justify-center gap-2",
              children: [
                loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-5 h-5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-5 h-5" }),
                "检测"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 text-sm text-gray-600", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "checkbox",
              checked: followRedirects,
              onChange: (e) => setFollowRedirects(e.target.checked),
              className: "rounded border-gray-300"
            }
          ),
          "自动跟随重定向"
        ] })
      ] }),
      error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-red-500 text-sm", children: error })
    ] }),
    result && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `px-4 py-2 rounded-lg text-2xl font-bold ${getStatusColor(result.statusCode)}`, children: result.statusCode }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-gray-800", children: result.statusText || STATUS_DESCRIPTIONS[result.statusCode] || "未知状态" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-500", children: STATUS_DESCRIPTIONS[result.statusCode] && result.statusText !== STATUS_DESCRIPTIONS[result.statusCode] ? STATUS_DESCRIPTIONS[result.statusCode] : "" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-gray-500", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-5 h-5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium", children: [
            result.responseTime,
            " ms"
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold text-gray-800 mb-4", children: "响应详情" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoItem, { label: "请求URL", value: result.url }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoItem, { label: "请求方法", value: result.method }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoItem, { label: "Content-Type", value: result.contentType || "-" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoItem, { label: "Content-Length", value: formatBytes(result.contentLength) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoItem, { label: "服务器", value: result.server || "-" }),
          result.redirectUrl && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            InfoItem,
            {
              label: "重定向地址",
              value: result.redirectUrl,
              isLink: true
            }
          ) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: () => setShowHeaders(!showHeaders),
            className: "w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-gray-800", children: [
                "响应头 (",
                Object.keys(result.headers).length,
                ")"
              ] }),
              showHeaders ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-5 h-5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-5 h-5" })
            ]
          }
        ),
        showHeaders && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 pb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-gray-50 rounded-lg overflow-hidden", children: Object.entries(result.headers).map(([key, value]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex border-b border-gray-200 last:border-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1/3 px-4 py-2 bg-gray-100 font-medium text-sm text-gray-700 break-all", children: key }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2/3 px-4 py-2 text-sm text-gray-600 break-all font-mono", children: value })
        ] }, key)) }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 bg-slate-50 rounded-xl p-6 border border-slate-200", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-slate-800 mb-2", children: "HTTP状态码说明" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-blue-600 font-medium", children: "1xx" }),
          " - 信息性响应"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-600 font-medium", children: "2xx" }),
          " - 成功响应"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-yellow-600 font-medium", children: "3xx" }),
          " - 重定向"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-orange-600 font-medium", children: "4xx" }),
          " - 客户端错误"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-red-600 font-medium", children: "5xx" }),
          " - 服务器错误"
        ] })
      ] })
    ] })
  ] });
}
function InfoItem({ label, value, isLink }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-500 mb-1", children: label }),
    isLink ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "a",
      {
        href: value,
        target: "_blank",
        rel: "noopener noreferrer",
        className: "font-medium text-blue-600 hover:underline flex items-center gap-1 break-all",
        children: [
          value,
          /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-4 h-4 shrink-0" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-gray-800 break-all", children: value })
  ] });
}

export { HttpStatus as default };
