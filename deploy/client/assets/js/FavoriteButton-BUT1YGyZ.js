import { s as React, j as jsxRuntimeExports } from './index-DPnHtOoh.js';

class ToolHistoryManager {
  maxHistoryItems;
  storageKey;
  onHistoryUpdate;
  history = [];
  constructor(options = {}) {
    this.maxHistoryItems = options.maxHistoryItems || 100;
    this.storageKey = options.storageKey || "tool_usage_history";
    this.onHistoryUpdate = options.onHistoryUpdate;
    this.loadHistory();
  }
  loadHistory() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        this.history = JSON.parse(stored);
      }
    } catch (error) {
      console.warn("Failed to load tool history:", error);
      this.history = [];
    }
  }
  saveHistory() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.history));
      this.onHistoryUpdate?.(this.history);
    } catch (error) {
      console.warn("Failed to save tool history:", error);
    }
  }
  recordToolUsage(toolId, toolName, toolCategory, parameters, results) {
    const now = Date.now();
    const existingRecord = this.history.find((record) => record.toolId === toolId);
    if (existingRecord) {
      existingRecord.usageCount++;
      existingRecord.lastUsed = now;
      existingRecord.parameters = parameters;
      existingRecord.results = results;
    } else {
      const newRecord = {
        id: `${toolId}-${now}`,
        toolId,
        toolName,
        toolCategory,
        timestamp: now,
        usageCount: 1,
        lastUsed: now,
        parameters,
        results,
        favorite: false
      };
      this.history.unshift(newRecord);
    }
    this.history.sort((a, b) => b.lastUsed - a.lastUsed);
    if (this.history.length > this.maxHistoryItems) {
      this.history = this.history.slice(0, this.maxHistoryItems);
    }
    this.saveHistory();
  }
  getHistory(limit) {
    const history = [...this.history];
    return limit ? history.slice(0, limit) : history;
  }
  getFavorites() {
    return this.history.filter((record) => record.favorite);
  }
  getRecentTools(limit = 10) {
    return this.history.slice(0, limit);
  }
  getMostUsedTools(limit = 10) {
    return [...this.history].sort((a, b) => b.usageCount - a.usageCount).slice(0, limit);
  }
  toggleFavorite(toolId) {
    const record = this.history.find((record2) => record2.toolId === toolId);
    if (record) {
      record.favorite = !record.favorite;
      this.saveHistory();
      return record.favorite;
    }
    return false;
  }
  isFavorite(toolId) {
    const record = this.history.find((record2) => record2.toolId === toolId);
    return record?.favorite || false;
  }
  clearHistory() {
    this.history = [];
    this.saveHistory();
  }
  removeTool(toolId) {
    this.history = this.history.filter((record) => record.toolId !== toolId);
    this.saveHistory();
  }
  searchHistory(query) {
    const lowercaseQuery = query.toLowerCase();
    return this.history.filter(
      (record) => record.toolName.toLowerCase().includes(lowercaseQuery) || record.toolCategory.toLowerCase().includes(lowercaseQuery) || record.toolId.toLowerCase().includes(lowercaseQuery)
    );
  }
  getUsageStats() {
    const favorites = this.getFavorites();
    const mostUsed = this.getMostUsedTools(1)[0];
    const recentlyUsed = this.getRecentTools(1)[0];
    return {
      totalToolsUsed: this.history.length,
      totalUsageCount: this.history.reduce((sum, record) => sum + record.usageCount, 0),
      mostUsedTool: mostUsed,
      recentlyUsedTool: recentlyUsed,
      favoriteCount: favorites.length
    };
  }
}
let globalHistoryManager = null;
function getToolHistoryManager(options) {
  if (!globalHistoryManager) {
    globalHistoryManager = new ToolHistoryManager(options);
  }
  return globalHistoryManager;
}

