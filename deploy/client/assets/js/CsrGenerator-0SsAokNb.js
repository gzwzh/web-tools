import { r as reactExports, j as jsxRuntimeExports, S as Shield, R as RefreshCw, F as FileText } from './index-CD_DvO-f.js';
import { C as Copy, c as copyToClipboard } from './clipboard-FXKIGRDG.js';
import { A as API_BASE_URL } from './api-D7O3vOoP.js';
import { E as Eye } from './eye-TKXOcd0m.js';
import { D as Download } from './download-x9yXrxhO.js';

function CsrGenerator() {
  const [activeTab, setActiveTab] = reactExports.useState("generate");
  const [formData, setFormData] = reactExports.useState({
    commonName: "",
    organization: "",
    organizationUnit: "",
    city: "",
    state: "",
    country: "CN",
    email: "",
    keySize: "2048"
  });
  const [result, setResult] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(false);
  const [csrInput, setCsrInput] = reactExports.useState("");
  const [csrInfo, setCsrInfo] = reactExports.useState(null);
  const [copied, setCopied] = reactExports.useState(null);
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const generateCSR = async () => {
    if (!formData.commonName) {
      alert("请输入域名");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/csr/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (data.success) {
        setResult(data.data);
      } else {
        alert(data.message || "生成失败");
      }
    } catch (error) {
      alert("服务器连接失败，请稍后重试");
    } finally {
      setLoading(false);
    }
  };
  const viewCSR = async () => {
    if (!csrInput.trim()) {
      alert("请输入CSR内容");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/csr/parse`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ csr: csrInput })
      });
      const data = await response.json();
      if (data.success) {
        setCsrInfo(data.data);
      } else {
        alert(data.message || "解析失败");
      }
    } catch (error) {
      alert("服务器连接失败，请稍后重试");
    } finally {
      setLoading(false);
    }
  };
  const copyToClipboard$1 = async (text, type) => {
    const success = await copyToClipboard(text);
    if (success) {
      setCopied(type);
      setTimeout(() => setCopied(null), 2e3);
    }
  };
  const downloadFile = (content, filename) => {
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-8 h-8 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "CSR生成与查看" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "在线生成CSR证书请求文件和私钥" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          onClick: () => setActiveTab("generate"),
          className: `px-6 py-2.5 rounded-lg font-medium transition-colors flex items-center gap-2 ${activeTab === "generate" ? "bg-cyan-600 text-white" : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-4 h-4" }),
            "生成CSR"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          onClick: () => setActiveTab("view"),
          className: `px-6 py-2.5 rounded-lg font-medium transition-colors flex items-center gap-2 ${activeTab === "view" ? "bg-cyan-600 text-white" : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" }),
            "查看CSR"
          ]
        }
      )
    ] }),
    activeTab === "generate" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold text-gray-800 mb-4", children: "填写证书信息" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: [
              "域名 (Common Name) ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-red-500", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "text",
                name: "commonName",
                value: formData.commonName,
                onChange: handleInputChange,
                placeholder: "例如: www.example.com 或 *.example.com",
                className: "w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "组织名称" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "text",
                name: "organization",
                value: formData.organization,
                onChange: handleInputChange,
                placeholder: "例如: Example Inc.",
                className: "w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "部门" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "text",
                name: "organizationUnit",
                value: formData.organizationUnit,
                onChange: handleInputChange,
                placeholder: "例如: IT Department",
                className: "w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "城市" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "text",
                name: "city",
                value: formData.city,
                onChange: handleInputChange,
                placeholder: "例如: Beijing",
                className: "w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "省份" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "text",
                name: "state",
                value: formData.state,
                onChange: handleInputChange,
                placeholder: "例如: Beijing",
                className: "w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "国家代码" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "select",
              {
                name: "country",
                value: formData.country,
                onChange: handleInputChange,
                className: "w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "CN", children: "CN - 中国" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "US", children: "US - 美国" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "JP", children: "JP - 日本" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "KR", children: "KR - 韩国" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "GB", children: "GB - 英国" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "DE", children: "DE - 德国" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "FR", children: "FR - 法国" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "SG", children: "SG - 新加坡" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "HK", children: "HK - 香港" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "TW", children: "TW - 台湾" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "邮箱" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "email",
                name: "email",
                value: formData.email,
                onChange: handleInputChange,
                placeholder: "例如: admin@example.com",
                className: "w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "密钥长度" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "select",
              {
                name: "keySize",
                value: formData.keySize,
                onChange: handleInputChange,
                className: "w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "2048", children: "2048 位 (推荐)" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "4096", children: "4096 位 (更安全)" })
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: generateCSR,
            disabled: loading,
            className: "mt-6 w-full bg-gradient-to-r from-cyan-500 to-cyan-600 text-white py-3 rounded-lg font-medium hover:from-cyan-600 hover:to-cyan-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2",
            children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-5 h-5 animate-spin" }),
              "生成中..."
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-5 h-5" }),
              "生成 CSR 和私钥"
            ] })
          }
        )
      ] }),
      result && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-semibold text-gray-800 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-5 h-5 text-cyan-600" }),
              "CSR 证书请求"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  onClick: () => copyToClipboard$1(result.csr, "csr"),
                  className: "px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center gap-1 transition-colors",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-4 h-4" }),
                    copied === "csr" ? "已复制" : "复制"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  onClick: () => downloadFile(result.csr, "certificate.csr"),
                  className: "px-3 py-1.5 text-sm bg-cyan-100 text-cyan-700 hover:bg-cyan-200 rounded-lg flex items-center gap-1 transition-colors",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4" }),
                    "下载"
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "textarea",
            {
              readOnly: true,
              value: result.csr,
              className: "w-full h-48 p-4 bg-gray-50 border border-gray-200 rounded-lg font-mono text-sm resize-none"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-semibold text-gray-800 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-5 h-5 text-red-500" }),
              "私钥 (请妥善保管)"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  onClick: () => copyToClipboard$1(result.privateKey, "key"),
                  className: "px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center gap-1 transition-colors",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-4 h-4" }),
                    copied === "key" ? "已复制" : "复制"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  onClick: () => downloadFile(result.privateKey, "private.key"),
                  className: "px-3 py-1.5 text-sm bg-red-100 text-red-700 hover:bg-red-200 rounded-lg flex items-center gap-1 transition-colors",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4" }),
                    "下载"
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-red-50 border border-red-200 rounded-lg p-3 mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-red-600", children: "⚠️ 私钥非常重要，请妥善保管！不要泄露给任何人，也不要在不安全的地方存储。" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "textarea",
            {
              readOnly: true,
              value: result.privateKey,
              className: "w-full h-48 p-4 bg-gray-50 border border-gray-200 rounded-lg font-mono text-sm resize-none"
            }
          )
        ] })
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold text-gray-800 mb-4", children: "输入CSR内容" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            value: csrInput,
            onChange: (e) => setCsrInput(e.target.value),
            placeholder: "请粘贴CSR内容，以 -----BEGIN CERTIFICATE REQUEST----- 开头",
            className: "w-full h-48 p-4 border border-gray-200 rounded-lg font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-cyan-500"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: viewCSR,
            disabled: loading,
            className: "mt-4 w-full bg-gradient-to-r from-cyan-500 to-cyan-600 text-white py-3 rounded-lg font-medium hover:from-cyan-600 hover:to-cyan-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2",
            children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-5 h-5 animate-spin" }),
              "解析中..."
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-5 h-5" }),
              "解析 CSR"
            ] })
          }
        )
      ] }),
      csrInfo && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-gray-800 mb-4", children: "CSR 信息" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [
          { label: "域名 (CN)", value: csrInfo.commonName },
          { label: "组织 (O)", value: csrInfo.organization },
          { label: "部门 (OU)", value: csrInfo.organizationUnit },
          { label: "城市 (L)", value: csrInfo.city },
          { label: "省份 (ST)", value: csrInfo.state },
          { label: "国家 (C)", value: csrInfo.country },
          { label: "邮箱", value: csrInfo.email },
          { label: "密钥算法", value: csrInfo.keyAlgorithm },
          { label: "密钥长度", value: csrInfo.keySize ? `${csrInfo.keySize} 位` : "" },
          { label: "签名算法", value: csrInfo.signatureAlgorithm }
        ].map((item) => item.value && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex border-b border-gray-100 pb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-32 text-gray-500 text-sm", children: item.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-gray-800 font-medium", children: item.value })
        ] }, item.label)) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 bg-blue-50 rounded-xl p-6 border border-blue-100", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-blue-800 mb-2", children: "什么是 CSR？" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-blue-700 text-sm leading-relaxed", children: "CSR (Certificate Signing Request) 是证书签名请求文件，用于向证书颁发机构 (CA) 申请 SSL/TLS 证书。 CSR 包含了您的域名、组织信息等，以及一个公钥。CA 会使用这些信息来生成您的 SSL 证书。 私钥需要妥善保管，用于服务器配置 SSL 证书时使用。" })
    ] })
  ] });
}

export { CsrGenerator as default };
