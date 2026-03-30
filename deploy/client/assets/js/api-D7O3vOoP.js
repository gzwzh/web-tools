const isElectron = typeof window !== "undefined" && (window.process?.type === "renderer" || window.navigator.userAgent.includes("Electron"));
const API_BASE_URL = isElectron ? "http://localhost:3002" : "";
console.log("[Config] Environment:", isElectron ? "Electron" : "Web");
console.log("[Config] API Base URL:", API_BASE_URL);

export { API_BASE_URL as A };
