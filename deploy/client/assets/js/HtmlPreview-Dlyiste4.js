import { r as reactExports, j as jsxRuntimeExports, P as PanelsTopLeft, n as Minimize2, o as Maximize2 } from './index-CD_DvO-f.js';
import { T as Trash2 } from './trash-2-QUbOfPEG.js';
import { P as Play } from './play-Dsf5uNmH.js';

function HtmlPreview() {
  const [html, setHtml] = reactExports.useState(`<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      font-family: Arial, sans-serif;
      padding: 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      margin: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .card {
      background: white;
      padding: 30px;
      border-radius: 16px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.2);
      text-align: center;
    }
    h1 { color: #333; margin: 0 0 10px; }
    p { color: #666; margin: 0; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Hello World!</h1>
    <p>欢迎使用 HTML 代码调试预览工具</p>
  </div>
</body>
</html>`);
  const [isFullscreen, setIsFullscreen] = reactExports.useState(false);
  const iframeRef = reactExports.useRef(null);
  const runCode = () => {
    if (iframeRef.current) {
      const doc = iframeRef.current.contentDocument;
      if (doc) {
        doc.open();
        doc.write(html);
        doc.close();
      }
    }
  };
  const clearCode = () => {
    setHtml("");
    if (iframeRef.current) {
      const doc = iframeRef.current.contentDocument;
      if (doc) {
        doc.open();
        doc.write("");
        doc.close();
      }
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PanelsTopLeft, { className: "w-8 h-8 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "HTML代码调试预览" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "在线编写和预览HTML代码" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `grid gap-4 ${isFullscreen ? "" : "grid-cols-1 lg:grid-cols-2"}`, children: [
      !isFullscreen && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-gray-700", children: "HTML 代码" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: clearCode,
              className: "p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-200 rounded-lg transition-colors",
              title: "清空",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            value: html,
            onChange: (e) => setHtml(e.target.value),
            className: "w-full h-[500px] p-4 font-mono text-sm resize-none focus:outline-none",
            placeholder: "在这里输入 HTML 代码...",
            spellCheck: false
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden ${isFullscreen ? "fixed inset-4 z-50" : ""}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-gray-700", children: "预览" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: runCode,
                className: "px-4 py-1.5 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors flex items-center gap-2 text-sm",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-4 h-4" }),
                  "运行"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: () => setIsFullscreen(!isFullscreen),
                className: "p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-200 rounded-lg transition-colors",
                title: isFullscreen ? "退出全屏" : "全屏",
                children: isFullscreen ? /* @__PURE__ */ jsxRuntimeExports.jsx(Minimize2, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Maximize2, { className: "w-4 h-4" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "iframe",
          {
            ref: iframeRef,
            className: `w-full bg-white ${isFullscreen ? "h-[calc(100%-52px)]" : "h-[500px]"}`,
            sandbox: "allow-scripts allow-same-origin",
            title: "preview"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 bg-orange-50 rounded-xl p-6 border border-orange-100", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-orange-800 mb-2", children: "使用说明" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "text-orange-700 text-sm leading-relaxed space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 在左侧编辑器中输入完整的 HTML 代码" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: '• 点击"运行"按钮查看预览效果' }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 支持内联 CSS 和 JavaScript" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 代码在沙箱环境中运行，确保安全" })
      ] })
    ] })
  ] });
}

export { HtmlPreview as default };
