import { f as createLucideIcon, r as reactExports, j as jsxRuntimeExports, R as RefreshCw, G as Globe } from './index-C_cpwEMl.js';
import { C as Clock } from './clock-bBDpcuEs.js';
import { P as Play } from './play-pYe4FLWa.js';

/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */


const __iconNode = [
  ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
  ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]
];
const Pause = createLucideIcon("pause", __iconNode);

function PageRefresh() {
  const [url, setUrl] = reactExports.useState("");
  const [interval, setIntervalTime] = reactExports.useState(30);
  const [isRunning, setIsRunning] = reactExports.useState(false);
  const [countdown, setCountdown] = reactExports.useState(0);
  const [refreshCount, setRefreshCount] = reactExports.useState(0);
  const [lastRefresh, setLastRefresh] = reactExports.useState(null);
  const iframeRef = reactExports.useRef(null);
  const timerRef = reactExports.useRef(null);
  const countdownRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (countdownRef.current) clearInterval(countdownRef.current);
    };
  }, []);
  const startRefresh = () => {
    if (!url.trim()) {
      alert("请输入URL");
      return;
    }
    let targetUrl = url.trim();
    if (!targetUrl.startsWith("http://") && !targetUrl.startsWith("https://")) {
      targetUrl = "https://" + targetUrl;
    }
    setUrl(targetUrl);
    setIsRunning(true);
    setCountdown(interval);
    setRefreshCount(0);
    refreshPage();
    timerRef.current = setInterval(() => {
      refreshPage();
      setCountdown(interval);
    }, interval * 1e3);
    countdownRef.current = setInterval(() => {
      setCountdown((prev) => Math.max(0, prev - 1));
    }, 1e3);
  };
  const stopRefresh = () => {
    setIsRunning(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (countdownRef.current) {
      clearInterval(countdownRef.current);
      countdownRef.current = null;
    }
  };
  const refreshPage = () => {
    if (iframeRef.current) {
      iframeRef.current.src = url + (url.includes("?") ? "&" : "?") + "_t=" + Date.now();
    }
    setRefreshCount((prev) => prev + 1);
    setLastRefresh(/* @__PURE__ */ new Date());
  };
  const formatTime = (date) => {
    return date.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  };
  const presetIntervals = [5, 10, 30, 60, 120, 300];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-cyan-500 to-teal-500 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-8 h-8 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "网页定时刷新" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "在线定时刷新指定网页" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              value: url,
              onChange: (e) => setUrl(e.target.value),
              placeholder: "输入URL，例如: https://example.com",
              disabled: isRunning,
              className: "w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:bg-gray-100"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-5 h-5 text-gray-400" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "number",
              value: interval,
              onChange: (e) => setIntervalTime(Math.max(1, parseInt(e.target.value) || 1)),
              disabled: isRunning,
              className: "w-20 px-3 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:bg-gray-100"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-500", children: "秒" })
        ] }),
        isRunning ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: stopRefresh,
            className: "px-6 py-3 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors flex items-center gap-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "w-5 h-5" }),
              "停止"
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: startRefresh,
            className: "px-6 py-3 bg-gradient-to-r from-cyan-500 to-teal-500 text-white rounded-lg font-medium hover:from-cyan-600 hover:to-teal-600 transition-colors flex items-center gap-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-5 h-5" }),
              "开始"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 mt-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-gray-500 py-1", children: "快速设置：" }),
        presetIntervals.map((sec) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => setIntervalTime(sec),
            disabled: isRunning,
            className: `px-3 py-1 rounded-lg text-sm transition-colors ${interval === sec ? "bg-cyan-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-50"}`,
            children: sec < 60 ? `${sec}秒` : `${sec / 60}分钟`
          },
          sec
        ))
      ] })
    ] }),
    isRunning && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-cyan-50 rounded-xl p-4 border border-cyan-200 mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-3 h-3 bg-green-500 rounded-full animate-pulse" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-cyan-700", children: "运行中" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-cyan-700", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: countdown }),
          " 秒后刷新"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-cyan-700", children: [
          "已刷新 ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: refreshCount }),
          " 次"
        ] })
      ] }),
      lastRefresh && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-cyan-600 text-sm", children: [
        "上次刷新: ",
        formatTime(lastRefresh)
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-3 bg-gray-50 border-b border-gray-100", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-gray-700", children: "页面预览" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-[500px] bg-gray-100", children: url ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "iframe",
        {
          ref: iframeRef,
          src: url,
          className: "w-full h-full border-0",
          sandbox: "allow-same-origin allow-scripts",
          title: "preview"
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full flex items-center justify-center text-gray-400", children: "输入URL后开始预览" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 bg-cyan-50 rounded-xl p-6 border border-cyan-100", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-cyan-800 mb-2", children: "使用说明" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "text-cyan-700 text-sm leading-relaxed space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 输入要刷新的网页URL，设置刷新间隔" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: '• 点击"开始"按钮启动定时刷新' }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 部分网站可能因安全策略无法在iframe中显示" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 适用于监控页面变化、保持登录状态等场景" })
      ] })
    ] })
  ] });
}

export { PageRefresh as default };
