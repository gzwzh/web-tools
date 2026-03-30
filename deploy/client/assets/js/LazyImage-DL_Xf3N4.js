import { r as reactExports, j as jsxRuntimeExports } from './index-DirPq9Ya.js';

const LazyImage = ({
  src,
  alt,
  className = "",
  placeholder = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNzUgMTI1SDE2MFYxNDBIMTc1VjEyNVoiIGZpbGw9IiM5Q0EzQUYiLz4KPHA+dGggZD0iTTI0MCAxMjVIMjI1VjE0MEgyNDBWMTI1WiIgZmlsbD0iIzlDQTNBRiIvPgo8cGF0aCBkPSJNMTc1IDE2MEgxNjBWMTc1SDE3NVYxNjBaIiBmaWxsPSIjOUNBM0FGIi8+CjxwYXRoIGQ9Ik0yNDAgMTYwSDIyNVYxNzVIMjQwVjE2MFoiIGZpbGw9IiM5Q0EzQUYiLz4KPC9zdmc+",
  threshold = 0.1,
  rootMargin = "50px",
  onError,
  onLoad
}) => {
  const [imageSrc, setImageSrc] = reactExports.useState(placeholder);
  const [imageRef, setImageRef] = reactExports.useState(null);
  const observerRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!imageRef) return;
    if (observerRef.current) {
      observerRef.current.disconnect();
    }
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = new Image();
            img.src = src;
            img.onload = () => {
              setImageSrc(src);
              if (onLoad) {
                const event = {
                  target: img,
                  currentTarget: img,
                  preventDefault: () => {
                  },
                  stopPropagation: () => {
                  },
                  nativeEvent: new Event("load"),
                  bubbles: false,
                  cancelable: false,
                  defaultPrevented: false,
                  eventPhase: 0,
                  isTrusted: true,
                  timeStamp: Date.now(),
                  type: "load"
                };
                onLoad(event);
              }
            };
            img.onerror = () => {
              console.error(`Failed to load image: ${src}`);
              if (onError) {
                const event = {
                  target: img,
                  currentTarget: img,
                  preventDefault: () => {
                  },
                  stopPropagation: () => {
                  },
                  nativeEvent: new Event("error"),
                  bubbles: false,
                  cancelable: false,
                  defaultPrevented: false,
                  eventPhase: 0,
                  isTrusted: true,
                  timeStamp: Date.now(),
                  type: "error"
                };
                onError(event);
              }
            };
            if (observerRef.current) {
              observerRef.current.disconnect();
            }
          }
        });
      },
      {
        threshold,
        rootMargin
      }
    );
    if (observerRef.current) {
      observerRef.current.observe(imageRef);
    }
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [imageRef, src, threshold, rootMargin]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "img",
    {
      ref: setImageRef,
      src: imageSrc,
      alt,
      className: `lazy-image ${className}`,
      loading: "lazy",
      style: {
        transition: "opacity 0.3s ease-in-out",
        opacity: imageSrc === placeholder ? 0.7 : 1
      },
      onError,
      onLoad
    }
  );
};

export { LazyImage as L };
