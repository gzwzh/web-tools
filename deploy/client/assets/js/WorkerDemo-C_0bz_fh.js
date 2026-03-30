import { f as createLucideIcon, r as reactExports, j as jsxRuntimeExports, X, A as Activity, R as RefreshCw } from './index-C_cpwEMl.js';
import { T as TriangleAlert } from './triangle-alert-CvCoV0ft.js';
import { P as Play } from './play-pYe4FLWa.js';
import { C as Clock } from './clock-bBDpcuEs.js';

/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */


const __iconNode = [
  ["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2", key: "1nb95v" }],
  ["line", { x1: "8", x2: "16", y1: "6", y2: "6", key: "x4nwl0" }],
  ["line", { x1: "16", x2: "16", y1: "14", y2: "18", key: "wjye3r" }],
  ["path", { d: "M16 10h.01", key: "1m94wz" }],
  ["path", { d: "M12 10h.01", key: "1nrarc" }],
  ["path", { d: "M8 10h.01", key: "19clt8" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }]
];
const Calculator = createLucideIcon("calculator", __iconNode);

function createWorkerFromCode(workerCode) {
  const fullCode = `
    ${workerCode}
    
    self.onmessage = async function(e) {
      const { id, type, payload } = e.data;
      try {
        const result = await workerHandler(payload);
        self.postMessage({
          id,
          type: type + '_SUCCESS',
          payload: result
        });
      } catch (error) {
        self.postMessage({
          id,
          type: type + '_ERROR',
          error: error.message || 'Unknown error'
        });
      }
    };
  `;
  const blob = new Blob([fullCode], { type: "application/javascript" });
  return new Worker(URL.createObjectURL(blob));
}
const mathWorkerCode = `
function calculateFactorial(n) {
  if (n < 0) throw new Error('阶乘不支持负数');
  if (n > 10000) throw new Error('数值过大，阶乘计算上限为 10000');
  if (n === 0 || n === 1) return 1;
  
  // 对于大数使用 BigInt
  if (n > 170) {
    let result = BigInt(1);
    for (let i = 2; i <= n; i++) {
      result *= BigInt(i);
    }
    return result.toString();
  }
  
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

function calculateFibonacci(n) {
  if (n < 0) throw new Error('斐波那契数列不支持负数');
  if (n > 10000) throw new Error('数值过大，斐波那契计算上限为 10000');
  if (n === 0) return 0;
  if (n === 1) return 1;
  
  // 对于大数使用 BigInt
  if (n > 78) {
    let a = BigInt(0), b = BigInt(1);
    for (let i = 2; i <= n; i++) {
      [a, b] = [b, a + b];
    }
    return b.toString();
  }
  
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) {
    [a, b] = [b, a + b];
  }
  return b;
}

function isPrime(n) {
  if (n > 1000000000) throw new Error('数值过大，质数判断上限为 10 亿');
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

function primeFactorization(n) {
  if (n > 1000000000) throw new Error('数值过大，质因数分解上限为 10 亿');
  if (n < 2) return [];
  const factors = [];
  let divisor = 2;
  while (divisor * divisor <= n) {
    while (n % divisor === 0) {
      factors.push(divisor);
      n = Math.floor(n / divisor);
    }
    divisor++;
  }
  if (n > 1) {
    factors.push(n);
  }
  return factors;
}

function workerHandler(data) {
  const startTime = performance.now();
  let result;
  
  switch (data.operation) {
    case 'factorial':
      result = calculateFactorial(data.value);
      break;
    case 'fibonacci':
      result = calculateFibonacci(data.value);
      break;
    case 'prime':
      result = isPrime(data.value);
      break;
    case 'factorization':
      result = primeFactorization(data.value);
      break;
    default:
      throw new Error('Unknown operation: ' + data.operation);
  }
  
  return {
    result: result,
    time: performance.now() - startTime
  };
}
`;
function useMathWorker$1() {
  const workerRef = reactExports.useRef(null);
  const pendingRequests = reactExports.useRef(/* @__PURE__ */ new Map());
  reactExports.useEffect(() => {
    workerRef.current = createWorkerFromCode(mathWorkerCode);
    workerRef.current.onmessage = (e) => {
      const { id, type, payload, error } = e.data;
      const request = pendingRequests.current.get(id);
      if (request) {
        if (type.endsWith("_SUCCESS")) {
          request.resolve(payload);
        } else if (type.endsWith("_ERROR")) {
          request.reject(new Error(error || "Worker error"));
        }
        pendingRequests.current.delete(id);
      }
    };
    workerRef.current.onerror = (error) => {
      console.error("Worker error:", error);
      pendingRequests.current.forEach((request) => {
        request.reject(new Error("Worker crashed"));
      });
      pendingRequests.current.clear();
    };
    return () => {
      if (workerRef.current) {
        workerRef.current.terminate();
      }
    };
  }, []);
  const execute = reactExports.useCallback(async (data) => {
    if (!workerRef.current) {
      throw new Error("Worker not initialized");
    }
    const id = Math.random().toString(36).substr(2, 9);
    const message = {
      id,
      type: "EXECUTE",
      payload: data
    };
    return new Promise((resolve, reject) => {
      pendingRequests.current.set(id, { resolve, reject });
      workerRef.current.postMessage(message);
    });
  }, []);
  const terminate = reactExports.useCallback(() => {
    if (workerRef.current) {
      workerRef.current.terminate();
      workerRef.current = null;
      pendingRequests.current.clear();
    }
  }, []);
  return { execute, terminate };
}

