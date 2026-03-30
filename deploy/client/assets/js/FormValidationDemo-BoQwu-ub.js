import { f as createLucideIcon, r as reactExports, j as jsxRuntimeExports, S as Shield, M as Mail, G as Globe, U as User } from './index-DirPq9Ya.js';
import { q as quickValidations, F as FormValidator, s as sanitizers, c as commonRules } from './validation-WMojwNBP.js';
import { C as Calendar } from './calendar-BKcaJM_g.js';

/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */


const __iconNode$2 = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode$2);

/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */


const __iconNode$1 = [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
];
const MapPin = createLucideIcon("map-pin", __iconNode$1);

/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */


const __iconNode = [
  [
    "path",
    {
      d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
      key: "9njp5v"
    }
  ]
];
const Phone = createLucideIcon("phone", __iconNode);

function FormValidationDemo() {
  const [formData, setFormData] = reactExports.useState({
    username: "",
    email: "",
    phone: "",
    website: "",
    age: "",
    idCard: "",
    address: "",
    bio: ""
  });
  const [validationErrors, setValidationErrors] = reactExports.useState({});
  const [touchedFields, setTouchedFields] = reactExports.useState({});
  const [isSubmitted, setIsSubmitted] = reactExports.useState(false);
  const validationRules = {
    username: {
      required: true,
      minLength: 3,
      maxLength: 20,
      pattern: /^[a-zA-Z0-9_]+$/,
      message: "用户名只能包含字母、数字和下划线，长度3-20位"
    },
    email: {
      required: true,
      ...commonRules.email
    },
    phone: {
      required: true,
      pattern: /^1[3-9]\d{9}$/,
      message: "请输入有效的手机号码"
    },
    website: {
      required: false,
      ...commonRules.url
    },
    age: {
      required: true,
      custom: (value) => {
        const age = parseInt(value);
        if (isNaN(age) || age < 1 || age > 120) {
          return "年龄必须在1-120之间";
        }
        return null;
      }
    },
    idCard: {
      required: true,
      pattern: /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}[\dX]$/,
      message: "请输入有效的身份证号码"
    },
    address: {
      required: false,
      maxLength: 200,
      message: "地址长度不能超过200字符"
    },
    bio: {
      required: false,
      maxLength: 500,
      message: "个人简介长度不能超过500字符"
    }
  };
  const validator = new FormValidator(validationRules);
  const validateField = (fieldName, value) => {
    const validationResult = validator.validate({ [fieldName]: value });
    setValidationErrors((prev) => ({
      ...prev,
      [fieldName]: validationResult.errors[fieldName] || []
    }));
    return validationResult.errors[fieldName] || [];
  };
  const handleFieldBlur = (fieldName) => {
    setTouchedFields((prev) => ({ ...prev, [fieldName]: true }));
    validateField(fieldName, formData[fieldName]);
  };
  const handleInputChange = (fieldName, value) => {
    setFormData((prev) => ({ ...prev, [fieldName]: value }));
    if (touchedFields[fieldName]) {
      validateField(fieldName, value);
    }
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    const allFieldsTouched = Object.keys(formData).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setTouchedFields(allFieldsTouched);
    const validationResult = validator.validate(formData);
    setValidationErrors(validationResult.errors);
    if (validationResult.isValid) {
      const sanitizedData = {
        ...formData,
        username: sanitizers.trim(formData.username),
        email: sanitizers.toLowerCase(sanitizers.trim(formData.email)),
        website: formData.website ? sanitizers.normalizeUrl(formData.website) : "",
        address: sanitizers.trim(formData.address),
        bio: sanitizers.trim(formData.bio)
      };
      alert("表单验证通过！提交的数据：\n" + JSON.stringify(sanitizedData, null, 2));
    }
  };
  const getValidationStatus = (fieldName) => {
    const hasError = validationErrors[fieldName] && validationErrors[fieldName].length > 0;
    const isTouched = touchedFields[fieldName];
    const hasValue = formData[fieldName].length > 0;
    if (hasError) return "error";
    if (isTouched && hasValue && !hasError) return "success";
    return "default";
  };
  const getInputClassName = (fieldName) => {
    const status = getValidationStatus(fieldName);
    const baseClasses = "w-full pl-12 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors";
    switch (status) {
      case "error":
        return `${baseClasses} border-red-300 focus:ring-red-500 bg-red-50`;
      case "success":
        return `${baseClasses} border-green-300 focus:ring-green-500 bg-green-50`;
      default:
        return `${baseClasses} border-gray-200 focus:ring-blue-500`;
    }
  };
  const getFieldIcon = (fieldName) => {
    const status = getValidationStatus(fieldName);
    switch (status) {
      case "error":
        return "❌";
      case "success":
        return "✅";
      default:
        switch (fieldName) {
          case "username":
            return "👤";
          case "email":
            return "📧";
          case "phone":
            return "📱";
          case "website":
            return "🌐";
          case "age":
            return "🎂";
          case "idCard":
            return "🆔";
          case "address":
            return "📍";
          case "bio":
            return "📝";
          default:
            return "•";
        }
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-8 h-8 text-white" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "表单验证演示" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500", children: "展示完整的表单验证功能，包括实时验证、错误提示、数据清理等" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold text-gray-800 mb-4", children: "快速验证测试" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4 mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "邮箱验证" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              placeholder: "输入邮箱地址",
              onChange: (e) => {
                const isValid = quickValidations.isEmail(e.target.value);
                const resultEl = document.getElementById("email-test-result");
                if (resultEl) {
                  resultEl.textContent = isValid ? "✅ 有效" : "❌ 无效";
                  resultEl.className = isValid ? "text-green-600" : "text-red-600";
                }
              },
              className: "w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { id: "email-test-result", className: "text-sm mt-1" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "手机号验证" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              placeholder: "输入手机号码",
              onChange: (e) => {
                const isValid = quickValidations.isPhone(e.target.value);
                const resultEl = document.getElementById("phone-test-result");
                if (resultEl) {
                  resultEl.textContent = isValid ? "✅ 有效" : "❌ 无效";
                  resultEl.className = isValid ? "text-green-600" : "text-red-600";
                }
              },
              className: "w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { id: "phone-test-result", className: "text-sm mt-1" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "URL验证" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              placeholder: "输入网址",
              onChange: (e) => {
                const isValid = quickValidations.isUrl(e.target.value);
                const resultEl = document.getElementById("url-test-result");
                if (resultEl) {
                  resultEl.textContent = isValid ? "✅ 有效" : "❌ 无效";
                  resultEl.className = isValid ? "text-green-600" : "text-red-600";
                }
              },
              className: "w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { id: "url-test-result", className: "text-sm mt-1" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold text-gray-800 mb-6", children: "完整表单验证" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400", children: getFieldIcon("username") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              value: formData.username,
              onChange: (e) => handleInputChange("username", e.target.value),
              onBlur: () => handleFieldBlur("username"),
              placeholder: "用户名 (字母、数字、下划线)",
              className: getInputClassName("username")
            }
          ),
          validationErrors.username && validationErrors.username.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-red-600 mt-1", children: validationErrors.username[0] }),
          touchedFields.username && !validationErrors.username?.length && formData.username && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-green-600 mt-1", children: "✓ 用户名格式正确" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "email",
              value: formData.email,
              onChange: (e) => handleInputChange("email", e.target.value),
              onBlur: () => handleFieldBlur("email"),
              placeholder: "邮箱地址",
              className: getInputClassName("email")
            }
          ),
          validationErrors.email && validationErrors.email.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-red-600 mt-1", children: validationErrors.email[0] }),
          touchedFields.email && !validationErrors.email?.length && formData.email && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-green-600 mt-1", children: "✓ 邮箱格式正确" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "tel",
              value: formData.phone,
              onChange: (e) => handleInputChange("phone", e.target.value),
              onBlur: () => handleFieldBlur("phone"),
              placeholder: "手机号码",
              className: getInputClassName("phone")
            }
          ),
          validationErrors.phone && validationErrors.phone.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-red-600 mt-1", children: validationErrors.phone[0] }),
          touchedFields.phone && !validationErrors.phone?.length && formData.phone && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-green-600 mt-1", children: "✓ 手机号格式正确" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "url",
              value: formData.website,
              onChange: (e) => handleInputChange("website", e.target.value),
              onBlur: () => handleFieldBlur("website"),
              placeholder: "个人网站 (可选)",
              className: getInputClassName("website")
            }
          ),
          validationErrors.website && validationErrors.website.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-red-600 mt-1", children: validationErrors.website[0] }),
          touchedFields.website && !validationErrors.website?.length && formData.website && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-green-600 mt-1", children: "✓ 网址格式正确" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "number",
              value: formData.age,
              onChange: (e) => handleInputChange("age", e.target.value),
              onBlur: () => handleFieldBlur("age"),
              placeholder: "年龄",
              className: getInputClassName("age")
            }
          ),
          validationErrors.age && validationErrors.age.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-red-600 mt-1", children: validationErrors.age[0] }),
          touchedFields.age && !validationErrors.age?.length && formData.age && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-green-600 mt-1", children: "✓ 年龄有效" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              value: formData.idCard,
              onChange: (e) => handleInputChange("idCard", e.target.value),
              onBlur: () => handleFieldBlur("idCard"),
              placeholder: "身份证号码",
              className: getInputClassName("idCard")
            }
          ),
          validationErrors.idCard && validationErrors.idCard.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-red-600 mt-1", children: validationErrors.idCard[0] }),
          touchedFields.idCard && !validationErrors.idCard?.length && formData.idCard && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-green-600 mt-1", children: "✓ 身份证格式正确" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "absolute left-4 top-4 w-5 h-5 text-gray-400" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            value: formData.address,
            onChange: (e) => handleInputChange("address", e.target.value),
            onBlur: () => handleFieldBlur("address"),
            placeholder: "详细地址 (可选)",
            rows: 3,
            className: getInputClassName("address")
          }
        ),
        validationErrors.address && validationErrors.address.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-red-600 mt-1", children: validationErrors.address[0] }),
        touchedFields.address && !validationErrors.address?.length && formData.address && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-green-600 mt-1", children: "✓ 地址有效" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "absolute left-4 top-4 w-5 h-5 text-gray-400" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            value: formData.bio,
            onChange: (e) => handleInputChange("bio", e.target.value),
            onBlur: () => handleFieldBlur("bio"),
            placeholder: "个人简介 (可选，最多500字)",
            rows: 4,
            className: getInputClassName("bio")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mt-1", children: [
          validationErrors.bio && validationErrors.bio.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-red-600", children: validationErrors.bio[0] }),
          touchedFields.bio && !validationErrors.bio?.length && formData.bio && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-green-600", children: "✓ 简介有效" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-gray-500", children: [
            formData.bio.length,
            "/500"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "submit",
          className: "px-8 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-medium hover:from-green-600 hover:to-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
          children: "提交表单"
        }
      ) })
    ] }),
    isSubmitted && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-6 shadow-sm border border-gray-100", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold text-gray-800 mb-4", children: "验证结果总结" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: Object.entries(formData).map(([field, value]) => {
        const hasError = validationErrors[field] && validationErrors[field].length > 0;
        const fieldLabels = {
          username: "用户名",
          email: "邮箱",
          phone: "手机号",
          website: "网站",
          age: "年龄",
          idCard: "身份证",
          address: "地址",
          bio: "个人简介"
        };
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-3 bg-gray-50 rounded-lg", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-gray-700", children: fieldLabels[field] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: hasError ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-red-600", children: "❌ 验证失败" }) : value ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-green-600", children: "✅ 验证通过" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-gray-500", children: "⚪ 未填写" }) })
        ] }, field);
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 bg-green-50 rounded-xl p-6 border border-green-100", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-green-800 mb-2", children: "表单验证功能说明" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "text-green-700 text-sm leading-relaxed space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "实时验证" }),
          "：输入时实时检查格式，失去焦点时触发验证"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "多种验证规则" }),
          "：支持必填、长度、正则表达式、自定义验证等"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "视觉反馈" }),
          "：通过颜色、图标、文字提供清晰的验证状态"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "数据清理" }),
          "：自动清理和标准化用户输入的数据"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "错误提示" }),
          "：提供友好的错误信息，指导用户正确输入"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "无障碍支持" }),
          "：确保表单对所有用户都可用"
        ] })
      ] })
    ] })
  ] });
}

export { FormValidationDemo as default };
