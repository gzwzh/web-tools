import { r as reactExports, j as jsxRuntimeExports, A as Activity, c as Search } from './index-DtTWdyiz.js';

const HTTP_CODES = [
  // 1xx Informational
  { code: 100, name: "Continue", desc: "继续。客户端应继续其请求", category: "1xx" },
  { code: 101, name: "Switching Protocols", desc: "切换协议。服务器根据客户端的请求切换协议", category: "1xx" },
  { code: 102, name: "Processing", desc: "处理中。服务器已收到并正在处理请求，但无响应可用", category: "1xx" },
  // 2xx Success
  { code: 200, name: "OK", desc: "请求成功。一般用于GET与POST请求", category: "2xx" },
  { code: 201, name: "Created", desc: "已创建。成功请求并创建了新的资源", category: "2xx" },
  { code: 202, name: "Accepted", desc: "已接受。已经接受请求，但未处理完成", category: "2xx" },
  { code: 203, name: "Non-Authoritative Information", desc: "非授权信息。请求成功，但返回的meta信息不在原始服务器", category: "2xx" },
  { code: 204, name: "No Content", desc: "无内容。服务器成功处理，但未返回内容", category: "2xx" },
  { code: 205, name: "Reset Content", desc: "重置内容。服务器处理成功，用户终端应重置文档视图", category: "2xx" },
  { code: 206, name: "Partial Content", desc: "部分内容。服务器成功处理了部分GET请求", category: "2xx" },
  // 3xx Redirection
  { code: 300, name: "Multiple Choices", desc: "多种选择。请求的资源可包括多个位置", category: "3xx" },
  { code: 301, name: "Moved Permanently", desc: "永久移动。请求的资源已被永久移动到新URI", category: "3xx" },
  { code: 302, name: "Found", desc: "临时移动。资源临时被移动，客户端应继续使用原有URI", category: "3xx" },
  { code: 303, name: "See Other", desc: "查看其它地址。使用GET和POST请求查看", category: "3xx" },
  { code: 304, name: "Not Modified", desc: "未修改。所请求的资源未修改，不会返回任何资源", category: "3xx" },
  { code: 307, name: "Temporary Redirect", desc: "临时重定向。使用GET请求重定向", category: "3xx" },
  { code: 308, name: "Permanent Redirect", desc: "永久重定向。请求和所有将来的请求应该使用另一个URI重复", category: "3xx" },
  // 4xx Client Error
  { code: 400, name: "Bad Request", desc: "客户端请求的语法错误，服务器无法理解", category: "4xx" },
  { code: 401, name: "Unauthorized", desc: "请求要求用户的身份认证", category: "4xx" },
  { code: 402, name: "Payment Required", desc: "保留，将来使用", category: "4xx" },
  { code: 403, name: "Forbidden", desc: "服务器理解请求客户端的请求，但是拒绝执行此请求", category: "4xx" },
  { code: 404, name: "Not Found", desc: "服务器无法根据客户端的请求找到资源", category: "4xx" },
  { code: 405, name: "Method Not Allowed", desc: "客户端请求中的方法被禁止", category: "4xx" },
  { code: 406, name: "Not Acceptable", desc: "服务器无法根据客户端请求的内容特性完成请求", category: "4xx" },
  { code: 407, name: "Proxy Authentication Required", desc: "请求要求代理的身份认证", category: "4xx" },
  { code: 408, name: "Request Timeout", desc: "服务器等待客户端发送的请求时间过长，超时", category: "4xx" },
  { code: 409, name: "Conflict", desc: "服务器处理请求时发生了冲突", category: "4xx" },
  { code: 410, name: "Gone", desc: "客户端请求的资源已经不存在", category: "4xx" },
  { code: 411, name: "Length Required", desc: "服务器无法处理客户端发送的不带Content-Length的请求信息", category: "4xx" },
  { code: 412, name: "Precondition Failed", desc: "客户端请求信息的先决条件错误", category: "4xx" },
  { code: 413, name: "Payload Too Large", desc: "请求的实体过大，服务器无法处理", category: "4xx" },
  { code: 414, name: "URI Too Long", desc: "请求的URI过长，服务器无法处理", category: "4xx" },
  { code: 415, name: "Unsupported Media Type", desc: "服务器无法处理请求附带的媒体格式", category: "4xx" },
  { code: 418, name: "I'm a teapot", desc: "我是一个茶壶（愚人节彩蛋）", category: "4xx" },
  { code: 422, name: "Unprocessable Entity", desc: "请求格式正确，但是由于含有语义错误，无法响应", category: "4xx" },
  { code: 429, name: "Too Many Requests", desc: "用户在给定时间内发送了太多请求", category: "4xx" },
  { code: 451, name: "Unavailable For Legal Reasons", desc: "因法律原因不可用", category: "4xx" },
  // 5xx Server Error
  { code: 500, name: "Internal Server Error", desc: "服务器内部错误，无法完成请求", category: "5xx" },
  { code: 501, name: "Not Implemented", desc: "服务器不支持请求的功能，无法完成请求", category: "5xx" },
  { code: 502, name: "Bad Gateway", desc: "作为网关或者代理工作的服务器尝试执行请求时，从远程服务器接收到了一个无效的响应", category: "5xx" },
  { code: 503, name: "Service Unavailable", desc: "由于超载或系统维护，服务器暂时无法处理客户端的请求", category: "5xx" },
  { code: 504, name: "Gateway Timeout", desc: "充当网关或代理的服务器，未及时从远端服务器获取请求", category: "5xx" },
  { code: 505, name: "HTTP Version Not Supported", desc: "服务器不支持请求的HTTP协议的版本", category: "5xx" }
];
const CATEGORIES = [
  { id: "all", name: "全部", color: "bg-gray-100 text-gray-700" },
  { id: "1xx", name: "1xx 信息", color: "bg-blue-100 text-blue-700" },
  { id: "2xx", name: "2xx 成功", color: "bg-green-100 text-green-700" },
  { id: "3xx", name: "3xx 重定向", color: "bg-yellow-100 text-yellow-700" },
  { id: "4xx", name: "4xx 客户端错误", color: "bg-orange-100 text-orange-700" },
  { id: "5xx", name: "5xx 服务器错误", color: "bg-red-100 text-red-700" }
];
function HttpCodes() {
  const [search, setSearch] = reactExports.useState("");
  const [category, setCategory] = reactExports.useState("all");
  const filteredCodes = HTTP_CODES.filter((code) => {
    const matchesSearch = search === "" || code.code.toString().includes(search) || code.name.toLowerCase().includes(search.toLowerCase()) || code.desc.includes(search);
    const matchesCategory = category === "all" || code.category === category;
    return matchesSearch && matchesCategory;
  });
  const getCategoryColor = (cat) => {
    return CATEGORIES.find((c) => c.id === cat)?.color || "bg-gray-100 text-gray-700";
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-slate-500 to-slate-700 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-8 h-8 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "HTTP状态码" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "HTTP状态码/HTTP响应码在线查询工具" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col md:flex-row gap-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "text",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            placeholder: "搜索状态码或描述...",
            className: "w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-500"
          }
        )
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 mt-4", children: CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => setCategory(cat.id),
          className: `px-4 py-2 rounded-lg font-medium transition-colors ${category === cat.id ? cat.color : "bg-gray-50 text-gray-500 hover:bg-gray-100"}`,
          children: cat.name
        },
        cat.id
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: filteredCodes.map((code) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `px-3 py-1.5 rounded-lg font-bold text-lg ${getCategoryColor(code.category)}`, children: code.code }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-gray-800", children: code.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500 text-sm mt-1", children: code.desc })
      ] })
    ] }) }, code.code)) }),
    filteredCodes.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center py-12 text-gray-500", children: "没有找到匹配的状态码" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 bg-slate-50 rounded-xl p-6 border border-slate-200", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-slate-800 mb-2", children: "HTTP状态码分类" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "text-slate-600 text-sm leading-relaxed space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-blue-600 font-medium", children: "1xx" }),
          " - 信息性状态码，表示请求已被接收，继续处理"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-600 font-medium", children: "2xx" }),
          " - 成功状态码，表示请求已成功被服务器接收、理解并处理"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-yellow-600 font-medium", children: "3xx" }),
          " - 重定向状态码，需要后续操作才能完成请求"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-orange-600 font-medium", children: "4xx" }),
          " - 客户端错误状态码，请求包含语法错误或无法完成"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-red-600 font-medium", children: "5xx" }),
          " - 服务器错误状态码，服务器在处理请求时发生错误"
        ] })
      ] })
    ] })
  ] });
}

export { HttpCodes as default };
