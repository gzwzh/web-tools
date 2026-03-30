import { r as reactExports, j as jsxRuntimeExports } from './index-C_cpwEMl.js';

function useAsync(asyncFunction, immediate = false) {
  const [data, setData] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  const abortControllerRef = reactExports.useRef(null);
  const execute = reactExports.useCallback(async (...args) => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();
    setLoading(true);
    setError(null);
    try {
      const result = await asyncFunction(...args, { signal: abortControllerRef.current.signal });
      setData(result);
      return result;
    } catch (err) {
      if (err.name === "AbortError") {
        return null;
      }
      const errorMessage = err.message || "操作失败";
      setError(errorMessage);
      return null;
    } finally {
      setLoading(false);
    }
  }, [asyncFunction]);
  const reset = reactExports.useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setData(null);
    setLoading(false);
    setError(null);
  }, []);
  const cleanup = reactExports.useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  }, []);
  reactExports.useState(() => {
    return cleanup;
  });
  if (immediate && !loading && !error && !data) {
    execute();
  }
  return {
    data,
    loading,
    error,
    execute,
    reset,
    setData,
    setError
  };
}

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

export { ExportFormatSelector as E, ToolExporter as T, useAsync as u };
