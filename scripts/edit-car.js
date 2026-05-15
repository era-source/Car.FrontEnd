const form       = document.getElementById("car-form");
const idInput    = document.getElementById("id");
const makeInput  = document.getElementById("make");
const modelInput = document.getElementById("model");
const yearInput  = document.getElementById("year");
const vinInput   = document.getElementById("vin");
const priceInput = document.getElementById("price");
const statusInput = document.getElementById("status");

const id = Number(new URLSearchParams(window.location.search).get("id"));

storeHttp.getById(id).then(car => {
    if (!car) {
        alert("Car not found");
        window.location.href = "index.html";
        return;
    }
    idInput.value     = car.id;
    makeInput.value   = car.make;
    modelInput.value  = car.model;
    yearInput.value   = car.year;
    vinInput.value    = car.vin;
    priceInput.value  = car.price;
    statusInput.value = car.status;
});

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    await storeHttp.update(Number(idInput.value), {
        make:   makeInput.value.trim(),
        model:  modelInput.value.trim(),
        year:   Number(yearInput.value),
        vin:    vinInput.value.trim().toUpperCase(),
        price:  parseFloat(priceInput.value),
        status: statusInput.value
    });
    window.location.href = "index.html";
});