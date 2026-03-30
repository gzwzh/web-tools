import { r as reactExports, u as useResponsive, j as jsxRuntimeExports, a as ResponsiveContainer, G as Globe, b as ResponsiveText, c as Search, d as ResponsiveGrid, e as Server, S as Shield, U as User } from './index-CD_DvO-f.js';
import { L as LoadingButton, A as Alert, a as LoadingCard } from './ErrorHandling-DX_xorX8.js';
import { u as useAsync, E as ExportFormatSelector, T as ToolExporter } from './export-RA0plilI.js';
import { F as FormValidator, s as sanitizers, c as commonRules } from './validation-WMojwNBP.js';
import { u as useToolHistory, F as FavoriteButton } from './FavoriteButton-CZO8vsOy.js';
import { C as Copy, c as copyToClipboard } from './clipboard-FXKIGRDG.js';
import { A as API_BASE_URL } from './api-D7O3vOoP.js';
import { C as Calendar } from './calendar-D5vGLjLY.js';
import { C as ChevronUp, a as ChevronDown } from './chevron-up-D4HuBXd-.js';
import './circle-check-big--Be-ak1_.js';
import './triangle-alert-Dc9vJjeC.js';
import './circle-alert-gYlV1aHi.js';

function WhoisLookup() {
  const [domain, setDomain] = reactExports.useState("");
  const [showRaw, setShowRaw] = reactExports.useState(false);
  const [copied, setCopied] = reactExports.useState(false);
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
    async (domain2) => {
      const response = await fetch(`${API_BASE_URL}/api/whois/lookup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain: domain2.trim() })
      });
      const data = await response.json();
      if (data.success) {
        recordToolUsage(
          "whois-lookup",
          "域名WHOIS信息查询",
          "网络工具",
          { domain: domain2 },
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
    await handleLookup(sanitizedDomain);
  };
  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString("zh-CN", {
        year: "numeric",
        month: "long",
        day: "numeric"
      });
    } catch {
      return dateStr;
    }
  };
  const formatArray = (value) => {
    if (Array.isArray(value)) return value;
    if (typeof value === "string") return value.split(/[\s,]+/).filter(Boolean);
    return [];
  };
  const handleCopyToClipboard = async () => {
    if (result) {
      const success = await copyToClipboard(JSON.stringify(result.raw, null, 2));
      if (success) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2e3);
      }
    }
  };
  const getDaysUntilExpiry = (expirationDate) => {
    if (!expirationDate) return null;
    try {
      const expiry = new Date(expirationDate);
      const now = /* @__PURE__ */ new Date();
      const days = Math.ceil((expiry.getTime() - now.getTime()) / (1e3 * 60 * 60 * 24));
      return days;
    } catch {
      return null;
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(ResponsiveContainer, { className: "py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center ${isMobile ? "w-12 h-12" : "w-14 h-14"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: `text-white ${isMobile ? "w-6 h-6" : "w-8 h-8"}` }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ResponsiveText,
            {
              size: { mobile: "xl", tablet: "2xl", desktop: "2xl", large: "3xl" },
              weight: "bold",
              color: "text-gray-900",
              className: "mb-1",
              children: "域名WHOIS查询"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ResponsiveText,
            {
              size: { mobile: "sm", tablet: "base", desktop: "base", large: "base" },
              color: "text-gray-500",
              children: "在线查询域名的WHOIS信息、注册信息"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        FavoriteButton,
        {
          toolId: "whois-lookup",
          size: isMobile ? "sm" : "md",
          variant: "outline",
          showLabel: false
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6", role: "form", "aria-label": "WHOIS查询表单", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex gap-3 ${isMobile ? "flex-col" : "flex-row"}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: `absolute top-1/2 -translate-y-1/2 text-gray-400 ${isMobile ? "left-3 w-4 h-4" : "left-4 w-5 h-5"}` }),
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
              className: `w-full border rounded-lg focus:outline-none focus:ring-2 transition-colors ${isMobile ? "pl-10 pr-3 py-2 text-sm" : "pl-12 pr-4 py-3"} ${validationErrors.domain && validationErrors.domain.length > 0 ? "border-red-300 focus:ring-red-500 bg-red-50" : touchedFields.domain && !validationErrors.domain?.length ? "border-green-300 focus:ring-green-500 bg-green-50" : "border-gray-200 focus:ring-purple-500"}`
            }
          ),
          validationErrors.domain && validationErrors.domain.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              id: "domain-error",
              className: `absolute left-0 text-red-600 ${isMobile ? "-bottom-5 text-xs" : "-bottom-6 text-xs"}`,
              role: "alert",
              "aria-live": "polite",
              children: validationErrors.domain[0]
            }
          ),
          touchedFields.domain && !validationErrors.domain?.length && domain && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `absolute left-0 text-green-600 ${isMobile ? "-bottom-5 text-xs" : "-bottom-6 text-xs"}`,
              role: "status",
              "aria-live": "polite",
              children: "✓ 域名格式正确"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          LoadingButton,
          {
            loading,
            onClick: handleSubmit,
            disabled: !domain || validationErrors.domain?.length > 0,
            className: `bg-gradient-to-r from-purple-500 to-purple-600 text-white font-medium hover:from-purple-600 hover:to-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${isMobile ? "px-4 py-2 text-sm rounded-lg" : "px-6 py-3 rounded-lg"}`,
            "aria-label": "查询WHOIS信息",
            "aria-busy": loading,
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
    ] }),
    loading && /* @__PURE__ */ jsxRuntimeExports.jsx(
      LoadingCard,
      {
        title: "正在查询WHOIS信息",
        description: "请稍候，我们正在为您查询域名的注册信息...",
        role: "status",
        "aria-live": "polite"
      }
    ),
    result && !loading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 md:space-y-4", role: "region", "aria-label": "WHOIS查询结果", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-4 md:p-6 shadow-sm border border-gray-100", role: "region", "aria-label": "域名信息", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex ${isMobile ? "flex-col space-y-3" : "items-center justify-between"} mb-4`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveText, { size: { mobile: "lg", tablet: "lg", desktop: "lg", large: "xl" }, weight: "semibold", color: "text-gray-800", children: "域名信息" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex ${isMobile ? "flex-col space-y-2" : "items-center gap-3"}`, children: [
            result.expirationDate && (() => {
              const days = getDaysUntilExpiry(result.expirationDate);
              if (days === null) return null;
              const isExpiringSoon = days <= 30;
              const isExpired = days < 0;
              return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `px-2 py-1 md:px-3 md:py-1 rounded-full text-xs md:text-sm font-medium ${isExpired ? "bg-red-100 text-red-700" : isExpiringSoon ? "bg-yellow-100 text-yellow-700" : "bg-green-100 text-green-700"}`, children: isExpired ? `已过期 ${Math.abs(days)} 天` : isExpiringSoon ? `${days} 天后过期` : `剩余 ${days} 天` });
            })(),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ExportFormatSelector,
              {
                onExport: async (_format, options) => {
                  ToolExporter.exportWhoisResults(result, domain, options);
                },
                buttonText: "导出结果",
                className: isMobile ? "w-full" : "",
                "aria-label": "选择导出格式"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(ResponsiveGrid, { cols: { mobile: 1, tablet: 2, desktop: 2, large: 2 }, gap: { mobile: 4, tablet: 4, desktop: 6, large: 6 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoItem, { icon: Globe, label: "域名", value: result.domainName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoItem, { icon: Server, label: "注册商", value: result.registrar }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoItem, { icon: Calendar, label: "注册日期", value: formatDate(result.creationDate) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoItem, { icon: Calendar, label: "到期日期", value: formatDate(result.expirationDate) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoItem, { icon: Calendar, label: "更新日期", value: formatDate(result.updatedDate) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoItem, { icon: Shield, label: "DNSSEC", value: result.dnssec || "未启用" })
        ] })
      ] }),
      result.nameServers && formatArray(result.nameServers).length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-4 md:p-6 shadow-sm border border-gray-100", role: "region", "aria-label": "DNS服务器", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(ResponsiveText, { size: { mobile: "lg", tablet: "lg", desktop: "lg", large: "xl" }, weight: "semibold", color: "text-gray-800", className: "mb-4 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Server, { className: `text-purple-600 ${isMobile ? "w-4 h-4" : "w-5 h-5"}` }),
          "DNS服务器"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", role: "list", "aria-label": "DNS服务器列表", children: formatArray(result.nameServers).map((ns, index) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `px-2 py-1 md:px-3 md:py-1.5 bg-purple-50 text-purple-700 rounded-lg text-xs md:text-sm font-mono`, role: "listitem", children: ns }, index)) })
      ] }),
      result.status && formatArray(result.status).length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-4 md:p-6 shadow-sm border border-gray-100", role: "region", "aria-label": "域名状态", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(ResponsiveText, { size: { mobile: "lg", tablet: "lg", desktop: "lg", large: "xl" }, weight: "semibold", color: "text-gray-800", className: "mb-4 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: `text-purple-600 ${isMobile ? "w-4 h-4" : "w-5 h-5"}` }),
          "域名状态"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", role: "list", "aria-label": "域名状态列表", children: formatArray(result.status).map((status, index) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `px-2 py-1 md:px-3 md:py-1.5 bg-gray-100 text-gray-700 rounded-lg text-xs md:text-sm`, role: "listitem", children: status }, index)) })
      ] }),
      (result.registrant.name || result.registrant.organization) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-4 md:p-6 shadow-sm border border-gray-100", role: "region", "aria-label": "注册人信息", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(ResponsiveText, { size: { mobile: "lg", tablet: "lg", desktop: "lg", large: "xl" }, weight: "semibold", color: "text-gray-800", className: "mb-4 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: `text-purple-600 ${isMobile ? "w-4 h-4" : "w-5 h-5"}` }),
          "注册人信息"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(ResponsiveGrid, { cols: { mobile: 1, tablet: 2, desktop: 2, large: 2 }, gap: { mobile: 4, tablet: 4, desktop: 6, large: 6 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoItem, { label: "姓名", value: result.registrant.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoItem, { label: "组织", value: result.registrant.organization }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoItem, { label: "国家", value: result.registrant.country }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoItem, { label: "邮箱", value: result.registrant.email })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden", role: "region", "aria-label": "原始数据", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: () => setShowRaw(!showRaw),
            className: `w-full flex items-center justify-between hover:bg-gray-50 transition-colors ${isMobile ? "px-4 py-3" : "px-6 py-4"}`,
            "aria-expanded": showRaw,
            "aria-controls": "raw-data-content",
            "aria-label": "展开/收起原始数据",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveText, { size: { mobile: "base", tablet: "base", desktop: "base", large: "lg" }, weight: "semibold", color: "text-gray-800", children: "原始数据" }),
              showRaw ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: `${isMobile ? "w-4 h-4" : "w-5 h-5"}` }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: `${isMobile ? "w-4 h-4" : "w-5 h-5"}` })
            ]
          }
        ),
        showRaw && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { id: "raw-data-content", className: `${isMobile ? "px-4 pb-4" : "px-6 pb-6"}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              onClick: handleCopyToClipboard,
              className: `text-xs md:text-sm bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center gap-1 transition-colors ${isMobile ? "px-2 py-1" : "px-3 py-1.5"}`,
              "aria-label": "复制原始数据",
              "aria-live": "polite",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: `${isMobile ? "w-3 h-3" : "w-4 h-4"}` }),
                copied ? "已复制" : "复制"
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: `bg-gray-50 rounded-lg overflow-x-auto font-mono text-gray-700 ${isMobile ? "p-3 text-xs" : "p-4 text-sm"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: JSON.stringify(result.raw, null, 2) }) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 md:mt-8 bg-purple-50 rounded-xl p-4 md:p-6 border border-purple-100", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveText, { size: { mobile: "base", tablet: "base", desktop: "base", large: "lg" }, weight: "semibold", color: "text-purple-800", className: "mb-2", children: "什么是 WHOIS？" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveText, { size: { mobile: "xs", tablet: "sm", desktop: "sm", large: "base" }, color: "text-purple-700", className: "leading-relaxed", children: "WHOIS 是用于查询域名注册信息的协议。通过 WHOIS 查询，您可以了解域名的注册商、注册日期、到期日期、 DNS服务器、注册人信息等。这对于域名交易、品牌保护、网络安全调查等场景非常有用。" })
    ] })
  ] });
}
function InfoItem({ icon: Icon, label, value }) {
  const { isMobile } = useResponsive();
  if (!value || value === "-") return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
    Icon && /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `text-gray-400 mt-0.5 ${isMobile ? "w-4 h-4" : "w-5 h-5"}` }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveText, { size: { mobile: "xs", tablet: "sm", desktop: "sm", large: "base" }, color: "text-gray-500", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveText, { size: { mobile: "sm", tablet: "base", desktop: "base", large: "lg" }, weight: "medium", color: "text-gray-800", children: value })
    ] })
  ] });
}

export { WhoisLookup as default };
