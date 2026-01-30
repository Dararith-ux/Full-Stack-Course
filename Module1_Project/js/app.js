"use strict";
import {validation} from "./validation.js"
document.addEventListener("DOMContentLoaded", () => {
    const transactionForm = document.getElementById("transaction-form");
    const transactionType = document.getElementById("transaction-type");
    const categories = document.getElementById("categories");
    const amount = document.getElementById("amount");
    const description = document.getElementById("descriptions");
    const date = document.getElementById("date");
    const errorAmount = document.getElementById("error-amount");
    const errorDescription = document.getElementById("error-description")
    const errorDate = document.getElementById("error-date")

    const data = {
        amount: amount,
        errorAmount, errorAmount,
        description: description,
        errorDescription: errorDescription,
    }
    validation(data);
    

    const submitBtn = document.getElementById("submit-btn")
    
    submitBtn.addEventListener("click",(e) => {
        e.preventDefault();
        let transaction ={
        type: transactionType.value,
        category: categories.value,
        amount:data.amount.value, 
        description: data.description.value,
        date: date.value,
    }
        localStorage.setItem('transaction', JSON.stringify(transaction))
    })
});
