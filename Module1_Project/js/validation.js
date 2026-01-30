

const validation = (data) => {
    const submitBtn = document.getElementById("submit-btn")
    if (!data.amount || !data.errorAmount) return;
    amount.addEventListener("input", (e) => {
        const value = e.target.value;
        const numberValue = Number(value);

        data.errorAmount.classList.add("hidden");

        if (value.trim() === "") {
            submitBtn.disabled = true
            return;
        };

        if (Number.isNaN(numberValue)) {
            data.errorAmount.classList.remove("hidden");
            data.errorAmount.innerText = "Amount must be a number";
            submitBtn.disabled = true
            return;
        }
        if (numberValue < 0) {
            data.errorAmount.classList.remove("hidden");
            data.errorAmount.innerText = "Amount cannot be negative";
            submitBtn.disabled = true
        }
        submitBtn.disabled = false
    });

    if (!data.description || !data.errorDescription){
            submitBtn.disabled = true
                    return;
    }
        
    data.description.addEventListener("input", (e) => {
        const desValue = e.target.value;
        data.errorDescription.classList.add("hidden");
        if(desValue.trim() === " ") return;
        if(desValue.length > 50){
            data.errorDescription.classList.remove("hidden")
            data.errorDescription.innerText = "Exceed 50 characters"
            submitBtn.disabled = true
            return;
        }
        submitBtn.disabled = false
    })

}
export { validation }