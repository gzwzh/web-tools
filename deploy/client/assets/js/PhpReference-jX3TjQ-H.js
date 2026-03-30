import { r as reactExports, j as jsxRuntimeExports, t as BookOpen, c as Search } from './index-BPGXzalj.js';
import { E as ExternalLink } from './external-link-CnTixXml.js';

const PHP_FUNCTIONS = [
  // 字符串函数
  { name: "strlen", desc: "获取字符串长度", syntax: "strlen(string $string): int", category: "字符串" },
  { name: "substr", desc: "返回字符串的子串", syntax: "substr(string $string, int $offset, ?int $length = null): string", category: "字符串" },
  { name: "strpos", desc: "查找字符串首次出现的位置", syntax: "strpos(string $haystack, string $needle, int $offset = 0): int|false", category: "字符串" },
  { name: "str_replace", desc: "子字符串替换", syntax: "str_replace(mixed $search, mixed $replace, mixed $subject): mixed", category: "字符串" },
  { name: "explode", desc: "使用一个字符串分割另一个字符串", syntax: "explode(string $separator, string $string, int $limit = PHP_INT_MAX): array", category: "字符串" },
  { name: "implode", desc: "将数组元素组合为字符串", syntax: "implode(string $separator, array $array): string", category: "字符串" },
  { name: "trim", desc: "去除字符串首尾空白字符", syntax: 'trim(string $string, string $characters = " \\n\\r\\t\\v\\x00"): string', category: "字符串" },
  { name: "strtolower", desc: "将字符串转化为小写", syntax: "strtolower(string $string): string", category: "字符串" },
  { name: "strtoupper", desc: "将字符串转化为大写", syntax: "strtoupper(string $string): string", category: "字符串" },
  { name: "sprintf", desc: "返回格式化字符串", syntax: "sprintf(string $format, mixed ...$values): string", category: "字符串" },
  { name: "preg_match", desc: "执行正则表达式匹配", syntax: "preg_match(string $pattern, string $subject, array &$matches = null): int|false", category: "字符串" },
  { name: "preg_replace", desc: "执行正则表达式搜索和替换", syntax: "preg_replace(mixed $pattern, mixed $replacement, mixed $subject): mixed", category: "字符串" },
  // 数组函数
  { name: "count", desc: "计算数组中的元素数目", syntax: "count(Countable|array $value, int $mode = COUNT_NORMAL): int", category: "数组" },
  { name: "array_push", desc: "将一个或多个元素压入数组末尾", syntax: "array_push(array &$array, mixed ...$values): int", category: "数组" },
  { name: "array_pop", desc: "弹出数组最后一个元素", syntax: "array_pop(array &$array): mixed", category: "数组" },
  { name: "array_merge", desc: "合并一个或多个数组", syntax: "array_merge(array ...$arrays): array", category: "数组" },
  { name: "array_keys", desc: "返回数组中所有的键名", syntax: "array_keys(array $array, mixed $filter_value, bool $strict = false): array", category: "数组" },
  { name: "array_values", desc: "返回数组中所有的值", syntax: "array_values(array $array): array", category: "数组" },
  { name: "in_array", desc: "检查数组中是否存在某个值", syntax: "in_array(mixed $needle, array $haystack, bool $strict = false): bool", category: "数组" },
  { name: "array_search", desc: "在数组中搜索给定的值", syntax: "array_search(mixed $needle, array $haystack, bool $strict = false): int|string|false", category: "数组" },
  { name: "array_map", desc: "为数组的每个元素应用回调函数", syntax: "array_map(?callable $callback, array $array, array ...$arrays): array", category: "数组" },
  { name: "array_filter", desc: "用回调函数过滤数组中的元素", syntax: "array_filter(array $array, ?callable $callback = null, int $mode = 0): array", category: "数组" },
  { name: "sort", desc: "对数组排序", syntax: "sort(array &$array, int $flags = SORT_REGULAR): bool", category: "数组" },
  { name: "usort", desc: "使用用户自定义的比较函数对数组排序", syntax: "usort(array &$array, callable $callback): bool", category: "数组" },
  // 文件函数
  { name: "file_get_contents", desc: "将整个文件读入一个字符串", syntax: "file_get_contents(string $filename, ...): string|false", category: "文件" },
  { name: "file_put_contents", desc: "将字符串写入文件", syntax: "file_put_contents(string $filename, mixed $data, int $flags = 0): int|false", category: "文件" },
  { name: "fopen", desc: "打开文件或者 URL", syntax: "fopen(string $filename, string $mode, ...): resource|false", category: "文件" },
  { name: "fclose", desc: "关闭一个已打开的文件指针", syntax: "fclose(resource $stream): bool", category: "文件" },
  { name: "fread", desc: "读取文件", syntax: "fread(resource $stream, int $length): string|false", category: "文件" },
  { name: "fwrite", desc: "写入文件", syntax: "fwrite(resource $stream, string $data, ?int $length = null): int|false", category: "文件" },
  { name: "file_exists", desc: "检查文件或目录是否存在", syntax: "file_exists(string $filename): bool", category: "文件" },
  { name: "is_file", desc: "判断给定文件名是否为一个正常的文件", syntax: "is_file(string $filename): bool", category: "文件" },
  { name: "unlink", desc: "删除文件", syntax: "unlink(string $filename, ?resource $context = null): bool", category: "文件" },
  { name: "mkdir", desc: "新建目录", syntax: "mkdir(string $directory, int $permissions = 0777, bool $recursive = false): bool", category: "文件" },
  // 日期时间函数
  { name: "date", desc: "格式化本地日期和时间", syntax: "date(string $format, ?int $timestamp = null): string", category: "日期时间" },
  { name: "time", desc: "返回当前的 Unix 时间戳", syntax: "time(): int", category: "日期时间" },
  { name: "strtotime", desc: "将任何英文文本的日期时间描述解析为时间戳", syntax: "strtotime(string $datetime, ?int $baseTimestamp = null): int|false", category: "日期时间" },
  { name: "mktime", desc: "取得一个日期的 Unix 时间戳", syntax: "mktime(int $hour, ?int $minute = null, ...): int|false", category: "日期时间" },
  { name: "date_create", desc: "创建一个 DateTime 对象", syntax: 'date_create(string $datetime = "now", ?DateTimeZone $timezone = null): DateTime|false', category: "日期时间" },
  // JSON函数
  { name: "json_encode", desc: "对变量进行 JSON 编码", syntax: "json_encode(mixed $value, int $flags = 0, int $depth = 512): string|false", category: "JSON" },
  { name: "json_decode", desc: "对 JSON 格式的字符串进行解码", syntax: "json_decode(string $json, ?bool $associative = null, int $depth = 512): mixed", category: "JSON" },
  // 数学函数
  { name: "abs", desc: "绝对值", syntax: "abs(int|float $num): int|float", category: "数学" },
  { name: "ceil", desc: "向上取整", syntax: "ceil(int|float $num): float", category: "数学" },
  { name: "floor", desc: "向下取整", syntax: "floor(int|float $num): float", category: "数学" },
  { name: "round", desc: "四舍五入", syntax: "round(int|float $num, int $precision = 0, int $mode = PHP_ROUND_HALF_UP): float", category: "数学" },
  { name: "max", desc: "找出最大值", syntax: "max(mixed $value, mixed ...$values): mixed", category: "数学" },
  { name: "min", desc: "找出最小值", syntax: "min(mixed $value, mixed ...$values): mixed", category: "数学" },
  { name: "rand", desc: "产生一个随机整数", syntax: "rand(int $min, int $max): int", category: "数学" },
  // 其他常用函数
  { name: "isset", desc: "检测变量是否已设置并且非 NULL", syntax: "isset(mixed $var, mixed ...$vars): bool", category: "变量" },
  { name: "empty", desc: "检查一个变量是否为空", syntax: "empty(mixed $var): bool", category: "变量" },
  { name: "var_dump", desc: "打印变量的相关信息", syntax: "var_dump(mixed $value, mixed ...$values): void", category: "变量" },
  { name: "print_r", desc: "以易于理解的格式打印变量", syntax: "print_r(mixed $value, bool $return = false): string|bool", category: "变量" },
  { name: "gettype", desc: "获取变量的类型", syntax: "gettype(mixed $value): string", category: "变量" },
  { name: "is_array", desc: "检测变量是否是数组", syntax: "is_array(mixed $value): bool", category: "变量" },
  { name: "is_string", desc: "检测变量是否是字符串", syntax: "is_string(mixed $value): bool", category: "变量" },
  { name: "is_numeric", desc: "检测变量是否为数字或数字字符串", syntax: "is_numeric(mixed $value): bool", category: "变量" }
];
const CATEGORIES = ["全部", "字符串", "数组", "文件", "日期时间", "JSON", "数学", "变量"];
function PhpReference() {
  const [search, setSearch] = reactExports.useState("");
  const [category, setCategory] = reactExports.useState("全部");
  const filteredFunctions = PHP_FUNCTIONS.filter((fn) => {
    const matchesSearch = search === "" || fn.name.toLowerCase().includes(search.toLowerCase()) || fn.desc.includes(search);
    const matchesCategory = category === "全部" || fn.category === category;
    return matchesSearch && matchesCategory;
  });
  const groupedFunctions = filteredFunctions.reduce((acc, fn) => {
    if (!acc[fn.category]) acc[fn.category] = [];
    acc[fn.category].push(fn);
    return acc;
  }, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-8 h-8 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "PHP函数参考表" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "PHP常用函数在线参考列表" })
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
            placeholder: "搜索函数名或描述...",
            className: "w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          }
        )
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 mt-4", children: CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => setCategory(cat),
          className: `px-4 py-2 rounded-lg font-medium transition-colors ${category === cat ? "bg-indigo-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`,
          children: cat
        },
        cat
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", children: Object.entries(groupedFunctions).map(([cat, functions]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 py-4 bg-gray-50 border-b border-gray-100", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold text-gray-800", children: [
        cat,
        "函数 (",
        functions.length,
        ")"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-gray-100", children: functions.map((fn) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 py-4 hover:bg-gray-50", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-start justify-between gap-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("code", { className: "text-indigo-600 font-semibold", children: [
            fn.name,
            "()"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: `https://www.php.net/manual/zh/function.${fn.name.replace(/_/g, "-")}.php`,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "text-gray-400 hover:text-indigo-500",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-4 h-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-600 text-sm mt-1", children: fn.desc }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "text-xs text-gray-500 mt-2 block font-mono bg-gray-100 px-2 py-1 rounded", children: fn.syntax })
      ] }) }) }, fn.name)) })
    ] }, cat)) }),
    filteredFunctions.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center py-12 text-gray-500", children: "没有找到匹配的函数" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 bg-indigo-50 rounded-xl p-6 border border-indigo-100", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-indigo-800 mb-2", children: "说明" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-indigo-700 text-sm", children: "点击函数名旁边的链接图标可以跳转到 PHP 官方文档查看详细说明。 本页面收录了 PHP 最常用的函数，完整函数列表请参考官方文档。" })
    ] })
  ] });
}

export { PhpReference as default };
