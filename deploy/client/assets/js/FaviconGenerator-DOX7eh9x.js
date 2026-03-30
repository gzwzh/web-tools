import { f as createLucideIcon, r as reactExports, j as jsxRuntimeExports, I as Image } from './index-DirPq9Ya.js';
import { L as LazyImage } from './LazyImage-DL_Xf3N4.js';
import { u as useToolHistory, F as FavoriteButton } from './FavoriteButton-DgAilVq2.js';
import { T as Trash2 } from './trash-2-edxVknDI.js';
import { D as Download } from './download-DSZs-me0.js';

/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */


const __iconNode = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
];
const Upload = createLucideIcon("upload", __iconNode);

function FaviconGenerator() {
  const [image, setImage] = reactExports.useState(null);
  const [sizes] = reactExports.useState([16, 32, 48, 64, 128, 256]);
  const [selectedSizes, setSelectedSizes] = reactExports.useState([16, 32, 48]);
  const [bgColor, setBgColor] = reactExports.useState("#ffffff");
  const [transparent, setTransparent] = reactExports.useState(true);
  const [removeBackground, setRemoveBackground] = reactExports.useState(false);
  const [bgColorToRemove, setBgColorToRemove] = reactExports.useState("#f0f0f0");
  const [tolerance, setTolerance] = reactExports.useState(30);
  const [isDragging, setIsDragging] = reactExports.useState(false);
  const [previewUrls, setPreviewUrls] = reactExports.useState({});
  const fileInputRef = reactExports.useRef(null);
  const canvasRef = reactExports.useRef(null);
  const dropZoneRef = reactExports.useRef(null);
  const { recordToolUsage } = useToolHistory();
  reactExports.useEffect(() => {
    recordToolUsage("favicon-generator", "Favicon图标生成", "图片处理");
  }, [recordToolUsage]);
  reactExports.useEffect(() => {
    if (!image) {
      setPreviewUrls({});
      return;
    }
    const generatePreviews = async () => {
      const newPreviewUrls = {};
      for (const size of selectedSizes) {
        const dataUrl = await generateFavicon(size);
        newPreviewUrls[size] = dataUrl;
      }
      setPreviewUrls(newPreviewUrls);
    };
    generatePreviews();
  }, [image, bgColor, transparent, selectedSizes, removeBackground, bgColorToRemove, tolerance]);
  reactExports.useEffect(() => {
    const dropZone = dropZoneRef.current;
    if (!dropZone) return;
    const handleDragOver = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.dataTransfer) {
        e.dataTransfer.dropEffect = "copy";
      }
    };
    const handleDragEnter = (e) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(true);
    };
    const handleDragLeave = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (!dropZone.contains(e.relatedTarget)) {
        setIsDragging(false);
      }
    };
    const handleDrop = (e) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);
      const files = e.dataTransfer?.files;
      if (files && files.length > 0) {
        const file = files[0];
        if (file.type.startsWith("image/")) {
          const reader = new FileReader();
          reader.onload = (event) => {
            setImage(event.target?.result);
          };
          reader.readAsDataURL(file);
        } else {
          alert("请上传图片文件");
        }
      }
    };
    dropZone.addEventListener("dragover", handleDragOver);
    dropZone.addEventListener("dragenter", handleDragEnter);
    dropZone.addEventListener("dragleave", handleDragLeave);
    dropZone.addEventListener("drop", handleDrop);
    return () => {
      dropZone.removeEventListener("dragover", handleDragOver);
      dropZone.removeEventListener("dragenter", handleDragEnter);
      dropZone.removeEventListener("dragleave", handleDragLeave);
      dropZone.removeEventListener("drop", handleDrop);
    };
  }, [image]);
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (event) => {
          setImage(event.target?.result);
        };
        reader.readAsDataURL(file);
      } else {
        alert("请上传图片文件");
      }
    }
  };
  const toggleSize = (size) => {
    if (selectedSizes.includes(size)) {
      setSelectedSizes(selectedSizes.filter((s) => s !== size));
    } else {
      setSelectedSizes([...selectedSizes, size].sort((a, b) => a - b));
    }
  };
  const removeColorBackground = (sourceCanvas) => {
    const canvas = document.createElement("canvas");
    canvas.width = sourceCanvas.width;
    canvas.height = sourceCanvas.height;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(sourceCanvas, 0, 0);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    const hexColor = bgColorToRemove.replace("#", "");
    const targetR = parseInt(hexColor.substr(0, 2), 16);
    const targetG = parseInt(hexColor.substr(2, 2), 16);
    const targetB = parseInt(hexColor.substr(4, 2), 16);
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const diff = Math.abs(r - targetR) + Math.abs(g - targetG) + Math.abs(b - targetB);
      if (diff <= tolerance) {
        data[i + 3] = 0;
      }
    }
    ctx.putImageData(imageData, 0, 0);
    return canvas;
  };
  const generateFavicon = async (size) => {
    return new Promise((resolve, reject) => {
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d", {
        alpha: true,
        willReadFrequently: false
      });
      const img = new window.Image();
      img.onload = () => {
        const tempCanvas = document.createElement("canvas");
        tempCanvas.width = size;
        tempCanvas.height = size;
        const tempCtx = tempCanvas.getContext("2d", { alpha: true });
        const scale = Math.min(size / img.width, size / img.height);
        const width = img.width * scale;
        const height = img.height * scale;
        const x = (size - width) / 2;
        const y = (size - height) / 2;
        tempCtx.drawImage(img, x, y, width, height);
        let processedCanvas = tempCanvas;
        if (removeBackground) {
          processedCanvas = removeColorBackground(tempCanvas);
        }
        if (!transparent) {
          ctx.fillStyle = bgColor;
          ctx.fillRect(0, 0, size, size);
        }
        ctx.drawImage(processedCanvas, 0, 0);
        resolve(canvas.toDataURL("image/png"));
      };
      img.onerror = () => {
        reject(new Error("Failed to load image"));
      };
      img.src = image;
    });
  };
  const downloadFavicon = async (size) => {
    if (!image) return;
    try {
      const dataUrl = await generateFavicon(size);
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = `favicon-${size}x${size}.png`;
      a.click();
      if (transparent) {
        console.log(`Generated ${size}x${size} with transparent background`);
      } else {
        console.log(`Generated ${size}x${size} with background color: ${bgColor}`);
      }
    } catch (error) {
      console.error("Failed to generate favicon:", error);
      alert("生成图标失败，请重试");
    }
  };
  const downloadAll = async () => {
    if (!image) return;
    for (const size of selectedSizes) {
      await downloadFavicon(size);
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  };
  const downloadIco = async () => {
    if (!image) return;
    const images = [];
    for (const size of selectedSizes) {
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d", {
        alpha: true,
        willReadFrequently: false
      });
      await new Promise((resolve) => {
        const img = new window.Image();
        img.onload = () => {
          const tempCanvas = document.createElement("canvas");
          tempCanvas.width = size;
          tempCanvas.height = size;
          const tempCtx = tempCanvas.getContext("2d", { alpha: true });
          const scale = Math.min(size / img.width, size / img.height);
          const width = img.width * scale;
          const height = img.height * scale;
          const x = (size - width) / 2;
          const y = (size - height) / 2;
          tempCtx.drawImage(img, x, y, width, height);
          let processedCanvas = tempCanvas;
          if (removeBackground) {
            processedCanvas = removeColorBackground(tempCanvas);
          }
          if (!transparent) {
            ctx.fillStyle = bgColor;
            ctx.fillRect(0, 0, size, size);
          }
          ctx.drawImage(processedCanvas, 0, 0);
          resolve();
        };
        img.src = image;
      });
      const pngDataUrl = canvas.toDataURL("image/png");
      const pngBase64 = pngDataUrl.split(",")[1];
      const pngBinary = atob(pngBase64);
      const pngData = new Uint8Array(pngBinary.length);
      for (let i = 0; i < pngBinary.length; i++) {
        pngData[i] = pngBinary.charCodeAt(i);
      }
      images.push({ size, data: pngData });
    }
    const headerSize = 6;
    const dirEntrySize = 16;
    const numImages = images.length;
    let totalSize = headerSize + dirEntrySize * numImages;
    const imageOffsets = [];
    for (const img of images) {
      imageOffsets.push(totalSize);
      totalSize += img.data.length;
    }
    const icoBuffer = new ArrayBuffer(totalSize);
    const view = new DataView(icoBuffer);
    const uint8View = new Uint8Array(icoBuffer);
    view.setUint16(0, 0, true);
    view.setUint16(2, 1, true);
    view.setUint16(4, numImages, true);
    let offset = headerSize;
    for (let i = 0; i < images.length; i++) {
      const img = images[i];
      view.setUint8(offset, img.size < 256 ? img.size : 0);
      view.setUint8(offset + 1, img.size < 256 ? img.size : 0);
      view.setUint8(offset + 2, 0);
      view.setUint8(offset + 3, 0);
      view.setUint16(offset + 4, 1, true);
      view.setUint16(offset + 6, 32, true);
      view.setUint32(offset + 8, img.data.length, true);
      view.setUint32(offset + 12, imageOffsets[i], true);
      offset += dirEntrySize;
    }
    for (let i = 0; i < images.length; i++) {
      uint8View.set(images[i].data, imageOffsets[i]);
    }
    const blob = new Blob([icoBuffer], { type: "image/x-icon" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "favicon.ico";
    a.click();
    URL.revokeObjectURL(url);
  };
  const clearImage = () => {
    setImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-fuchsia-400 to-fuchsia-600 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "w-8 h-8 text-white" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "在线Favicon图标生成" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "将图片转换为网站Favicon图标" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        FavoriteButton,
        {
          toolId: "favicon-generator",
          size: "md",
          variant: "outline",
          showLabel: false
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-gray-800 mb-4", children: "上传图片" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              ref: fileInputRef,
              type: "file",
              accept: "image/*",
              onChange: handleFileChange,
              className: "hidden",
              "aria-label": "上传图片文件"
            }
          ),
          !image ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              ref: dropZoneRef,
              onClick: () => fileInputRef.current?.click(),
              className: `border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-colors ${isDragging ? "border-fuchsia-500 bg-fuchsia-50" : "border-gray-300 hover:border-fuchsia-500 hover:bg-fuchsia-50"}`,
              role: "button",
              tabIndex: 0,
              onKeyDown: (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              },
              "aria-label": "点击上传图片，支持 PNG、JPG、SVG 等格式",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: `w-12 h-12 mx-auto mb-4 ${isDragging ? "text-fuchsia-500" : "text-gray-400"}` }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: isDragging ? "text-fuchsia-600" : "text-gray-600", children: isDragging ? "松开鼠标上传图片" : "点击或拖拽上传图片" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-400 text-sm mt-2", children: "支持 PNG、JPG、SVG 等格式" })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LazyImage, { src: image, alt: "preview", className: "w-full h-64 object-contain bg-gray-100 rounded-lg" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: clearImage,
                className: "absolute top-2 right-2 p-2 bg-red-500 text-white rounded-lg hover:bg-red-600",
                "aria-label": "清空图片",
                title: "清空图片 (Ctrl+L)",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-gray-800 mb-4", children: "设置" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 text-sm text-gray-700", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: removeBackground,
                    onChange: (e) => setRemoveBackground(e.target.checked),
                    className: "rounded",
                    "aria-label": "移除图片背景色"
                  }
                ),
                "移除图片背景色"
              ] }),
              removeBackground && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 ml-6 space-y-3 p-3 bg-blue-50 rounded-lg border border-blue-100", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-xs font-medium text-gray-700 mb-1", children: "要移除的颜色" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        type: "color",
                        value: bgColorToRemove,
                        onChange: (e) => setBgColorToRemove(e.target.value),
                        className: "w-8 h-8 rounded cursor-pointer",
                        "aria-label": "选择要移除的背景颜色"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        type: "text",
                        value: bgColorToRemove,
                        onChange: (e) => setBgColorToRemove(e.target.value),
                        className: "flex-1 px-2 py-1 text-sm border border-gray-200 rounded",
                        "aria-label": "要移除的背景颜色值",
                        placeholder: "#f0f0f0"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block text-xs font-medium text-gray-700 mb-1", children: [
                    "容差值: ",
                    tolerance
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      type: "range",
                      min: "0",
                      max: "100",
                      value: tolerance,
                      onChange: (e) => setTolerance(Number(e.target.value)),
                      className: "w-full",
                      "aria-label": "颜色容差值"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-gray-500 mt-1", children: "容差越大，移除的颜色范围越广" })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 text-sm text-gray-700", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: transparent,
                    onChange: (e) => setTransparent(e.target.checked),
                    className: "rounded",
                    "aria-label": "透明背景"
                  }
                ),
                "透明背景"
              ] }),
              transparent && !removeBackground && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-amber-600 mt-1 ml-6", children: '⚠️ 注意：如果原图本身有背景色，请勾选"移除图片背景色"' })
            ] }),
            !transparent && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "背景颜色" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "color",
                    value: bgColor,
                    onChange: (e) => setBgColor(e.target.value),
                    className: "w-10 h-10 rounded cursor-pointer",
                    "aria-label": "选择背景颜色"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "text",
                    value: bgColor,
                    onChange: (e) => setBgColor(e.target.value),
                    className: "flex-1 px-3 py-2 border border-gray-200 rounded-lg",
                    "aria-label": "背景颜色值",
                    placeholder: "#ffffff"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "选择尺寸" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: sizes.map((size) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  onClick: () => toggleSize(size),
                  className: `px-3 py-1.5 rounded-lg text-sm transition-colors ${selectedSizes.includes(size) ? "bg-fuchsia-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`,
                  "aria-label": `${size}x${size}像素尺寸${selectedSizes.includes(size) ? "（已选中）" : ""}`,
                  title: `切换${size}x${size}尺寸（Alt+${sizes.indexOf(size) + 1}）`,
                  children: [
                    size,
                    "x",
                    size
                  ]
                },
                size
              )) })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-gray-800 mb-4", children: "预览" }),
          image ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-4", children: selectedSizes.map((size) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "mx-auto mb-2 rounded-lg flex items-center justify-center",
                style: {
                  width: Math.min(size, 64),
                  height: Math.min(size, 64),
                  backgroundColor: transparent ? "transparent" : bgColor,
                  backgroundImage: transparent ? "linear-gradient(45deg, #ccc 25%, transparent 25%), linear-gradient(-45deg, #ccc 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ccc 75%), linear-gradient(-45deg, transparent 75%, #ccc 75%)" : "none",
                  backgroundSize: transparent ? "10px 10px" : "auto",
                  backgroundPosition: transparent ? "0 0, 0 5px, 5px -5px, -5px 0px" : "auto"
                },
                children: previewUrls[size] ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: previewUrls[size],
                    alt: `${size}x${size}`,
                    className: "object-contain w-full h-full"
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center text-gray-400 text-xs", children: "生成中..." })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-gray-500", children: [
              size,
              "x",
              size
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: () => downloadFavicon(size),
                className: "mt-1 text-xs text-fuchsia-600 hover:text-fuchsia-700",
                "aria-label": `下载${size}x${size}像素图标`,
                title: `下载${size}x${size}像素图标`,
                children: "下载"
              }
            )
          ] }, size)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center py-12 text-gray-400", children: "请先上传图片" })
        ] }),
        image && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-gray-800 mb-4", children: "下载" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: downloadAll,
                className: "w-full py-3 bg-gradient-to-r from-fuchsia-500 to-fuchsia-600 text-white rounded-lg hover:from-fuchsia-600 hover:to-fuchsia-700 transition-colors flex items-center justify-center gap-2",
                "aria-label": "下载所有尺寸PNG文件",
                title: "下载所有尺寸PNG文件 (Ctrl+Enter)",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-5 h-5" }),
                  "下载所有尺寸 (PNG)"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: downloadIco,
                className: "w-full py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2",
                "aria-label": "下载favicon.ico文件",
                title: "下载favicon.ico文件 (Alt+I)",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-5 h-5" }),
                  "下载 favicon.ico"
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-fuchsia-50 rounded-xl p-6 border border-fuchsia-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-fuchsia-800 mb-2", children: "使用说明" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "text-fuchsia-700 text-sm leading-relaxed space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
              "• ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "移除背景色" }),
              "：可以去除图片中的纯色背景（如灰色、白色等）"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
              "• ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "容差值" }),
              "：调整容差可以移除相似的颜色，适合渐变背景"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 16x16: 浏览器标签页图标" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 32x32: 任务栏快捷方式" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 48x48: Windows 网站快捷方式" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• 将生成的图标放在网站根目录" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("canvas", { ref: canvasRef, className: "hidden" })
  ] });
}

export { FaviconGenerator as default };
