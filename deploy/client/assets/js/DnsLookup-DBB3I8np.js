import { r as reactExports, j as jsxRuntimeExports, u as useResponsive, a as ResponsiveContainer, e as Server, b as ResponsiveText, G as Globe, M as Mail, F as FileText, c as Search } from './index-Zfx9zPz5.js';
import { L as LoadingButton, A as Alert, a as LoadingCard, E as EmptyState } from './ErrorHandling-Chm8Tj_U.js';
import { u as useAsync } from './useAsync-C-qeDMMI.js';
import { F as FormValidator, s as sanitizers, c as commonRules } from './validation-WMojwNBP.js';
import { u as useToolHistory, F as FavoriteButton } from './FavoriteButton-DiyWC8o3.js';
import { A as API_BASE_URL } from './api-D7O3vOoP.js';
import { D as Database } from './database-ltD2SGiN.js';
import { L as Link } from './link-CcFogTqB.js';
import './circle-check-big-m-YgipMo.js';
import './triangle-alert-BL8IGAKZ.js';
import './circle-alert-aYt-h21Y.js';

const ExportFormatSelector = ({
  onExport,
  disabled = false,
  className = "",
  buttonText = "导出结果"
}) => {
  const [isOpen, setIsOpen] = reactExports.useState(false);
  const [isExporting, setIsExporting] = reactExports.useState(false);
  const formats = [
    { value: "json", label: "JSON", icon: "📄" },
    { value: "csv", label: "CSV", icon: "📊" },
    { value: "txt", label: "TXT", icon: "📝" },
    { value: "xml", label: "XML", icon: "📋" },
    { value: "pdf", label: "PDF", icon: "📑" }
  ];
  const handleExport = async (format) => {
    setIsExporting(true);
    setIsOpen(false);
    try {
      const options = {
        format,
        includeMetadata: true,
        prettyPrint: true
      };
      await onExport(format, options);
    } catch (error) {
      console.error("导出失败:", error);
      alert("导出失败，请重试");
    } finally {
      setIsExporting(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative inline-block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        onClick: () => setIsOpen(!isOpen),
        disabled: disabled || isExporting,
        className: `inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed ${className}`,
        children: [
          isExporting ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "animate-spin rounded-full h-4 w-4 border-b-2 border-purple-600 mr-2" }),
            "导出中..."
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "w-4 h-4 mr-2", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" }) }),
            buttonText
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "w-4 h-4 ml-2", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M19 9l-7 7-7-7" }) })
        ]
      }
    ),
    isOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "fixed inset-0 z-10",
          onClick: () => setIsOpen(false)
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-20 border border-gray-200", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-1", children: formats.map((format) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          onClick: () => handleExport(format.value),
          className: "flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 focus:outline-none focus:bg-gray-100",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mr-3", children: format.icon }),
            format.label
          ]
        },
        format.value
      )) }) })
    ] })
  ] });
};

