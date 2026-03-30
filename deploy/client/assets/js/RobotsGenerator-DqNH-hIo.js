import { r as reactExports, j as jsxRuntimeExports, k as FileBraces } from './index-BPGXzalj.js';
import { C as Copy, c as copyToClipboard } from './clipboard-bouQSbLP.js';
import { T as Trash2 } from './trash-2-C8CSP59a.js';
import { P as Plus } from './plus-RXCE6AmF.js';

function RobotsGenerator() {
  const [rules, setRules] = reactExports.useState([
    { id: 1, userAgent: "*", allow: ["/"], disallow: ["/admin/", "/private/"] }
  ]);
  const [sitemap, setSitemap] = reactExports.useState("");
  const [crawlDelay, setCrawlDelay] = reactExports.useState("");
  const [copied, setCopied] = reactExports.useState(false);
  const addRule = () => {
    setRules([...rules, { id: Date.now(), userAgent: "*", allow: [], disallow: [] }]);
  };
  const removeRule = (id) => {
    if (rules.length > 1) {
      setRules(rules.filter((r) => r.id !== id));
    }
  };
  const updateRule = (id, field, value) => {
    setRules(rules.map((r) => r.id === id ? { ...r, [field]: value } : r));
  };
  const addPath = (ruleId, type) => {
    setRules(rules.map((r) => {
      if (r.id === ruleId) {
        return { ...r, [type]: [...r[type], ""] };
      }
      return r;
    }));
  };
  const updatePath = (ruleId, type, index, value) => {
    setRules(rules.map((r) => {
      if (r.id === ruleId) {
        const paths = [...r[type]];
        paths[index] = value;
        return { ...r, [type]: paths };
      }
      return r;
    }));
  };
  const removePath = (ruleId, type, index) => {
    setRules(rules.map((r) => {
      if (r.id === ruleId) {
        return { ...r, [type]: r[type].filter((_, i) => i !== index) };
      }
      return r;
    }));
  };
  const generateRobots = () => {
    const lines = [];
    rules.forEach((rule, index) => {
      if (index > 0) lines.push("");
      lines.push(`User-agent: ${rule.userAgent}`);
      rule.disallow.filter((p) => p).forEach((path) => {
        lines.push(`Disallow: ${path}`);
      });
      rule.allow.filter((p) => p).forEach((path) => {
        lines.push(`Allow: ${path}`);
      });
      if (crawlDelay && rule.userAgent === "*") {
        lines.push(`Crawl-delay: ${crawlDelay}`);
      }
    });
    if (sitemap) {
      lines.push("");
      lines.push(`Sitemap: ${sitemap}`);
    }
    return lines.join("\n");
  };
  const copyCode = async () => {
    const success = await copyToClipboard(generateRobots());
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2e3);
    }
  };
  const useTemplate = (template) => {
    switch (template) {
      case "allow-all":
        setRules([{ id: 1, userAgent: "*", allow: ["/"], disallow: [] }]);
        break;
      case "block-all":
        setRules([{ id: 1, userAgent: "*", allow: [], disallow: ["/"] }]);
        break;
      case "standard":
        setRules([{ id: 1, userAgent: "*", allow: ["/"], disallow: ["/admin/", "/api/", "/private/", "/*.json$"] }]);
        break;
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-lime-400 to-lime-600 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileBraces, { className: "w-8 h-8 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "robots.txt文件生成器" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "在线生成robots.txt文件" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-gray-500 py-2", children: "快速模板：" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => useTemplate("allow-all"), className: "px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 text-sm", children: "允许所有" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => useTemplate("block-all"), className: "px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 text-sm", children: "禁止所有" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => useTemplate("standard"), className: "px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 text-sm", children: "标准配置" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        rules.map((rule, ruleIndex) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold text-gray-800", children: [
              "规则 ",
              ruleIndex + 1
            ] }),
            rules.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => removeRule(rule.id), className: "text-red-500 hover:text-red-600", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "User-agent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "select",
                {
                  value: rule.userAgent,
                  onChange: (e) => updateRule(rule.id, "userAgent", e.target.value),
                  className: "w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "*", children: "* (所有爬虫)" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Googlebot", children: "Googlebot" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Bingbot", children: "Bingbot" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Baiduspider", children: "Baiduspider (百度)" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Sogou", children: "Sogou (搜狗)" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "360Spider", children: "360Spider" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-sm font-medium text-gray-700", children: "Disallow (禁止路径)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => addPath(rule.id, "disallow"), className: "text-lime-600 hover:text-lime-700 text-sm flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                  " 添加"
                ] })
              ] }),
              rule.disallow.map((path, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "text",
                    value: path,
                    onChange: (e) => updatePath(rule.id, "disallow", index, e.target.value),
                    placeholder: "/path/",
                    className: "flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => removePath(rule.id, "disallow", index), className: "text-red-500 hover:text-red-600 px-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" }) })
              ] }, index))
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-sm font-medium text-gray-700", children: "Allow (允许路径)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => addPath(rule.id, "allow"), className: "text-lime-600 hover:text-lime-700 text-sm flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                  " 添加"
                ] })
              ] }),
              rule.allow.map((path, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "text",
                    value: path,
                    onChange: (e) => updatePath(rule.id, "allow", index, e.target.value),
                    placeholder: "/path/",
                    className: "flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => removePath(rule.id, "allow", index), className: "text-red-500 hover:text-red-600 px-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" }) })
              ] }, index))
            ] })
          ] })
        ] }, rule.id)),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: addRule,
            className: "w-full py-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 hover:border-lime-500 hover:text-lime-600 transition-colors flex items-center justify-center gap-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-5 h-5" }),
              " 添加规则"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-gray-800 mb-4", children: "其他设置" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "Sitemap URL" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "text",
                  value: sitemap,
                  onChange: (e) => setSitemap(e.target.value),
                  placeholder: "https://example.com/sitemap.xml",
                  className: "w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "Crawl-delay (秒)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "number",
                  value: crawlDelay,
                  onChange: (e) => setCrawlDelay(e.target.value),
                  placeholder: "10",
                  className: "w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500"
                }
              )
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100 h-fit sticky top-24", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-gray-800", children: "robots.txt 预览" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              onClick: copyCode,
              className: "px-4 py-2 bg-lime-100 text-lime-700 rounded-lg hover:bg-lime-200 transition-colors flex items-center gap-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-4 h-4" }),
                copied ? "已复制" : "复制"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "p-4 bg-gray-800 text-gray-100 rounded-lg overflow-x-auto text-sm font-mono whitespace-pre-wrap min-h-[200px]", children: generateRobots() }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-500 mt-4", children: "将此文件保存为 robots.txt 并放置在网站根目录下" })
      ] })
    ] })
  ] });
}

export { RobotsGenerator as default };
