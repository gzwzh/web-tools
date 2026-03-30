import { f as createLucideIcon, r as reactExports, j as jsxRuntimeExports, L as Lock, G as Globe, R as RefreshCw, c as Search, S as Shield } from './index-DtTWdyiz.js';
import { A as API_BASE_URL } from './api-D7O3vOoP.js';
import { C as Calendar } from './calendar-Vp1T5Jah.js';
import { C as CircleX } from './circle-x-C859NZH2.js';
import { T as TriangleAlert } from './triangle-alert-CKwdmnhw.js';
import { C as CircleCheckBig } from './circle-check-big-CI3wpNhz.js';

/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */


const __iconNode = [
  ["path", { d: "m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4", key: "g0fldk" }],
  ["path", { d: "m21 2-9.6 9.6", key: "1j0ho8" }],
  ["circle", { cx: "7.5", cy: "15.5", r: "5.5", key: "yqb3hr" }]
];
const Key = createLucideIcon("key", __iconNode);

function SslCheck() {
  const [domain, setDomain] = reactExports.useState("");
  const [loading, setLoading] = reactExports.useState(false);
  const [result, setResult] = reactExports.useState(null);
  const [error, setError] = reactExports.useState("");
  const handleCheck = async () => {
    if (!domain.trim()) {
      setError("请输入域名");
      return;
    }
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const response = await fetch(`${API_BASE_URL}/api/ssl/check`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain: domain.trim() })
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
  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    try {
      return new Date(dateStr).toLocaleDateString("zh-CN", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch {
      return dateStr;
    }
  };
  const getStatusIcon = () => {
    if (!result) return null;
    if (result.isExpired) return /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-12 h-12 text-red-500" });
    if (result.isExpiringSoon) return /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-12 h-12 text-yellow-500" });
    if (result.valid) return /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-12 h-12 text-green-500" });
    return /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-12 h-12 text-orange-500" });
  };
  const getStatusColor = () => {
    if (!result) return "";
    if (result.isExpired) return "bg-red-50 border-red-200";
    if (result.isExpiringSoon) return "bg-yellow-50 border-yellow-200";
    if (result.valid) return "bg-green-50 border-green-200";
    return "bg-orange-50 border-orange-200";
  };
  const getStatusText = () => {
    if (!result) return { title: "", color: "" };
    if (result.isExpired) return { title: "证书已过期", color: "text-red-700" };
    if (result.isExpiringSoon) return { title: "证书即将过期", color: "text-yellow-700" };
    if (result.valid) return { title: "证书有效", color: "text-green-700" };
    return { title: "证书存在问题", color: "text-orange-700" };
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-8 h-8 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "SSL证书检测" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "在线检测网站SSL证书信息和有效期" })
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
              value: domain,
              onChange: (e) => setDomain(e.target.value),
              onKeyDown: (e) => e.key === "Enter" && handleCheck(),
              placeholder: "输入域名，例如: example.com",
              className: "w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: handleCheck,
            disabled: loading,
            className: "px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-medium hover:from-green-600 hover:to-green-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2",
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
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `rounded-xl p-6 shadow-sm border ${getStatusColor()}`, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        getStatusIcon(),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: `text-xl font-bold ${getStatusText().color}`, children: getStatusText().title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-600", children: result.isExpired ? `已过期 ${Math.abs(result.daysRemaining)} 天` : `剩余 ${result.daysRemaining} 天` }),
          result.authorizationError && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-orange-600 text-sm mt-1", children: [
            "警告: ",
            result.authorizationError
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-500", children: "协议" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-gray-800", children: result.protocol || "TLS" })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-5 h-5 text-green-600" }),
          "有效期"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 bg-gray-50 rounded-lg", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-500 mb-1", children: "生效时间" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-gray-800", children: formatDate(result.validFrom) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 bg-gray-50 rounded-lg", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-500 mb-1", children: "过期时间" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-gray-800", children: formatDate(result.validTo) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 bg-gray-200 rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `h-full rounded-full transition-all duration-500 ${result.isExpired ? "bg-red-500" : result.isExpiringSoon ? "bg-yellow-500" : "bg-green-500"}`,
            style: {
              width: `${Math.max(0, Math.min(100, result.daysRemaining / 365 * 100))}%`
            }
          }
        ) }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-5 h-5 text-green-600" }),
          "证书信息"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-medium text-gray-500 mb-2", children: "主题 (Subject)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "通用名称 (CN)", value: result.subject.commonName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "组织 (O)", value: result.subject.organization }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "部门 (OU)", value: result.subject.organizationUnit }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "国家 (C)", value: result.subject.country })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-medium text-gray-500 mb-2", children: "颁发者 (Issuer)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "通用名称 (CN)", value: result.issuer.commonName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "组织 (O)", value: result.issuer.organization })
            ] })
          ] })
        ] })
      ] }),
      result.subjectAltNames.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-semibold text-gray-800 mb-4", children: [
          "备用名称 (SAN) - ",
          result.subjectAltNames.length,
          " 个域名"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: result.subjectAltNames.map((name, index) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-3 py-1.5 bg-green-50 text-green-700 rounded-lg text-sm font-mono", children: name }, index)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Key, { className: "w-5 h-5 text-green-600" }),
          "技术详情"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "序列号", value: result.serialNumber, mono: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "指纹 (SHA-1)", value: result.fingerprint, mono: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "指纹 (SHA-256)", value: result.fingerprint256, mono: true }),
          result.cipher?.name && /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "加密套件", value: result.cipher.name })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 bg-green-50 rounded-xl p-6 border border-green-100", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-green-800 mb-2", children: "SSL证书说明" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "text-green-700 text-sm leading-relaxed space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• SSL证书用于加密网站与用户之间的数据传输" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 证书过期会导致浏览器显示安全警告" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 建议在证书过期前30天进行续期" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• SAN (Subject Alternative Name) 允许一个证书保护多个域名" })
      ] })
    ] })
  ] });
}
function InfoRow({ label, value, mono }) {
  if (!value) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center py-2 border-b border-gray-100 last:border-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-40 text-gray-500 text-sm shrink-0", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-gray-800 break-all ${mono ? "font-mono text-xs" : ""}`, children: value })
  ] });
}

export { SslCheck as default };
