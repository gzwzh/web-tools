import { r as reactExports, j as jsxRuntimeExports, e as Server, G as Globe, M as Mail, F as FileText, R as RefreshCw, c as Search } from './index-BPGXzalj.js';
import { A as API_BASE_URL } from './api-D7O3vOoP.js';
import { D as Database } from './database-BTjPwPST.js';
import { L as Link } from './link-R5oKI159.js';
import { C as CircleAlert } from './circle-alert-fUDQqCnb.js';

function VirtualList({
  items,
  itemHeight,
  containerHeight,
  renderItem,
  className = "",
  bufferSize = 5,
  onScroll
}) {
  const [scrollTop, setScrollTop] = reactExports.useState(0);
  const containerRef = reactExports.useRef(null);
  const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - bufferSize);
  const visibleCount = Math.ceil(containerHeight / itemHeight) + bufferSize * 2;
  const endIndex = Math.min(items.length, startIndex + visibleCount);
  const offsetY = startIndex * itemHeight;
  const handleScroll = reactExports.useCallback((e) => {
    const newScrollTop = e.currentTarget.scrollTop;
    setScrollTop(newScrollTop);
    onScroll?.(newScrollTop);
  }, [onScroll]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `virtual-list-container ${className}`, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      ref: containerRef,
      className: "virtual-list-scroll-container",
      style: { height: containerHeight, overflow: "auto" },
      onScroll: handleScroll,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "virtual-list-spacer",
            style: { height: items.length * itemHeight }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "virtual-list-content",
            style: {
              transform: `translateY(${offsetY}px)`,
              position: "relative"
            },
            children: items.slice(startIndex, endIndex).map((item, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "virtual-list-item",
                style: { height: itemHeight },
                children: renderItem(item, startIndex + index)
              },
              startIndex + index
            ))
          }
        )
      ]
    }
  ) });
}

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
const renderDnsRecord = (record, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
  "div",
  {
    className: "flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100",
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "text-sm font-mono text-gray-800 break-all flex-1", children: Array.isArray(record.value) ? record.value.join(" ") : record.value }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-sm text-gray-500 ml-4 shrink-0", children: [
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
);
function DnsLookupEnhanced() {
  const [domain, setDomain] = reactExports.useState("");
  const [dnsType, setDnsType] = reactExports.useState("ALL");
  const [loading, setLoading] = reactExports.useState(false);
  const [result, setResult] = reactExports.useState(null);
  const [error, setError] = reactExports.useState("");
  const [useVirtualScroll, setUseVirtualScroll] = reactExports.useState(false);
  const [recordThreshold] = reactExports.useState(50);
  const handleLookup = async () => {
    if (!domain.trim()) {
      setError("请输入域名");
      return;
    }
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const response = await fetch(`${API_BASE_URL}/api/dns/lookup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain: domain.trim(), type: dnsType })
      });
      const data = await response.json();
      if (data.success) {
        setResult(data.data);
        setUseVirtualScroll(data.data.records.length > recordThreshold);
      } else {
        setError(data.message || "查询失败");
      }
    } catch (err) {
      setError("服务器连接失败，请稍后重试");
    } finally {
      setLoading(false);
    }
  };
  const groupedRecords = result?.records.reduce((acc, record) => {
    if (!acc[record.type]) acc[record.type] = [];
    acc[record.type].push(record);
    return acc;
  }, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Server, { className: "w-8 h-8 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "域名解析记录查询 (增强版)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "在线查询域名的DNS解析记录，支持虚拟滚动优化大量数据" })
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
              onKeyDown: (e) => e.key === "Enter" && handleLookup(),
              placeholder: "输入域名，例如: example.com",
              className: "w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "select",
          {
            value: dnsType,
            onChange: (e) => setDnsType(e.target.value),
            className: "px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white",
            children: DNS_TYPES.map((type) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: type.value, children: type.label }, type.value))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: handleLookup,
            disabled: loading,
            className: "px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-medium hover:from-blue-600 hover:to-blue-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2",
            children: [
              loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-5 h-5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-5 h-5" }),
              "查询"
            ]
          }
        )
      ] }),
      error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-red-500 text-sm", children: error })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-3", children: DNS_TYPES.filter((t) => t.value !== "ALL").map((type) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `px-2 py-0.5 rounded font-medium ${TYPE_COLORS[type.value]}`, children: type.value }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-500", children: type.desc })
    ] }, type.value)) }) }),
    result && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold text-gray-800", children: result.domain }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-gray-500", children: [
            "共找到 ",
            result.records.length,
            " 条记录"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-gray-400", children: [
            "查询时间: ",
            new Date(result.queryTime).toLocaleString("zh-CN")
          ] }),
          result.records.length > recordThreshold && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex items-center gap-2 text-sm text-blue-600", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "已启用虚拟滚动优化" })
          ] })
        ] })
      ] }) }),
      groupedRecords && Object.entries(groupedRecords).map(([type, records]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-semibold text-gray-800 mb-4 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `px-2 py-1 rounded text-sm font-medium ${TYPE_COLORS[type]}`, children: type }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-500 text-sm font-normal", children: DNS_TYPES.find((t) => t.value === type)?.desc }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-gray-400 text-sm font-normal", children: [
            "(",
            records.length,
            " 条)"
          ] }),
          records.length > 20 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-blue-500 text-xs font-normal", children: "虚拟滚动优化" })
        ] }),
        useVirtualScroll && records.length > 20 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          VirtualList,
          {
            items: records,
            itemHeight: 60,
            containerHeight: Math.min(400, records.length * 60),
            renderItem: renderDnsRecord,
            className: "dns-records-virtual-list"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: records.map((record, index) => renderDnsRecord(record, index)) })
      ] }, type)),
      result.records.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white rounded-xl p-8 shadow-sm border border-gray-100 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "未找到任何DNS记录" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 bg-blue-50 rounded-xl p-6 border border-blue-100", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-blue-800 mb-2", children: "虚拟滚动优化说明" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "text-blue-700 text-sm leading-relaxed space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          "• 当DNS记录超过 ",
          recordThreshold,
          " 条时，自动启用虚拟滚动优化"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 虚拟滚动只渲染可见区域的数据，大幅提升性能" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 减少内存占用，避免大量DOM节点导致的性能问题" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 保持流畅的滚动体验，即使处理数千条记录" })
      ] })
    ] })
  ] });
}

export { DnsLookupEnhanced as default };
