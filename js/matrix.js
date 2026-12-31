(function () {
  const towerSelect = document.querySelector("[data-tower-select]");
  const grid = document.querySelector("[data-floor-grid]");
  const detail = document.querySelector("[data-floor-detail]");

  if (!grid || !detail || typeof VASTRA_DATA === "undefined") return;

  const towers = VASTRA_DATA.floorMatrixTowers;
  const towerNames = Object.keys(towers);
  let activeTower = towerNames[0];

  function statusColor(status) {
    switch (status) {
      case "Available":
        return "var(--accent-copper)";
      case "Reserved":
        return "#e5c07b";
      case "Amenity":
        return "#6fa388";
      default:
        return "rgba(243, 239, 232, 0.25)";
    }
  }

  function renderDetail(item, baseRate) {
    const estPriceCr = ((item.area * baseRate) / 10000000).toFixed(2);
    const isAvailable = item.status === "Available";

    detail.innerHTML = `
      <div class="eyebrow">${activeTower} · Level ${String(item.floor).padStart(2, "0")}</div>
      <h3 class="display-title" style="font-size: 1.8rem; margin-bottom: 12px;">${item.units}</h3>
      <p style="color: var(--text-stone); margin-bottom: 20px;">
        Status: <strong style="color: ${statusColor(item.status)}">${item.status}</strong><br>
        Carpet Area: <span class="mono">${item.area.toLocaleString("en-IN")} sq.ft</span><br>
        Orientation: <span>${item.facing}</span><br>
        Est. Value: <span class="mono">₹${estPriceCr} Cr</span>
      </p>
      <button
        type="button"
        class="btn btn-primary"
        data-open-viewing
        data-project="${activeTower} — Floor ${item.floor} (${item.units})"
        ${isAvailable ? "" : "style='opacity:0.75'"}
      >
        ${isAvailable ? "Request Floor Hold" : "Join Waitlist / Inquire"}
      </button>
    `;
  }

  function renderTower(name) {
    activeTower = name;
    const tower = towers[name];
    if (!tower) return;

    grid.innerHTML = "";
    tower.floors.forEach((item, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn";
      btn.style.cssText = `
        width: 100%;
        justify-content: space-between;
        padding: 12px 14px;
        border-color: ${index === 0 ? "var(--accent-copper)" : "var(--border-hairline)"};
        background: ${index === 0 ? "var(--accent-copper-soft)" : "var(--bg-charcoal)"};
      `;
      btn.innerHTML = `
        <span class="mono">F${String(item.floor).padStart(2, "0")} · ${item.units}</span>
        <span class="mono" style="color: ${statusColor(item.status)}">${item.status}</span>
      `;

      btn.addEventListener("click", () => {
        grid.querySelectorAll("button").forEach((b) => {
          b.style.borderColor = "var(--border-hairline)";
          b.style.background = "var(--bg-charcoal)";
        });
        btn.style.borderColor = "var(--accent-copper)";
        btn.style.background = "var(--accent-copper-soft)";
        renderDetail(item, tower.baseRatePerSqFt);
      });

      grid.appendChild(btn);
    });

    if (tower.floors[0]) {
      renderDetail(tower.floors[0], tower.baseRatePerSqFt);
    }
  }

  if (towerSelect) {
    towerSelect.innerHTML = towerNames
      .map((name) => `<option value="${name}">${name}</option>`)
      .join("");
    towerSelect.addEventListener("change", (e) => renderTower(e.target.value));
  }

  renderTower(activeTower);
})();