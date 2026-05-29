/**
 * East African Plate Number Validation
 * Supports: Rwanda (RAB, RBA, etc), Uganda (UBD, UDA, etc), Kenya (KDA, KCA, etc), 
 * Tanzania (TAA, DAR, etc), Burundi (BDI, etc), South Sudan (SSS, etc)
 */
export const validatePlateNumber = (value) => {
  if (!value) return false;
  const cleaned = value.toUpperCase().trim();
  // Format: 3 letters + space + 3 digits + space + 1 letter
  const plateRegex = /^[A-Z]{3}\s?\d{3}\s?[A-Z]$/;
  return plateRegex.test(cleaned);
};

/**
 * Car Type Validation - Letters only
 */
export const validateCarType = (value) => {
  if (!value) return false;
  return /^[a-zA-Z\s]+$/.test(value.trim()) && value.trim().length > 0;
};

/**
 * Model Validation - Meaningful text, no numbers-only
 */
export const validateModel = (value) => {
  if (!value) return false;
  const trimmed = value.trim();
  // Must have at least one letter and not be only numbers
  return /[a-zA-Z]/.test(trimmed) && trimmed.length > 0 && trimmed.length <= 50;
};

/**
 * East African Phone Number Validation
 * Supports: +250 (Rwanda), +254 (Kenya), +255 (Tanzania), +256 (Uganda), +257 (Burundi), +211 (South Sudan)
 */
export const validatePhoneNumber = (value) => {
  if (!value) return false;
  const cleaned = value.replace(/\s+/g, '');
  // Must start with + followed by country code, then 9-10 digits
  const phoneRegex = /^\+(?:250|254|255|256|257|211)\d{9,10}$/;
  return phoneRegex.test(cleaned);
};

/**
 * Mechanic Name Validation - Letters only
 */
export const validateMechanicName = (value) => {
  if (!value) return false;
  return /^[a-zA-Z\s]+$/.test(value.trim()) && value.trim().length > 0;
};

/**
 * Service Name Validation - Meaningful text, no numbers-only
 */
export const validateServiceName = (value) => {
  if (!value) return false;
  const trimmed = value.trim();
  // Must have at least one letter and not be only numbers
  return /[a-zA-Z]/.test(trimmed) && trimmed.length > 0 && trimmed.length <= 100;
};

/**
 * Service Code Validation - Alphanumeric
 */
export const validateServiceCode = (value) => {
  if (!value) return false;
  return /^[a-zA-Z0-9\-_]+$/.test(value.trim());
};

/**
 * Get validation error message
 */
export const getValidationMessage = (field, isValid) => {
  const messages = {
    PlateNumber: "Enter a valid East African plate number.",
    Type: "Car type must contain letters only.",
    Model: "Enter a valid car model.",
    DriverPhone: "Enter a valid East African phone number.",
    MechanicName: "Mechanic name must contain letters only.",
    ServiceName: "Enter a valid service name.",
    ServiceCode: "Service code must be alphanumeric.",
  };
  return !isValid ? messages[field] : "";
};
