const tbody = document.getElementById("cars-body");

const STATUS_BADGES = {
    Available: "available",
    Reserved:  "reserved",
    Sold:      "sold"
};

async function render() {
    const cars = await storeHttp.getAll();
    tbody.innerHTML = "";

    if (cars.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; padding: 2rem; color: #64748b;">No cars in inventory</td></tr>`;
        return;
    }

    for (const c of cars) {
        const badgeClass = STATUS_BADGES[c.status] ?? "sold";
        const price = Number(c.price).toLocaleString("en-US", { style: "currency", currency: "USD" });
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${c.make}</td>
            <td>${c.model}</td>
            <td>${c.year}</td>
            <td><code style="background-color: #f1f5f9; padding: 0.25rem 0.5rem; border-radius: 0.25rem; font-size: 0.875rem;">${c.vin}</code></td>
            <td>${price}</td>
            <td><span style="display: inline-block; padding: 0.375rem 0.75rem; border-radius: 0.375rem; font-size: 0.85rem; font-weight: 600; text-transform: capitalize;" class="status-badge status-${badgeClass}">${c.status}</span></td>
            <td style="text-align: right;">
                <div style="display: flex; gap: 0.5rem; justify-content: flex-end;">
                    <a href="edit-car.html?id=${c.id}" style="background-color: transparent; border: 1.5px solid #e2e8f0; color: #1e293b; padding: 0.4rem 0.8rem; border-radius: 0.5rem; font-weight: 500; text-decoration: none; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s ease; font-size: 0.85rem;">Edit</a>
                    <button data-action="delete" data-id="${c.id}" style="background-color: #dc2626; border: none; color: white; padding: 0.5rem 0.875rem; border-radius: 0.375rem; font-weight: 500; cursor: pointer; transition: all 0.2s ease; font-size: 0.875rem;">Delete</button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    }
}

tbody.addEventListener("click", async (e) => {
    const btn = e.target.closest("button[data-action='delete']");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    if (confirm("Delete this car from inventory?")) {
        await storeHttp.delete(id);
        render();
    }
});

render();