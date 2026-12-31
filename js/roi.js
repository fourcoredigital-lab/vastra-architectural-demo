(function () {
  const form = document.querySelector("[data-roi-form]");
  const chart = document.querySelector("[data-roi-chart]");
  const summary = document.querySelector("[data-roi-summary]");

  if (!form || !chart || !summary) return;

  const investmentInput = form.querySelector('input[name="investment"]');
  const growthInput = form.querySelector('input[name="growth"]');
  const yearsInput = form.querySelector('input[name="years"]');

  const invLabel = form.querySelector("[data-val-investment]");
  const growthLabel = form.querySelector("[data-val-growth]");
  const yearsLabel = form.querySelector("[data-val-years]");

  function render() {
    const principalCr = Number(investmentInput.value) || 3.4;
    const rate = (Number(growthInput.value) || 12) / 100;
    const years = Number(yearsInput.value) || 5;

    if (invLabel) invLabel.textContent = `₹${principalCr.toFixed(1)} Cr`;
    if (growthLabel) growthLabel.textContent = `${Math.round(rate * 100)}% / yr`;
    if (yearsLabel) yearsLabel.textContent = `${years} yrs`;

    const values = [];
    for (let y = 0; y <= years; y++) {
      values.push(principalCr * Math.pow(1 + rate, y));
    }

    const finalVal = values[values.length - 1];
    const gain = finalVal - principalCr;

    summary.innerHTML = `
      <div>
        <div class="eyebrow">Projected Value (${years}Y)</div>
        <div class="display-title" style="font-size: 2rem;">₹${finalVal.toFixed(2)} Cr</div>
      </div>
      <div>
        <div class="eyebrow">Est. Capital Gain</div>
        <div class="display-title" style="font-size: 2rem; color: var(--accent-copper);">+₹${gain.toFixed(2)} Cr</div>
      </div>
    `;

    const w = 520;
    const h = 180;
    const pad = 20;
    const min = principalCr * 0.9;
    const max = finalVal * 1.05;

    const points = values.map((v, i) => {
      const x = pad + (i / years) * (w - pad * 2);
      const y = h - pad - ((v - min) / (max - min)) * (h - pad * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });

    const areaPoints = `${pad},${h - pad} ${points.join(" ")} ${w - pad},${h - pad}`;

    chart.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" width="100%" height="180" role="img" aria-label="Projected ROI chart">
        <defs>
          <linearGradient id="copperFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#D48A5A" stop-opacity="0.38" />
            <stop offset="100%" stop-color="#D48A5A" stop-opacity="0.02" />
          </linearGradient>
        </defs>
        <polygon points="${areaPoints}" fill="url(#copperFill)" />
        <polyline points="${points.join(" ")}" fill="none" stroke="#D48A5A" stroke-width="2.5" />
      </svg>
    `;
  }

  [investmentInput, growthInput, yearsInput].forEach((el) => {
    if (el) el.addEventListener("input", render);
  });

  render();
})();