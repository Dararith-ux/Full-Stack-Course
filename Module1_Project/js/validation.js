"use strict";
document.addEventListener("DOMContentLoaded", () => {
    const transactionForm = document.getElementById("transaction-form");
    const transactionType = document.getElementById("transaction-type");
    const categories = document.getElementById("categories");
    const amount = document.getElementById("amount");
    const description = document.getElementById("description");
    const date = document.getElementById("date");
    const errorAmount = document.getElementById("error-amount");




    const validation = () =>{
        if (!amount || !errorAmount) return;

        amount.addEventListener("input", (e) => {
            const value = e.target.value;
            const numberValue = Number(value);

            errorAmount.classList.add("hidden");

            if (value.trim() === "") return;

            if (Number.isNaN(numberValue)) {
                errorAmount.classList.remove("hidden");
                errorAmount.innerText = "Amount must be a number";
                return;
            }

            if (numberValue < 0) {
                errorAmount.classList.remove("hidden");
                errorAmount.innerText = "Amount cannot be negative";
            }
        });
    }
    validation();

});