function useMathWorker() {
  return useMathWorker$1();
}

function WorkerDemo() {
  const [inputValue, setInputValue] = reactExports.useState("20");
  const [operation, setOperation] = reactExports.useState("factorial");
  const [result, setResult] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(false);
  const [mainThreadTime, setMainThreadTime] = reactExports.useState(null);
  const [errorModal, setErrorModal] = reactExports.useState({ show: false, message: "" });
  const mathWorker = useMathWorker();
  const showError = (message) => {
    setErrorModal({ show: true, message });
  };
  const handleWorkerCalculation = async () => {
    const num = parseInt(inputValue);
    if (isNaN(num) || num < 0) {
      showError("请输入有效的正整数");
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const startTime = performance.now();
      const workerResult = await mathWorker.execute({
        operation,
        value: num
      });
      const totalTime = performance.now() - startTime;
      setResult(workerResult);
      console.log(`Worker计算耗时: ${workerResult.time.toFixed(2)}ms`);
      console.log(`总耗时: ${totalTime.toFixed(2)}ms`);
    } catch (error) {
      console.error("Worker计算错误:", error);
      showError(error.message);
    } finally {
      setLoading(false);
    }
  };
  const handleMainThreadCalculation = () => {
    const num = parseInt(inputValue);
    if (isNaN(num) || num < 0) {
      showError("请输入有效的正整数");
      return;
    }
    setLoading(true);
    setMainThreadTime(null);
    setTimeout(() => {
      const startTime = performance.now();
      const endTime = performance.now();
      setMainThreadTime(endTime - startTime);
      setLoading(false);
      console.log(`主线程计算耗时: ${(endTime - startTime).toFixed(2)}ms`);
    }, 100);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-gray-50 py-8", children: [
    errorModal.show && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 bg-black/50 flex items-center justify-center z-50", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 max-w-md w-full mx-4 shadow-2xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 bg-red-100 rounded-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-5 h-5 text-red-500" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold text-gray-900", children: "提示" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-600 mb-6", children: errorModal.message }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          onClick: () => setErrorModal({ show: false, message: "" }),
          className: "w-full py-2.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" }),
            "关闭"
          ]
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-3xl font-bold text-gray-900 mb-2 flex items-center justify-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-8 h-8 text-blue-500" }),
          "Web Worker 性能演示"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-600", children: "对比 Web Worker 与主线程的计算性能" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Calculator, { className: "w-5 h-5" }),
            "计算设置"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "输入数值" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "number",
                  value: inputValue,
                  onChange: (e) => setInputValue(e.target.value),
                  className: "w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                  placeholder: "输入正整数",
                  min: "1",
                  max: "10000"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "计算类型" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "select",
                {
                  value: operation,
                  onChange: (e) => setOperation(e.target.value),
                  className: "w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "factorial", children: "阶乘 (n!)" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "fibonacci", children: "斐波那契数列" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "prime", children: "质数判断" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "factorization", children: "质因数分解" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  onClick: handleWorkerCalculation,
                  disabled: loading,
                  className: "w-full py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-4 h-4" }),
                    "Web Worker 计算"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  onClick: handleMainThreadCalculation,
                  disabled: loading,
                  className: "w-full py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-4 h-4" }),
                    "主线程计算"
                  ]
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-5 h-5" }),
            "性能对比"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            result && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 bg-blue-50 rounded-lg border border-blue-200", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-blue-800 mb-2", children: "Web Worker 结果" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-blue-700 space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "结果: " }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-xs bg-white p-2 rounded mt-1 max-h-32 overflow-auto break-all", children: (() => {
                    const r = result.result;
                    if (typeof r === "string" && r.length > 20) {
                      const len = r.length;
                      const first = r.slice(0, 6);
                      return `${first[0]}.${first.slice(1)} × 10^${len - 1}`;
                    }
                    if (typeof r === "number" && Math.abs(r) >= 1e10) {
                      return r.toExponential(5);
                    }
                    return JSON.stringify(r);
                  })() })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  "计算时间: ",
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono", children: [
                    result.time.toFixed(2),
                    "ms"
                  ] })
                ] })
              ] })
            ] }),
            mainThreadTime !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 bg-gray-50 rounded-lg border border-gray-200", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-gray-800 mb-2", children: "主线程结果" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-gray-700", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                "计算时间: ",
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono", children: [
                  mainThreadTime.toFixed(2),
                  "ms"
                ] })
              ] }) })
            ] }),
            loading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-500 mt-2", children: "计算中..." })
            ] }),
            !result && !mainThreadTime && !loading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-8 text-gray-500", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Calculator, { className: "w-12 h-12 mx-auto mb-2 opacity-50" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "点击上方按钮开始计算" })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-semibold text-gray-800 mb-4", children: "Web Worker 优势" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-4 text-sm text-gray-600", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-green-600 mb-2", children: "Web Worker 特点" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 在后台线程运行，不阻塞主线程" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 适合处理复杂计算任务" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 保持UI响应性" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 支持并行计算" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-orange-600 mb-2", children: "使用场景" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 大量数据处理" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 复杂算法计算" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 图像处理" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 加密解密操作" })
            ] })
          ] })
        ] })
      ] })
    ] })
  ] });
}

export { WorkerDemo as default };
