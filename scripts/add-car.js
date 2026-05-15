const form       = document.getElementById("car-form");
const makeInput  = document.getElementById("make");
const modelInput = document.getElementById("model");
const yearInput  = document.getElementById("year");
const vinInput   = document.getElementById("vin");
const priceInput = document.getElementById("price");
const statusInput = document.getElementById("status");

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    await storeHttp.add({
        make:   makeInput.value.trim(),
        model:  modelInput.value.trim(),
        year:   Number(yearInput.value),
        vin:    vinInput.value.trim().toUpperCase(),
        price:  parseFloat(priceInput.value),
        status: statusInput.value
    });
    window.location.href = "index.html";
});