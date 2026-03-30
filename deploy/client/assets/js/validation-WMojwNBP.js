class FormValidator {
  rules = {};
  constructor(rules = {}) {
    this.rules = rules;
  }
  /**
   * 添加验证规则
   */
  addRule(field, rule) {
    this.rules[field] = rule;
  }
  /**
   * 验证单个字段
   */
  validateField(field, value) {
    const errors = [];
    const fieldRules = this.rules[field];
    if (!fieldRules) return errors;
    const rules = Array.isArray(fieldRules) ? fieldRules : [fieldRules];
    for (const rule of rules) {
      if (rule.required && (value === null || value === void 0 || value === "")) {
        errors.push(rule.message || `${field} 是必填项`);
        continue;
      }
      if (!rule.required && (value === null || value === void 0 || value === "")) {
        continue;
      }
      if (rule.minLength && value.length < rule.minLength) {
        errors.push(rule.message || `${field} 最少需要 ${rule.minLength} 个字符`);
      }
      if (rule.maxLength && value.length > rule.maxLength) {
        errors.push(rule.message || `${field} 最多允许 ${rule.maxLength} 个字符`);
      }
      if (rule.pattern && !rule.pattern.test(value)) {
        errors.push(rule.message || `${field} 格式不正确`);
      }
      if (rule.custom) {
        const customError = rule.custom(value);
        if (customError) {
          errors.push(customError);
        }
      }
    }
    return errors;
  }
  /**
   * 验证整个表单
   */
  validate(data) {
    const errors = {};
    let isValid = true;
    for (const field in this.rules) {
      const fieldErrors = this.validateField(field, data[field]);
      if (fieldErrors.length > 0) {
        errors[field] = fieldErrors;
        isValid = false;
      }
    }
    return { isValid, errors };
  }
  /**
   * 验证单个字段并返回错误信息
   */
  validateFieldAndGetErrors(field, value) {
    return this.validateField(field, value);
  }
  /**
   * 获取第一个错误信息
   */
  getFirstError(errors) {
    for (const field in errors) {
      if (errors[field].length > 0) {
        return errors[field][0];
      }
    }
    return null;
  }
}
const commonRules = {
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: "请输入有效的邮箱地址"
  },
  url: {
    pattern: /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/,
    message: "请输入有效的URL地址"
  },
  domain: {
    pattern: /^[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9]?\.?[a-zA-Z]{2,}$/},
  ip: {
    pattern: /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/},
  phone: {
    pattern: /^1[3-9]\d{9}$/}};
const quickValidations = {
  isEmail: (value) => commonRules.email.pattern.test(value),
  isUrl: (value) => commonRules.url.pattern.test(value),
  isDomain: (value) => commonRules.domain.pattern.test(value),
  isIp: (value) => commonRules.ip.pattern.test(value),
  isPhone: (value) => commonRules.phone.pattern.test(value),
  isJson: (value) => {
    try {
      JSON.parse(value);
      return true;
    } catch {
      return false;
    }
  },
  isBase64: (value) => {
    try {
      return btoa(atob(value)) === value;
    } catch {
      return false;
    }
  },
  isHex: (value) => /^[0-9A-Fa-f]+$/.test(value),
  isColor: (value) => /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(value)
};
const sanitizers = {
  trim: (value) => value.trim(),
  removeSpaces: (value) => value.replace(/\s/g, ""),
  removeSpecialChars: (value) => value.replace(/[^a-zA-Z0-9]/g, ""),
  toLowerCase: (value) => value.toLowerCase(),
  toUpperCase: (value) => value.toUpperCase(),
  normalizeUrl: (value) => {
    if (!value.startsWith("http://") && !value.startsWith("https://")) {
      return "https://" + value;
    }
    return value;
  }
};

export { FormValidator as F, commonRules as c, quickValidations as q, sanitizers as s };