function useToolHistory() {
  const [history, setHistory] = React.useState([]);
  const [favorites, setFavorites] = React.useState([]);
  const [recentTools, setRecentTools] = React.useState([]);
  const [mostUsedTools, setMostUsedTools] = React.useState([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const [usageStats, setUsageStats] = React.useState({
    totalToolsUsed: 0,
    totalUsageCount: 0,
    favoriteCount: 0
  });
  const manager = React.useRef(getToolHistoryManager({
    onHistoryUpdate: (updatedHistory) => {
      setHistory(updatedHistory);
      setFavorites(updatedHistory.filter((record) => record.favorite));
      setRecentTools(updatedHistory.slice(0, 10));
      setMostUsedTools([...updatedHistory].sort((a, b) => b.usageCount - a.usageCount).slice(0, 10));
      const stats = getToolHistoryManager().getUsageStats();
      setUsageStats(stats);
    }
  })).current;
  React.useEffect(() => {
    try {
      setIsLoading(true);
      const currentHistory = manager.getHistory();
      setHistory(currentHistory);
      setFavorites(currentHistory.filter((record) => record.favorite));
      setRecentTools(currentHistory.slice(0, 10));
      setMostUsedTools([...currentHistory].sort((a, b) => b.usageCount - a.usageCount).slice(0, 10));
      const stats = manager.getUsageStats();
      setUsageStats(stats);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load history");
    } finally {
      setIsLoading(false);
    }
  }, []);
  const recordToolUsage = React.useCallback((toolId, toolName, toolCategory, parameters, results) => {
    try {
      manager.recordToolUsage(toolId, toolName, toolCategory, parameters, results);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to record tool usage");
    }
  }, [manager]);
  const toggleFavorite = React.useCallback(async (toolId) => {
    try {
      return manager.toggleFavorite(toolId);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to toggle favorite");
      return false;
    }
  }, [manager]);
  const isFavorite = React.useCallback((toolId) => {
    return manager.isFavorite(toolId);
  }, [manager]);
  const searchHistory = React.useCallback((query) => {
    return manager.searchHistory(query);
  }, [manager]);
  const clearHistory = React.useCallback(async () => {
    try {
      manager.clearHistory();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to clear history");
    }
  }, [manager]);
  const removeTool = React.useCallback(async (toolId) => {
    try {
      manager.removeTool(toolId);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to remove tool");
    }
  }, [manager]);
  const refreshHistory = React.useCallback(() => {
    try {
      const currentHistory = manager.getHistory();
      setHistory(currentHistory);
      setFavorites(currentHistory.filter((record) => record.favorite));
      setRecentTools(currentHistory.slice(0, 10));
      setMostUsedTools([...currentHistory].sort((a, b) => b.usageCount - a.usageCount).slice(0, 10));
      const stats = manager.getUsageStats();
      setUsageStats(stats);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to refresh history");
    }
  }, [manager]);
  return {
    history,
    favorites,
    recentTools,
    mostUsedTools,
    isLoading,
    error,
    recordToolUsage,
    toggleFavorite,
    isFavorite,
    searchHistory,
    clearHistory,
    removeTool,
    refreshHistory,
    usageStats
  };
}
function useToolFavorite(toolId) {
  const { favorites, toggleFavorite } = useToolHistory();
  const [favoriteStatus, setFavoriteStatus] = React.useState(false);
  React.useEffect(() => {
    setFavoriteStatus(favorites.some((fav) => fav.toolId === toolId));
  }, [toolId, favorites]);
  const handleToggle = React.useCallback(async () => {
    const newStatus = await toggleFavorite(toolId);
    setFavoriteStatus(newStatus);
    return newStatus;
  }, [toolId, toggleFavorite]);
  return {
    isFavorite: favoriteStatus,
    toggleFavorite: handleToggle
  };
}

const FavoriteButton = ({
  toolId,
  size = "md",
  variant = "outline",
  showLabel = false,
  className = "",
  onToggle
}) => {
  const { isFavorite, toggleFavorite } = useToolFavorite(toolId);
  const [isLoading, setIsLoading] = React.useState(false);
  const handleToggle = async () => {
    setIsLoading(true);
    try {
      const newStatus = await toggleFavorite();
      onToggle?.(newStatus);
    } catch (error) {
      console.error("Failed to toggle favorite:", error);
    } finally {
      setIsLoading(false);
    }
  };
  const getSizeClasses = () => {
    switch (size) {
      case "sm":
        return "p-1.5 text-sm";
      case "lg":
        return "p-3 text-lg";
      default:
        return "p-2 text-base";
    }
  };
  const getVariantClasses = () => {
    switch (variant) {
      case "solid":
        return isFavorite ? "bg-yellow-500 text-white border-yellow-500 hover:bg-yellow-600 hover:border-yellow-600" : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50 hover:border-gray-400";
      case "ghost":
        return isFavorite ? "text-yellow-500 hover:bg-yellow-50" : "text-gray-400 hover:text-yellow-500 hover:bg-gray-50";
      default:
        return isFavorite ? "text-yellow-600 border-yellow-300 hover:bg-yellow-50 hover:border-yellow-400" : "text-gray-600 border-gray-300 hover:bg-gray-50 hover:border-gray-400";
    }
  };
  const getIconSize = () => {
    switch (size) {
      case "sm":
        return "w-4 h-4";
      case "lg":
        return "w-6 h-6";
      default:
        return "w-5 h-5";
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      onClick: handleToggle,
      disabled: isLoading,
      className: `inline-flex items-center justify-center border rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 ${getSizeClasses()} ${getVariantClasses()} ${isLoading ? "opacity-50 cursor-not-allowed" : ""} ${className}`,
      "aria-label": isFavorite ? "取消收藏" : "添加到收藏",
      title: isFavorite ? "取消收藏" : "添加到收藏",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "svg",
          {
            className: getIconSize(),
            fill: isFavorite ? "currentColor" : "none",
            stroke: "currentColor",
            viewBox: "0 0 24 24",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "path",
              {
                strokeLinecap: "round",
                strokeLinejoin: "round",
                strokeWidth: 2,
                d: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
              }
            )
          }
        ),
        showLabel && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 font-medium", children: isFavorite ? "已收藏" : "收藏" }),
        isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "svg",
          {
            className: "animate-spin ml-2 -mr-1 w-4 h-4",
            xmlns: "http://www.w3.org/2000/svg",
            fill: "none",
            viewBox: "0 0 24 24",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "circle",
                {
                  className: "opacity-25",
                  cx: "12",
                  cy: "12",
                  r: "10",
                  stroke: "currentColor",
                  strokeWidth: "4"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "path",
                {
                  className: "opacity-75",
                  fill: "currentColor",
                  d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                }
              )
            ]
          }
        )
      ]
    }
  );
};

export { FavoriteButton as F, useToolHistory as u };
