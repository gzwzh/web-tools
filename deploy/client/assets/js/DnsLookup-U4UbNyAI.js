import { r as reactExports, u as useResponsive, j as jsxRuntimeExports, a as ResponsiveContainer, e as Server, b as ResponsiveText, G as Globe, M as Mail, F as FileText, c as Search } from './index-D4tqrQhn.js';
import { L as LoadingButton, A as Alert, a as LoadingCard, E as EmptyState } from './ErrorHandling-qVdEXxmi.js';
import { u as useAsync, E as ExportFormatSelector, T as ToolExporter } from './export-BLe2tzTj.js';
import { F as FormValidator, s as sanitizers, c as commonRules } from './validation-WMojwNBP.js';
import { u as useToolHistory, F as FavoriteButton } from './FavoriteButton-oMX70MMu.js';
import { A as API_BASE_URL } from './api-D7O3vOoP.js';
import { D as Database } from './database-CKooq3N6.js';
import { L as Link } from './link-CrU5Mn12.js';
import './circle-check-big-D6aBeMCB.js';
import './triangle-alert-BKrWF-6t.js';
import './circle-alert-CFdaw9Hx.js';

const DNS_TYPES = [
  { value: "ALL", label: "全部", icon: Database },
  { value: "A", label: "A记录", icon: Globe, desc: "IPv4地址" },
  { value: "AAAA", label: "AAAA记录", icon: Globe, desc: "IPv6地址" },
  { value: "MX", label: "MX记录", icon: Mail, desc: "邮件服务器" },
  { value: "TXT", label: "TXT记录", icon: FileText, desc: "文本记录" },
  { value: "CNAME", label: "CNAME记录", icon: Link, desc: "别名记录" },
  { value: "NS", label: "NS记录", icon: Server, desc: "域名服务器" },
  { value: "SOA", label: "SOA记录", icon: Database, desc: "授权记录" }
];
const TYPE_COLORS = {
  A: "bg-blue-100 text-blue-700",
  AAAA: "bg-indigo-100 text-indigo-700",
  MX: "bg-green-100 text-green-700",
  TXT: "bg-yellow-100 text-yellow-700",
  CNAME: "bg-purple-100 text-purple-700",
  NS: "bg-cyan-100 text-cyan-700",
  SOA: "bg-gray-100 text-gray-700"
};
function DnsLookup() {
  const [domain, setDomain] = reactExports.useState("");
  const [dnsType, setDnsType] = reactExports.useState("ALL");
  const [validationErrors, setValidationErrors] = reactExports.useState({});
  const [touchedFields, setTouchedFields] = reactExports.useState({});
  const { isMobile } = useResponsive();
  const { recordToolUsage } = useToolHistory();
  const domainInputRef = reactExports.useRef(null);
  const validationRules = {
    domain: {
      required: true,
      minLength: 3,
      maxLength: 253,
      pattern: commonRules.domain.pattern,
      message: "请输入有效的域名格式 (如: example.com)"
    }
  };
  const validator = new FormValidator(validationRules);
  const { data: result, loading, error, execute: handleLookup, setError } = useAsync(
    async (domain2, dnsType2) => {
      const response = await fetch(`${API_BASE_URL}/api/dns/lookup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain: domain2.trim(), type: dnsType2 })
      });
      const data = await response.json();
      if (data.success) {
        recordToolUsage(
          "dns-lookup",
          "域名解析记录查询",
          "网络工具",
          { domain: domain2, dnsType: dnsType2 },
          data.data
        );
        return data.data;
      } else {
        throw new Error(data.message || "查询失败");
      }
    }
  );
  const validateField = (fieldName, value) => {
    const validationResult = validator.validate({ [fieldName]: value });
    setValidationErrors((prev) => ({ ...prev, [fieldName]: validationResult.errors[fieldName] || [] }));
    return validationResult.errors[fieldName] || [];
  };
  const handleFieldBlur = (fieldName) => {
    setTouchedFields((prev) => ({ ...prev, [fieldName]: true }));
    validateField(fieldName, domain);
  };
  const handleDomainChange = (value) => {
    setDomain(value);
    if (touchedFields.domain) {
      validateField("domain", value);
    }
  };
  const handleSubmit = async () => {
    setTouchedFields({ domain: true });
    const validationResult = validator.validate({ domain });
    setValidationErrors(validationResult.errors);
    if (!validationResult.isValid) {
      return;
    }
    const sanitizedDomain = sanitizers.removeSpaces(domain);
    await handleLookup(sanitizedDomain, dnsType);
  };
  const groupedRecords = result?.records.reduce((acc, record) => {
    if (!acc[record.type]) acc[record.type] = [];
    acc[record.type].push(record);
    return acc;
  }, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(ResponsiveContainer, { className: "py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center ${isMobile ? "w-12 h-12" : "w-14 h-14"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Server, { className: `text-white ${isMobile ? "w-6 h-6" : "w-8 h-8"}` }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ResponsiveText,
            {
              size: { mobile: "xl", tablet: "2xl", desktop: "2xl", large: "3xl" },
              weight: "bold",
              color: "text-gray-900",
              children: "域名解析记录查询"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ResponsiveText,
            {
              size: { mobile: "sm", tablet: "base", desktop: "base", large: "lg" },
              color: "text-gray-500",
              children: "在线查询域名的DNS解析记录（A、MX、CNAME等）"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        FavoriteButton,
        {
          toolId: "dns-lookup",
          size: isMobile ? "sm" : "md",
          variant: "outline",
          showLabel: false
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-100 mb-6",
        role: "form",
        "aria-label": "DNS查询表单",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex flex-col gap-3 ${isMobile ? "space-y-3" : "md:flex-row"}`, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: `absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-400 ${isMobile ? "w-4 h-4" : "w-5 h-5"}` }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  ref: domainInputRef,
                  type: "text",
                  value: domain,
                  onChange: (e) => handleDomainChange(e.target.value),
                  onBlur: () => handleFieldBlur("domain"),
                  onKeyDown: (e) => e.key === "Enter" && handleSubmit(),
                  placeholder: "输入域名，例如: example.com",
                  "aria-label": "域名输入",
                  "aria-required": "true",
                  "aria-invalid": validationErrors.domain && validationErrors.domain.length > 0,
                  "aria-describedby": validationErrors.domain && validationErrors.domain.length > 0 ? "domain-error" : void 0,
                  className: `w-full border rounded-lg focus:outline-none focus:ring-2 transition-colors ${isMobile ? "pl-10 pr-3 py-2 text-sm" : "pl-12 pr-4 py-3"} ${validationErrors.domain && validationErrors.domain.length > 0 ? "border-red-300 focus:ring-red-500 bg-red-50" : touchedFields.domain && !validationErrors.domain?.length ? "border-green-300 focus:ring-green-500 bg-green-50" : "border-gray-200 focus:ring-blue-500"}`
                }
              ),
              validationErrors.domain && validationErrors.domain.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  id: "domain-error",
                  className: `absolute left-0 text-red-600 ${isMobile ? "text-xs -bottom-5" : "text-xs -bottom-6"}`,
                  role: "alert",
                  "aria-live": "polite",
                  children: validationErrors.domain[0]
                }
              ),
              touchedFields.domain && !validationErrors.domain?.length && domain && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `absolute left-0 text-green-600 ${isMobile ? "text-xs -bottom-5" : "text-xs -bottom-6"}`, children: "✓ 域名格式正确" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "select",
              {
                value: dnsType,
                onChange: (e) => setDnsType(e.target.value),
                "aria-label": "DNS记录类型选择",
                className: `border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white ${isMobile ? "px-3 py-2 text-sm" : "px-4 py-3"}`,
                children: DNS_TYPES.map((type) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: type.value, children: type.label }, type.value))
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              LoadingButton,
              {
                loading,
                onClick: handleSubmit,
                disabled: !domain || validationErrors.domain?.length > 0,
                "aria-label": "查询DNS记录",
                className: `bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-medium hover:from-blue-600 hover:to-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${isMobile ? "px-4 py-2 text-sm" : "px-6 py-3"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: `mr-2 ${isMobile ? "w-4 h-4" : "w-5 h-5"}` }),
                  "查询"
                ]
              }
            )
          ] }),
          error && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Alert,
            {
              type: "error",
              title: "查询失败",
              message: error,
              className: "mt-3",
              onClose: () => setError(null)
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-wrap gap-2 sm:gap-3", children: DNS_TYPES.filter((t) => t.value !== "ALL").map((type) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex items-center gap-1 sm:gap-2 ${isMobile ? "text-xs" : "text-sm"}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `rounded font-medium ${isMobile ? "px-1.5 py-0.5 text-xs" : "px-2 py-0.5 text-sm"} ${TYPE_COLORS[type.value]}`, children: type.value }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-500 hidden sm:inline", children: type.desc })
    ] }, type.value)) }) }),
    loading && /* @__PURE__ */ jsxRuntimeExports.jsx(
      LoadingCard,
      {
        title: "正在查询DNS记录",
        description: "请稍候，我们正在为您查询域名的DNS记录..."
      }
    ),
    result && !loading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 sm:space-y-4", role: "region", "aria-label": "DNS查询结果", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-100", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex ${isMobile ? "flex-col space-y-3" : "items-center justify-between"}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveText, { size: { mobile: "base", tablet: "lg" }, weight: "semibold", color: "text-gray-800", children: result.domain }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(ResponsiveText, { size: { mobile: "xs", tablet: "sm" }, color: "text-gray-500", children: [
            "共找到 ",
            result.records.length,
            " 条记录"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex ${isMobile ? "flex-col space-y-2" : "items-center gap-3"}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(ResponsiveText, { size: { mobile: "xs", tablet: "sm" }, color: "text-gray-400", children: [
            "查询时间: ",
            new Date(result.queryTime).toLocaleString("zh-CN")
          ] }),
          result.records.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            ExportFormatSelector,
            {
              onExport: async (_format, options) => {
                const exportRecords = result.records.map((record) => ({
                  type: record.type,
                  name: result.domain,
                  value: Array.isArray(record.value) ? record.value.join(" ") : record.value,
                  ttl: record.ttl || 300,
                  class: "IN"
                }));
                ToolExporter.exportDNSResults(exportRecords, result.domain, options);
              },
              buttonText: "导出结果",
              className: isMobile ? "w-full" : ""
            }
          )
        ] })
      ] }) }),
      groupedRecords && Object.entries(groupedRecords).map(([type, records]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-100", role: "region", "aria-label": `${type}记录`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-semibold text-gray-800 mb-3 sm:mb-4 flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `px-2 py-1 rounded text-sm font-medium ${TYPE_COLORS[type]}`, children: type }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-500 text-sm font-normal hidden sm:inline", children: DNS_TYPES.find((t) => t.value === type)?.desc }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-gray-400 text-sm font-normal", children: [
            "(",
            records.length,
            " 条)"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: records.map((record, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: `flex ${isMobile ? "flex-col space-y-2" : "items-center justify-between"} p-3 bg-gray-50 rounded-lg`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: `font-mono text-gray-800 break-all ${isMobile ? "text-sm" : "text-sm"}`, children: Array.isArray(record.value) ? record.value.join(" ") : record.value }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex text-gray-500 ${isMobile ? "text-xs gap-4" : "items-center gap-3 text-sm ml-4 shrink-0"}`, children: [
                record.priority !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "优先级: ",
                  record.priority
                ] }),
                record.ttl !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "TTL: ",
                  record.ttl
                ] })
              ] })
            ]
          },
          index
        )) })
      ] }, type)),
      result.records.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        EmptyState,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "h-6 w-6 text-gray-400" }),
          title: "未找到DNS记录",
          description: "该域名没有查询到任何DNS记录"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 sm:mt-8 bg-blue-50 rounded-xl p-4 sm:p-6 border border-blue-100", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        ResponsiveText,
        {
          size: { mobile: "base", tablet: "lg" },
          weight: "semibold",
          color: "text-blue-800",
          className: "mb-2",
          children: "DNS记录类型说明"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: `text-blue-700 leading-relaxed space-y-1 ${isMobile ? "text-sm" : "text-sm"}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "A记录" }),
          "：将域名指向一个IPv4地址"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "AAAA记录" }),
          "：将域名指向一个IPv6地址"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "MX记录" }),
          "：指定邮件服务器地址，优先级数字越小优先级越高"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "TXT记录" }),
          "：存储文本信息，常用于SPF、DKIM等验证"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "CNAME记录" }),
          "：将域名指向另一个域名（别名）"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "NS记录" }),
          "：指定域名的DNS服务器"
        ] })
      ] })
    ] })
  ] });
}

export { DnsLookup as default };
