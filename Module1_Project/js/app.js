"use strict";

import { validation } from "./validation.js";
import { loadTransactions, saveTransactions } from "./localstorage.js";

document.addEventListener("DOMContentLoaded", () => {
  const transactionForm = document.getElementById("transaction-form");
  const transactionType = document.getElementById("transaction-type");
  const categories = document.getElementById("categories");
  const amount = document.getElementById("amount");
  const description = document.getElementById("descriptions");
  const date = document.getElementById("date");
  const editId = document.getElementById("edit-id");
  const submitBtn = document.getElementById("submit-btn");

  const errorType = document.getElementById("error-type");
  const errorCategory = document.getElementById("error-category");
  const errorAmount = document.getElementById("error-amount");
  const errorDescription = document.getElementById("error-description");
  const errorDate = document.getElementById("error-date");

  const listContainer = document.getElementById("transactions-list");
  const emptyState = document.getElementById("empty-state");

  const addNewBtn = document.getElementById("add-new");
  const modal = document.getElementById("modal");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const formContainer = document.getElementById("form-container");
  const closeModalBtn = document.getElementById("close-modal");
  const formTitle = document.getElementById("form-title");

  const filterType = document.getElementById("filter-type");
  const filterCategory = document.getElementById("filter-category");
  const searchDescription = document.getElementById("search-description");
  const dateFrom = document.getElementById("date-from");
  const dateTo = document.getElementById("date-to");
  const sortBy = document.getElementById("sort-by");

  const validationFn = validation({
    type: transactionType,
    category: categories,
    amount,
    description,
    date,
    errorType,
    errorCategory,
    errorAmount,
    errorDescription,
    errorDate,
    submitBtn,
  });

  let transactions = loadTransactions();
  let currentFilter = {
    type: "all",
    category: "all",
    searchTerm: "",
    dateFrom: "",
    dateTo: "",
    sortBy: "date-desc",
  };

  const formatDate = (dateString) => {
    const parsed = new Date(dateString);
    if (Number.isNaN(parsed.getTime())) return dateString;
    return parsed.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const openModal = (mode, transaction) => {
    if (!modal || !formContainer || !modalBackdrop) return;
    formTitle.textContent = mode === "edit" ? "Edit Transaction" : "Add Transaction";
    submitBtn.textContent = mode === "edit" ? "Update Transaction" : "Add Transaction";

    if (mode === "edit" && transaction) {
      editId.value = transaction.id;
      transactionType.value = transaction.type;
      categories.value = transaction.category;
      amount.value = transaction.amount;
      description.value = transaction.description;
      date.value = transaction.date;
    } else {
      editId.value = "";
      transactionForm.reset();
    }

    modal.classList.remove("hidden");
    requestAnimationFrame(() => {
      modalBackdrop.classList.add("opacity-100");
      formContainer.classList.add("opacity-100", "scale-100");
      formContainer.classList.remove("opacity-0", "scale-95");
    });
    validationFn();
  };

  const closeModal = () => {
    if (!modal || !formContainer || !modalBackdrop) return;
    modalBackdrop.classList.remove("opacity-100");
    formContainer.classList.remove("opacity-100", "scale-100");
    formContainer.classList.add("opacity-0", "scale-95");
    setTimeout(() => {
      modal.classList.add("hidden");
      transactionForm.reset();
      editId.value = "";
    }, 300);
  };

  const calculateTotals = () => {
    const income = transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + Number(t.amount), 0);
    const expenses = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + Number(t.amount), 0);
    return { income, expenses, balance: income - expenses };
  };

  const updateDashboard = () => {
    const balanceEl = document.getElementById("balance");
    const incomeEl = document.getElementById("income");
    const expensesEl = document.getElementById("expenses");
    if (!balanceEl || !incomeEl || !expensesEl) return;

    const { income, expenses, balance } = calculateTotals();
    incomeEl.textContent = `$${income.toFixed(2)}`;
    expensesEl.textContent = `$${expenses.toFixed(2)}`;
    balanceEl.textContent = `$${balance.toFixed(2)}`;
    balanceEl.className = balance >= 0
      ? "text-3xl font-bold text-green-600 mt-2"
      : "text-3xl font-bold text-red-600 mt-2";
  };

  const getFilteredTransactions = () => {
    let filtered = [...transactions];

    if (currentFilter.type !== "all") {
      filtered = filtered.filter((t) => t.type === currentFilter.type);
    }

    if (currentFilter.category !== "all") {
      filtered = filtered.filter((t) => t.category === currentFilter.category);
    }

    if (currentFilter.searchTerm) {
      const term = currentFilter.searchTerm.toLowerCase();
      filtered = filtered.filter((t) =>
        t.description.toLowerCase().includes(term),
      );
    }

    if (currentFilter.dateFrom) {
      const fromDate = new Date(currentFilter.dateFrom);
      filtered = filtered.filter((t) => new Date(t.date) >= fromDate);
    }

    if (currentFilter.dateTo) {
      const toDate = new Date(currentFilter.dateTo);
      filtered = filtered.filter((t) => new Date(t.date) <= toDate);
    }

    filtered.sort((a, b) => {
      switch (currentFilter.sortBy) {
        case "date-asc":
          return new Date(a.date) - new Date(b.date);
        case "date-desc":
          return new Date(b.date) - new Date(a.date);
        case "amount-asc":
          return Number(a.amount) - Number(b.amount);
        case "amount-desc":
          return Number(b.amount) - Number(a.amount);
        default:
          return 0;
      }
    });

    return filtered;
  };

  const renderTransactions = () => {
    if (!listContainer || !emptyState) return;
    const filtered = getFilteredTransactions();
    listContainer.innerHTML = "";

    if (filtered.length === 0) {
      emptyState.classList.remove("hidden");
      return;
    }
    emptyState.classList.add("hidden");

    filtered.forEach((transaction) => {
      const card = document.createElement("div");
      card.className = `flex items-center justify-between p-4 rounded-lg border-l-4 ${
        transaction.type === "income"
          ? "border-green-500 bg-green-50"
          : "border-red-500 bg-red-50"
      }`;
      card.innerHTML = `
        <div class="flex-1">
          <div class="flex flex-wrap items-center gap-2">
            <span class="font-semibold text-lg">${transaction.description}</span>
            <span class="text-xs px-2 py-1 rounded-full bg-gray-200">${transaction.category}</span>
          </div>
          <p class="text-sm text-gray-600 mt-1">${formatDate(transaction.date)}</p>
        </div>
        <div class="flex items-center gap-4">
          <span class="text-2xl font-bold ${
            transaction.type === "income" ? "text-green-600" : "text-red-600"
          }">
            ${transaction.type === "income" ? "+" : "-"}$${Number(transaction.amount).toFixed(2)}
          </span>
          <button class="text-blue-600 hover:text-blue-800 px-3 py-1" data-action="edit" data-id="${transaction.id}">
            Edit
          </button>
          <button class="text-red-600 hover:text-red-800 px-3 py-1" data-action="delete" data-id="${transaction.id}">
            Delete
          </button>
        </div>
      `;
      listContainer.appendChild(card);
    });
  };

  const persistAndRender = () => {
    saveTransactions(transactions);
    renderTransactions();
    updateDashboard();
  };

  const addTransaction = (data) => {
    const timestamp = Date.now();
    const transaction = {
      id: timestamp,
      timestamp,
      ...data,
    };
    transactions.push(transaction);
    persistAndRender();
  };

  const updateTransaction = (id, data) => {
    const index = transactions.findIndex((t) => t.id === id);
    if (index === -1) return;
    transactions[index] = { ...transactions[index], ...data };
    persistAndRender();
  };

  const deleteTransaction = (id) => {
    transactions = transactions.filter((t) => t.id !== id);
    persistAndRender();
  };

  transactionForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validationFn()) return;

    const data = {
      type: transactionType.value,
      category: categories.value,
      amount: amount.value,
      description: description.value.trim(),
      date: date.value,
    };

    const existingId = Number(editId.value);
    if (existingId) {
      updateTransaction(existingId, data);
    } else {
      addTransaction(data);
    }

    closeModal();
  });

  listContainer.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const action = target.dataset.action;
    const id = Number(target.dataset.id);
    if (!action || !id) return;

    if (action === "edit") {
      const transaction = transactions.find((t) => t.id === id);
      if (transaction) openModal("edit", transaction);
      return;
    }
    if (action === "delete") {
      const confirmed = window.confirm("Delete this transaction?");
      if (confirmed) deleteTransaction(id);
    }
  });

  addNewBtn.addEventListener("click", () => openModal("add"));
  closeModalBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", closeModal);

  filterType.addEventListener("change", (event) => {
    currentFilter.type = event.target.value;
    renderTransactions();
  });
  filterCategory.addEventListener("change", (event) => {
    currentFilter.category = event.target.value;
    renderTransactions();
  });
  searchDescription.addEventListener("input", (event) => {
    currentFilter.searchTerm = event.target.value.trim();
    renderTransactions();
  });
  dateFrom.addEventListener("change", (event) => {
    currentFilter.dateFrom = event.target.value;
    renderTransactions();
  });
  dateTo.addEventListener("change", (event) => {
    currentFilter.dateTo = event.target.value;
    renderTransactions();
  });
  sortBy.addEventListener("change", (event) => {
    currentFilter.sortBy = event.target.value;
    renderTransactions();
  });

  renderTransactions();
  updateDashboard();
});
