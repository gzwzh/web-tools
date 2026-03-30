import { f as createLucideIcon, r as reactExports, j as jsxRuntimeExports, h as Monitor, G as Globe, W as Wifi } from './index-DtTWdyiz.js';
import { C as Cpu, S as Smartphone } from './smartphone-q16DXLe9.js';
import { C as Clock } from './clock-J48r_Zbt.js';

/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */


const __iconNode$1 = [
  ["path", { d: "M 22 14 L 22 10", key: "nqc4tb" }],
  ["rect", { x: "2", y: "6", width: "16", height: "12", rx: "2", key: "13zb55" }]
];
const Battery = createLucideIcon("battery", __iconNode$1);

/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */


const __iconNode = [
  ["line", { x1: "22", x2: "2", y1: "12", y2: "12", key: "1y58io" }],
  [
    "path",
    {
      d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
      key: "oot6mr"
    }
  ],
  ["line", { x1: "6", x2: "6.01", y1: "16", y2: "16", key: "sgf278" }],
  ["line", { x1: "10", x2: "10.01", y1: "16", y2: "16", key: "1l4acy" }]
];
const HardDrive = createLucideIcon("hard-drive", __iconNode);

function BrowserInfo() {
  const [data, setData] = reactExports.useState(null);
  reactExports.useEffect(() => {
    const getBrowserInfo = async () => {
      const nav = navigator;
      const screen = window.screen;
      let connection = null;
      if (nav.connection) {
        connection = {
          effectiveType: nav.connection.effectiveType || "",
          downlink: nav.connection.downlink || 0,
          rtt: nav.connection.rtt || 0,
          saveData: nav.connection.saveData || false
        };
      }
      let battery = null;
      try {
        if (nav.getBattery) {
          const bat = await nav.getBattery();
          battery = {
            charging: bat.charging,
            level: Math.round(bat.level * 100),
            chargingTime: bat.chargingTime,
            dischargingTime: bat.dischargingTime
          };
        }
      } catch {
      }
      setData({
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        language: navigator.language,
        languages: [...navigator.languages],
        cookieEnabled: navigator.cookieEnabled,
        doNotTrack: navigator.doNotTrack,
        onLine: navigator.onLine,
        hardwareConcurrency: navigator.hardwareConcurrency || 0,
        deviceMemory: nav.deviceMemory,
        maxTouchPoints: navigator.maxTouchPoints || 0,
        vendor: navigator.vendor,
        screen: {
          width: screen.width,
          height: screen.height,
          availWidth: screen.availWidth,
          availHeight: screen.availHeight,
          colorDepth: screen.colorDepth,
          pixelDepth: screen.pixelDepth,
          orientation: screen.orientation?.type || ""
        },
        window: {
          innerWidth: window.innerWidth,
          innerHeight: window.innerHeight,
          outerWidth: window.outerWidth,
          outerHeight: window.outerHeight,
          devicePixelRatio: window.devicePixelRatio
        },
        connection,
        battery,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        timezoneOffset: (/* @__PURE__ */ new Date()).getTimezoneOffset()
      });
    };
    getBrowserInfo();
  }, []);
  if (!data) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-4xl mx-auto px-4 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center py-12", children: "加载中..." }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-indigo-400 to-indigo-600 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Monitor, { className: "w-8 h-8 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "浏览器信息查看" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "查看当前浏览器和设备的详细信息" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "w-5 h-5 text-indigo-600" }),
          "User Agent"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "p-4 bg-gray-50 rounded-lg font-mono text-sm text-gray-700 break-all", children: data.userAgent })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Cpu, { className: "w-5 h-5 text-indigo-600" }),
          "基本信息"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "平台", value: data.platform }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "浏览器厂商", value: data.vendor }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "语言", value: data.language }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "支持语言", value: data.languages.join(", ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "Cookie", value: data.cookieEnabled ? "已启用" : "已禁用", status: data.cookieEnabled }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "在线状态", value: data.onLine ? "在线" : "离线", status: data.onLine }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "Do Not Track", value: data.doNotTrack === "1" ? "已启用" : "未启用" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "触控点数", value: String(data.maxTouchPoints) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(HardDrive, { className: "w-5 h-5 text-indigo-600" }),
          "硬件信息"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "CPU 核心数", value: `${data.hardwareConcurrency} 核` }),
          data.deviceMemory && /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "设备内存", value: `${data.deviceMemory} GB` })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Smartphone, { className: "w-5 h-5 text-indigo-600" }),
          "屏幕信息"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "屏幕分辨率", value: `${data.screen.width} × ${data.screen.height}` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "可用区域", value: `${data.screen.availWidth} × ${data.screen.availHeight}` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "窗口大小", value: `${data.window.innerWidth} × ${data.window.innerHeight}` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "设备像素比", value: `${data.window.devicePixelRatio}x` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "色彩深度", value: `${data.screen.colorDepth} bit` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "屏幕方向", value: data.screen.orientation || "未知" })
        ] })
      ] }),
      data.connection && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Wifi, { className: "w-5 h-5 text-indigo-600" }),
          "网络信息"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "网络类型", value: data.connection.effectiveType.toUpperCase() }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "下行带宽", value: `${data.connection.downlink} Mbps` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "往返时延", value: `${data.connection.rtt} ms` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "省流模式", value: data.connection.saveData ? "已启用" : "未启用" })
        ] })
      ] }),
      data.battery && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Battery, { className: "w-5 h-5 text-indigo-600" }),
          "电池信息"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "电量", value: `${data.battery.level}%` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "充电状态", value: data.battery.charging ? "充电中" : "未充电", status: data.battery.charging })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-gray-200 rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `h-full rounded-full transition-all ${data.battery.level > 20 ? "bg-green-500" : "bg-red-500"}`,
            style: { width: `${data.battery.level}%` }
          }
        ) }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-5 h-5 text-indigo-600" }),
          "时区信息"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "时区", value: data.timezone }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { label: "UTC 偏移", value: `UTC${data.timezoneOffset > 0 ? "-" : "+"}${Math.abs(data.timezoneOffset / 60)}` })
        ] })
      ] })
    ] })
  ] });
}
function InfoCard({ label, value, status }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 bg-gray-50 rounded-lg", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-500 mb-1", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-medium text-gray-800 flex items-center gap-2", children: [
      value,
      status !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `w-2 h-2 rounded-full ${status ? "bg-green-500" : "bg-red-500"}` })
    ] })
  ] });
}

export { BrowserInfo as default };
