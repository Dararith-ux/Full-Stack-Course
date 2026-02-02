"use strict";

const MAX_DESCRIPTION_LENGTH = 100;

const setError = (el, message) => {
  if (!el) return;
  el.textContent = message;
  el.classList.toggle("hidden", !message);
};

const isFutureDate = (value) => {
  if (!value) return false;
  const inputDate = new Date(value);
  const today = new Date();
  inputDate.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);
  return inputDate > today;
};

const validation = (elements) => {
  const {
    type,
    category,
    amount,
    description,
    date,
    errorType,
    errorCategory,
    errorAmount,
    errorDescription,
    errorDate,
    submitBtn,
  } = elements;

  const validateAll = () => {
    let isValid = true;

    const typeValue = type.value.trim();
    if (!typeValue) {
      setError(errorType, "Please select a transaction type");
      isValid = false;
    } else {
      setError(errorType, "");
    }

    const categoryValue = category.value.trim();
    if (!categoryValue) {
      setError(errorCategory, "Please select a category");
      isValid = false;
    } else {
      setError(errorCategory, "");
    }

    const amountValue = amount.value.trim();
    const amountNumber = Number(amountValue);
    if (!amountValue) {
      setError(errorAmount, "Amount is required");
      isValid = false;
    } else if (Number.isNaN(amountNumber)) {
      setError(errorAmount, "Amount must be a number");
      isValid = false;
    } else if (amountNumber <= 0) {
      setError(errorAmount, "Amount must be greater than 0");
      isValid = false;
    } else {
      setError(errorAmount, "");
    }

    const descriptionValue = description.value.trim();
    if (!descriptionValue) {
      setError(errorDescription, "Description is required");
      isValid = false;
    } else if (descriptionValue.length > MAX_DESCRIPTION_LENGTH) {
      setError(
        errorDescription,
        `Description must be less than ${MAX_DESCRIPTION_LENGTH} characters`,
      );
      isValid = false;
    } else {
      setError(errorDescription, "");
    }

    const dateValue = date.value.trim();
    if (!dateValue) {
      setError(errorDate, "Date is required");
      isValid = false;
    } else if (isFutureDate(dateValue)) {
      setError(errorDate, "Date cannot be in the future");
      isValid = false;
    } else {
      setError(errorDate, "");
    }

    if (submitBtn) submitBtn.disabled = !isValid;
    return isValid;
  };

  const attachListeners = () => {
    const inputs = [type, category, amount, description, date].filter(Boolean);
    inputs.forEach((input) => {
      const eventName = input.tagName === "SELECT" ? "change" : "input";
      input.addEventListener(eventName, validateAll);
    });
  };

  attachListeners();
  validateAll();

  return validateAll;
};

export { validation };
