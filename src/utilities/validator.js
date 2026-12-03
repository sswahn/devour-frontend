export class ValidationError extends Error {
  constructor(errors, message = "Validation failed") {
    super(message);
    this.name = "ValidationError";
    this.errors = errors; // { fieldName: ["error message", ...] }
    this.statusCode = 400;
  }
}

export const rules = {
  required: (msg = "This field is required") => (val) =>
    val !== null && val !== undefined && String(val).trim() !== "" ? null : msg,

  minLength: (min, msg = `Must be at least ${min} characters`) => (val) =>
    typeof val === "string" && val.length >= min ? null : msg,

  maxLength: (max, msg = `Must be no more than ${max} characters`) => (val) =>
    typeof val === "string" && val.length <= max ? null : msg,

  isEmail: (msg = "Invalid email address") => (val) =>
    typeof val === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) ? null : msg,

  isNumber: (msg = "Must be a valid number") => (val) =>
    typeof val === "number" && !Number.isNaN(val) ? null : msg,

  min: (minVal, msg = `Must be at least ${minVal}`) => (val) =>
    typeof val === "number" && val >= minVal ? null : msg,

  oneOf: (allowed, msg = `Must be one of: ${allowed.join(", ")}`) => (val) =>
    allowed.includes(val) ? null : msg,

  custom: (fn, msg = "Invalid value") => (val, allData) =>
    fn(val, allData) ? null : msg,
};

// Helper: skips validation if the field is empty (null, undefined, or "")
export const optional = (rule) => (val, allData) =>
  val === null || val === undefined || val === "" ? null : rule(val, allData);

export function createValidator(schema, { failFast = false } = {}) {
  return (data = {}) => {
    if (typeof data !== "object" || data === null || Array.isArray(data)) {
      throw new ValidationError({ _root: ["Input must be a plain object"] });
    }

    const errors = {};
    let hasErrors = false;

    for (const [field, fieldRules] of Object.entries(schema)) {
      const value = data[field];

      for (const rule of fieldRules) {
        const error = rule(value, data);
        if (error) {
          errors[field] = errors[field] || [];
          errors[field].push(error);
          hasErrors = true;

          if (failFast) {
            throw new ValidationError(errors, `${field}: ${error}`);
          }
        }
      }
    }

    if (hasErrors) {
      throw new ValidationError(errors);
    }

    return data;
  };
}



import { createValidator, rules, optional, ValidationError } from "./validator.js";

const validateOrder = createValidator({
  customerEmail: [rules.required(), rules.isEmail()],
  quantity: [rules.required(), rules.isNumber(), rules.min(1)],
  tier: [rules.required(), rules.oneOf(["standard", "express"])],
  promoCode: [optional(rules.minLength(5))],
});

// 1. Valid input returns the clean data object
const order = validateOrder({
  customerEmail: "alex@example.com",
  quantity: 2,
  tier: "express",
});

// 2. Invalid input throws ValidationError with all field errors
try {
  validateOrder({
    customerEmail: "not-an-email",
    quantity: 0,
    tier: "overnight",
    promoCode: "HI",
  });
} catch (err) {
  if (err instanceof ValidationError) {
    console.log(err.errors);
    /*
    {
      customerEmail: ["Invalid email address"],
      quantity: ["Must be at least 1"],
      tier: ["Must be one of: standard, express"],
      promoCode: ["Must be at least 5 characters"]
    }
    */
  }
}

