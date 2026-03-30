import { f as createLucideIcon, r as reactExports, j as jsxRuntimeExports, C as CircleUser, R as RefreshCw, c as Search, G as Globe, h as Monitor } from './index-CD_DvO-f.js';
import { S as Smartphone, C as Cpu } from './smartphone-Tv2GOQL5.js';

/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */


const __iconNode = [
  ["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2", ry: "2", key: "76otgf" }],
  ["line", { x1: "12", x2: "12.01", y1: "18", y2: "18", key: "1dp563" }]
];
const Tablet = createLucideIcon("tablet", __iconNode);

function parseUserAgent(ua) {
  const result = {
    browser: { name: "", version: "", major: "" },
    os: { name: "", version: "" },
    device: { type: "desktop", vendor: "", model: "" },
    engine: { name: "", version: "" },
    cpu: { architecture: "" }
  };
  if (ua.includes("Edg/")) {
    const match = ua.match(/Edg\/([\d.]+)/);
    result.browser = { name: "Microsoft Edge", version: match?.[1] || "", major: match?.[1]?.split(".")[0] || "" };
  } else if (ua.includes("Chrome/")) {
    const match = ua.match(/Chrome\/([\d.]+)/);
    result.browser = { name: "Google Chrome", version: match?.[1] || "", major: match?.[1]?.split(".")[0] || "" };
  } else if (ua.includes("Firefox/")) {
    const match = ua.match(/Firefox\/([\d.]+)/);
    result.browser = { name: "Mozilla Firefox", version: match?.[1] || "", major: match?.[1]?.split(".")[0] || "" };
  } else if (ua.includes("Safari/") && !ua.includes("Chrome")) {
    const match = ua.match(/Version\/([\d.]+)/);
    result.browser = { name: "Apple Safari", version: match?.[1] || "", major: match?.[1]?.split(".")[0] || "" };
  } else if (ua.includes("Opera") || ua.includes("OPR/")) {
    const match = ua.match(/(?:Opera|OPR)\/([\d.]+)/);
    result.browser = { name: "Opera", version: match?.[1] || "", major: match?.[1]?.split(".")[0] || "" };
  }
  if (ua.includes("Windows NT 10")) {
    result.os = { name: "Windows", version: "10/11" };
  } else if (ua.includes("Windows NT 6.3")) {
    result.os = { name: "Windows", version: "8.1" };
  } else if (ua.includes("Windows NT 6.1")) {
    result.os = { name: "Windows", version: "7" };
  } else if (ua.includes("Mac OS X")) {
    const match = ua.match(/Mac OS X ([\d_]+)/);
    result.os = { name: "macOS", version: match?.[1]?.replace(/_/g, ".") || "" };
  } else if (ua.includes("Android")) {
    const match = ua.match(/Android ([\d.]+)/);
    result.os = { name: "Android", version: match?.[1] || "" };
  } else if (ua.includes("iPhone") || ua.includes("iPad")) {
    const match = ua.match(/OS ([\d_]+)/);
    result.os = { name: "iOS", version: match?.[1]?.replace(/_/g, ".") || "" };
  } else if (ua.includes("Linux")) {
    result.os = { name: "Linux", version: "" };
  }
  if (ua.includes("Mobile") || ua.includes("Android") && !ua.includes("Tablet")) {
    result.device.type = "mobile";
  } else if (ua.includes("Tablet") || ua.includes("iPad")) {
    result.device.type = "tablet";
  }
  if (ua.includes("iPhone") || ua.includes("iPad") || ua.includes("Mac")) {
    result.device.vendor = "Apple";
  } else if (ua.includes("Samsung")) {
    result.device.vendor = "Samsung";
  } else if (ua.includes("Huawei") || ua.includes("HUAWEI")) {
    result.device.vendor = "Huawei";
  } else if (ua.includes("Xiaomi") || ua.includes("MI ")) {
    result.device.vendor = "Xiaomi";
  }
  if (ua.includes("Gecko/")) {
    result.engine = { name: "Gecko", version: "" };
  } else if (ua.includes("AppleWebKit/")) {
    const match = ua.match(/AppleWebKit\/([\d.]+)/);
    result.engine = { name: "WebKit", version: match?.[1] || "" };
  } else if (ua.includes("Trident/")) {
    result.engine = { name: "Trident", version: "" };
  }
  if (ua.includes("x64") || ua.includes("x86_64") || ua.includes("Win64")) {
    result.cpu.architecture = "x64";
  } else if (ua.includes("arm64") || ua.includes("aarch64")) {
    result.cpu.architecture = "ARM64";
  } else if (ua.includes("arm")) {
    result.cpu.architecture = "ARM";
  }
  return result;
}
function UserAgentParser() {
  const [ua, setUa] = reactExports.useState(navigator.userAgent);
  const [parsed, setParsed] = reactExports.useState(() => parseUserAgent(navigator.userAgent));
  const handleParse = () => {
    if (!ua.trim()) return;
    setParsed(parseUserAgent(ua));
  };
  const useCurrentUA = () => {
    setUa(navigator.userAgent);
    setParsed(parseUserAgent(navigator.userAgent));
  };
  const getDeviceIcon = (type) => {
    switch (type) {
      case "mobile":
        return Smartphone;
      case "tablet":
        return Tablet;
      default:
        return Monitor;
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-teal-400 to-teal-600 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleUser, { className: "w-8 h-8 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "UserAgent分析和查询" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "解析User-Agent字符串，获取浏览器和设备信息" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-sm font-medium text-gray-700", children: "User-Agent 字符串" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: useCurrentUA,
            className: "text-sm text-teal-600 hover:text-teal-700 flex items-center gap-1",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-4 h-4" }),
              "使用当前浏览器"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          value: ua,
          onChange: (e) => setUa(e.target.value),
          placeholder: "输入 User-Agent 字符串...",
          className: "w-full h-24 p-4 border border-gray-200 rounded-lg font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-teal-500"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          onClick: handleParse,
          className: "mt-4 w-full bg-gradient-to-r from-teal-500 to-teal-600 text-white py-3 rounded-lg font-medium hover:from-teal-600 hover:to-teal-700 transition-colors flex items-center justify-center gap-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-5 h-5" }),
            "解析"
          ]
        }
      )
    ] }),
    parsed && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6", children: [
        (() => {
          const DeviceIcon = getDeviceIcon(parsed.device.type);
          return /* @__PURE__ */ jsxRuntimeExports.jsx(DeviceIcon, { className: "w-16 h-16 text-teal-500" });
        })(),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-xl font-bold text-gray-800", children: [
            parsed.browser.name || "未知浏览器",
            " ",
            parsed.browser.major
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-gray-500", children: [
            parsed.os.name,
            " ",
            parsed.os.version,
            " · ",
            parsed.device.type === "mobile" ? "移动设备" : parsed.device.type === "tablet" ? "平板设备" : "桌面设备"
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "w-5 h-5 text-teal-600" }),
          "浏览器信息"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "浏览器", value: parsed.browser.name || "未知" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "版本", value: parsed.browser.version || "未知" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "主版本", value: parsed.browser.major || "未知" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Monitor, { className: "w-5 h-5 text-teal-600" }),
          "操作系统"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "系统", value: parsed.os.name || "未知" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "版本", value: parsed.os.version || "未知" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Smartphone, { className: "w-5 h-5 text-teal-600" }),
          "设备信息"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "类型", value: parsed.device.type === "mobile" ? "移动设备" : parsed.device.type === "tablet" ? "平板设备" : "桌面设备" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "厂商", value: parsed.device.vendor || "未知" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "型号", value: parsed.device.model || "未知" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Cpu, { className: "w-5 h-5 text-teal-600" }),
          "引擎与架构"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "渲染引擎", value: parsed.engine.name || "未知" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "引擎版本", value: parsed.engine.version || "未知" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "CPU架构", value: parsed.cpu.architecture || "未知" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 bg-teal-50 rounded-xl p-6 border border-teal-100", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-teal-800 mb-3", children: "常见 User-Agent 示例" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 text-sm", children: [
        { name: "Chrome (Windows)", ua: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36" },
        { name: "Safari (macOS)", ua: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15" },
        { name: "iPhone Safari", ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1" }
      ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          onClick: () => {
            setUa(item.ua);
            setParsed(parseUserAgent(item.ua));
          },
          className: "block w-full text-left p-3 bg-white rounded-lg hover:bg-teal-100 transition-colors",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-teal-700", children: item.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500 text-xs mt-1 truncate", children: item.ua })
          ]
        },
        item.name
      )) })
    ] })
  ] });
}
function InfoCard({ label, value }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 bg-gray-50 rounded-lg", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-500 mb-1", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-gray-800", children: value })
  ] });
}

export { UserAgentParser as default };