class DataExporter {
  static DEFAULT_FILENAME = "export";
  static VERSION = "1.0.0";
  /**
   * 导出数据
   */
  static export(data, options) {
    const { format, filename, includeMetadata = true, prettyPrint = true } = options;
    let content;
    let mimeType;
    let extension;
    switch (format) {
      case "json":
        content = this.exportToJSON(data, includeMetadata, prettyPrint);
        mimeType = "application/json";
        extension = "json";
        break;
      case "csv":
        content = this.exportToCSV(data, includeMetadata);
        mimeType = "text/csv";
        extension = "csv";
        break;
      case "txt":
        content = this.exportToTXT(data, includeMetadata);
        mimeType = "text/plain";
        extension = "txt";
        break;
      case "xml":
        content = this.exportToXML(data, includeMetadata, prettyPrint);
        mimeType = "application/xml";
        extension = "xml";
        break;
      case "pdf":
        content = this.exportToPDF(data, includeMetadata);
        mimeType = "text/html";
        extension = "html";
        break;
      default:
        throw new Error(`不支持的导出格式: ${format}`);
    }
    const finalFilename = `${filename || this.DEFAULT_FILENAME}_${Date.now()}.${extension}`;
    this.downloadFile(content, finalFilename, mimeType);
  }
  /**
   * 获取元数据
   */
  static getMetadata(tool) {
    return {
      tool,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      url: window.location.href,
      userAgent: navigator.userAgent,
      version: this.VERSION
    };
  }
  /**
   * JSON 导出
   */
  static exportToJSON(data, includeMetadata, prettyPrint) {
    let exportData = data;
    if (includeMetadata) {
      exportData = {
        data,
        metadata: this.getMetadata("unknown")
      };
    }
    return JSON.stringify(exportData, null, prettyPrint ? 2 : 0);
  }
  /**
   * CSV 导出
   */
  static exportToCSV(data, includeMetadata) {
    if (!Array.isArray(data)) {
      if (typeof data === "object" && data !== null) {
        data = [data];
      } else {
        throw new Error("CSV 导出需要数组或对象数据");
      }
    }
    if (data.length === 0) {
      return "";
    }
    const allKeys = /* @__PURE__ */ new Set();
    data.forEach((item) => {
      if (typeof item === "object" && item !== null) {
        Object.keys(item).forEach((key) => allKeys.add(key));
      }
    });
    const headers = Array.from(allKeys);
    const rows = data.map((item) => {
      return headers.map((header) => {
        const value = this.getNestedValue(item, header);
        return this.escapeCSVValue(value);
      });
    });
    let csv = headers.join(",") + "\n";
    rows.forEach((row) => {
      csv += row.join(",") + "\n";
    });
    if (includeMetadata) {
      const metadata = this.getMetadata("unknown");
      csv += "\n\nMetadata:\n";
      csv += `Tool,${metadata.tool}
`;
      csv += `Timestamp,${metadata.timestamp}
`;
      csv += `URL,${metadata.url}
`;
      csv += `Version,${metadata.version}
`;
    }
    return csv;
  }
  /**
   * TXT 导出
   */
  static exportToTXT(data, includeMetadata) {
    let txt = "";
    if (includeMetadata) {
      const metadata = this.getMetadata("unknown");
      txt += "=== 工具使用信息 ===\n";
      txt += `工具: ${metadata.tool}
`;
      txt += `时间: ${metadata.timestamp}
`;
      txt += `网址: ${metadata.url}
`;
      txt += `版本: ${metadata.version}
`;
      txt += "===================\n\n";
    }
    txt += this.formatAsText(data, 0);
    return txt;
  }
  /**
   * XML 导出
   */
  static exportToXML(data, includeMetadata, prettyPrint) {
    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
    if (includeMetadata) {
      const metadata = this.getMetadata("unknown");
      xml += "<export>\n";
      xml += "  <metadata>\n";
      xml += `    <tool>${metadata.tool}</tool>
`;
      xml += `    <timestamp>${metadata.timestamp}</timestamp>
`;
      xml += `    <url>${metadata.url}</url>
`;
      xml += `    <version>${metadata.version}</version>
`;
      xml += "  </metadata>\n";
      xml += "  <data>\n";
      xml += this.objectToXML(data, prettyPrint ? 2 : 0);
      xml += "  </data>\n";
      xml += "</export>";
    } else {
      xml += this.objectToXML(data, 0);
    }
    return xml;
  }
  /**
   * 对象转换为 XML
   */
  static objectToXML(obj, indent) {
    const spaces = "  ".repeat(indent);
    let xml = "";
    if (Array.isArray(obj)) {
      obj.forEach((item, index) => {
        xml += `${spaces}<item index="${index}">
`;
        xml += this.objectToXML(item, indent + 1);
        xml += `${spaces}</item>
`;
      });
    } else if (typeof obj === "object" && obj !== null) {
      Object.keys(obj).forEach((key) => {
        const value = obj[key];
        const safeKey = key.replace(/[^a-zA-Z0-9]/g, "_");
        if (typeof value === "object" && value !== null) {
          xml += `${spaces}<${safeKey}>
`;
          xml += this.objectToXML(value, indent + 1);
          xml += `${spaces}</${safeKey}>
`;
        } else {
          xml += `${spaces}<${safeKey}>${this.escapeXML(value)}</${safeKey}>
`;
        }
      });
    } else {
      xml += `${spaces}${this.escapeXML(obj)}
`;
    }
    return xml;
  }
  /**
   * 获取嵌套值
   */
  static getNestedValue(obj, path) {
    return path.split(".").reduce((current, key) => {
      return current && current[key] !== void 0 ? current[key] : "";
    }, obj);
  }
  /**
   * CSV 值转义
   */
  static escapeCSVValue(value) {
    if (value === null || value === void 0) return "";
    const stringValue = String(value);
    if (stringValue.includes(",") || stringValue.includes('"') || stringValue.includes("\n")) {
      return `"${stringValue.replace(/"/g, '""')}"`;
    }
    return stringValue;
  }
  /**
   * XML 值转义
   */
  static escapeXML(value) {
    if (value === null || value === void 0) return "";
    return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  /**
   * 格式化为文本
   */
  static formatAsText(obj, indent) {
    const spaces = "  ".repeat(indent);
    let text = "";
    if (Array.isArray(obj)) {
      obj.forEach((item, index) => {
        text += `${spaces}[${index}]:
`;
        text += this.formatAsText(item, indent + 1);
        text += "\n";
      });
    } else if (typeof obj === "object" && obj !== null) {
      Object.keys(obj).forEach((key) => {
        const value = obj[key];
        if (typeof value === "object" && value !== null) {
          text += `${spaces}${key}:
`;
          text += this.formatAsText(value, indent + 1);
        } else {
          text += `${spaces}${key}: ${value}
`;
        }
      });
    } else {
      text += `${spaces}${obj}
`;
    }
    return text;
  }
  /**
   * PDF 导出（生成HTML格式用于打印）
   */
  static exportToPDF(data, includeMetadata) {
    let html = `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DNS查询结果</title>
    <style>
        body {
            font-family: 'Microsoft YaHei', Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
        }
        .header {
            text-align: center;
            border-bottom: 2px solid #3b82f6;
            padding-bottom: 20px;
            margin-bottom: 30px;
        }
        .header h1 {
            color: #3b82f6;
            margin: 0;
            font-size: 28px;
        }
        .header p {
            color: #666;
            margin: 10px 0 0 0;
        }
        .summary {
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            padding: 20px;
            margin-bottom: 30px;
        }
        .summary h2 {
            margin: 0 0 10px 0;
            color: #1e40af;
            font-size: 20px;
        }
        .record-section {
            margin-bottom: 30px;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            overflow: hidden;
        }
        .record-header {
            background: #3b82f6;
            color: white;
            padding: 15px 20px;
            margin: 0;
            font-size: 18px;
            font-weight: bold;
        }
        .record-content {
            padding: 20px;
        }
        .record-item {
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 6px;
            padding: 15px;
            margin-bottom: 10px;
        }
        .record-item:last-child {
            margin-bottom: 0;
        }
        .record-value {
            font-family: 'Consolas', 'Monaco', monospace;
            background: white;
            border: 1px solid #d1d5db;
            border-radius: 4px;
            padding: 8px 12px;
            margin: 8px 0;
            word-break: break-all;
        }
        .record-meta {
            display: flex;
            gap: 20px;
            font-size: 14px;
            color: #666;
            margin-top: 8px;
        }
        .metadata {
            margin-top: 40px;
            padding-top: 20px;
            border-top: 1px solid #e2e8f0;
            font-size: 14px;
            color: #666;
        }
        @media print {
            body { margin: 0; padding: 15px; }
            .record-section { break-inside: avoid; }
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>DNS查询结果报告</h1>
        <p>域名解析记录详细信息</p>
    </div>
`;
    if (data.domain && data.records) {
      html += `
    <div class="summary">
        <h2>查询概要</h2>
        <p><strong>域名：</strong>${data.domain}</p>
        <p><strong>记录总数：</strong>${data.records.length} 条</p>
        <p><strong>查询时间：</strong>${(/* @__PURE__ */ new Date()).toLocaleString("zh-CN")}</p>
    </div>
`;
      const groupedRecords = {};
      data.records.forEach((record) => {
        if (!groupedRecords[record.type]) {
          groupedRecords[record.type] = [];
        }
        groupedRecords[record.type].push(record);
      });
      Object.entries(groupedRecords).forEach(([type, records]) => {
        const typeDescriptions = {
          "A": "IPv4地址记录",
          "AAAA": "IPv6地址记录",
          "MX": "邮件服务器记录",
          "TXT": "文本记录",
          "CNAME": "别名记录",
          "NS": "域名服务器记录",
          "SOA": "授权记录"
        };
        html += `
    <div class="record-section">
        <h3 class="record-header">${type} 记录 (${typeDescriptions[type] || "其他记录"}) - ${records.length} 条</h3>
        <div class="record-content">
`;
        records.forEach((record, index) => {
          html += `
            <div class="record-item">
                <strong>记录 ${index + 1}:</strong>
                <div class="record-value">${record.value}</div>
                <div class="record-meta">
`;
          if (record.ttl !== void 0) {
            html += `<span><strong>TTL:</strong> ${record.ttl}</span>`;
          }
          if (record.priority !== void 0) {
            html += `<span><strong>优先级:</strong> ${record.priority}</span>`;
          }
          if (record.class) {
            html += `<span><strong>类别:</strong> ${record.class}</span>`;
          }
          html += `
                </div>
            </div>
`;
        });
        html += `
        </div>
    </div>
`;
      });
    } else {
      html += `
    <div class="summary">
        <h2>导出数据</h2>
        <pre style="background: #f8fafc; padding: 20px; border-radius: 8px; overflow-x: auto;">${JSON.stringify(data, null, 2)}</pre>
    </div>
`;
    }
    if (includeMetadata) {
      const metadata = this.getMetadata("DNS查询工具");
      html += `
    <div class="metadata">
        <h3>导出信息</h3>
        <p><strong>工具：</strong>${metadata.tool}</p>
        <p><strong>导出时间：</strong>${new Date(metadata.timestamp).toLocaleString("zh-CN")}</p>
        <p><strong>版本：</strong>${metadata.version}</p>
    </div>
`;
    }
    html += `
</body>
</html>
`;
    return html;
  }
  static downloadFile(content, filename, mimeType) {
    if (mimeType === "text/html" && filename.includes(".html")) {
      const newWindow = window.open("", "_blank");
      if (newWindow) {
        newWindow.document.write(content);
        newWindow.document.close();
        setTimeout(() => {
          newWindow.print();
        }, 500);
      }
      return;
    }
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
}
class ToolExporter {
  /**
   * DNS 查询结果导出
   */
  static exportDNSResults(records, domain, options) {
    const data = {
      domain,
      records: records.map((record) => ({
        type: record.type,
        name: record.name,
        value: record.value,
        ttl: record.ttl,
        class: record.class
      }))
    };
    const finalOptions = {
      ...options,
      filename: `dns_lookup_${domain}`
    };
    DataExporter.export(data, finalOptions);
  }
  /**
   * WHOIS 查询结果导出
   */
  static exportWhoisResults(result, domain, options) {
    const data = {
      domain,
      result: {
        domainName: result.domainName,
        registrar: result.registrar,
        creationDate: result.creationDate,
        expirationDate: result.expirationDate,
        updatedDate: result.updatedDate,
        nameServers: result.nameServers,
        status: result.status,
        registrant: result.registrant,
        dnssec: result.dnssec
      }
    };
    const finalOptions = {
      ...options,
      filename: `whois_lookup_${domain}`
    };
    DataExporter.export(data, finalOptions);
  }
  /**
   * 通用工具结果导出
   */
  static exportToolResults(toolName, data, options) {
    const finalOptions = {
      ...options,
      filename: `${toolName}_${Date.now()}`
    };
    DataExporter.export(data, finalOptions);
  }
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
