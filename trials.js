// Aggregates of four 20-trial simulation batches. The two error measures are
// absolute deviation from the target volume and XY distance from the cup centre.
// Each pair contains the arithmetic mean and maximum across the whole batch.
(() => {
  const groups = [
    {name:'Cup · Basic',   fill:[0.0525, 0.108], xy:[2.300, 3.9]},
    {name:'Mug · Basic',   fill:[0.0412, 0.106], xy:[1.275, 2.8]},
    {name:'Cup · Viscous', fill:[0.0324, 0.096], xy:[1.715, 4.5]},
    {name:'Mug · Viscous', fill:[0.0424, 0.145], xy:[1.275, 2.8]}
  ];
  const measures = {
    fill: {label:'Absolute fill error', unit:'mL', limit:0.15, digits:3},
    xy: {label:'Cup position error in the XY plane', unit:'mm', limit:5, digits:2}
  };

  window.renderTrials = function (container) {
    const panel = document.createElement('div');
    panel.className = 'trials-panel';
    panel.innerHTML = `
      <div class="trials-top">
        <strong>Simulated pours</strong>
        <div class="trials-switch" role="group" aria-label="Compare errors">
          <button type="button" data-measure="fill">Fill volume</button>
          <button type="button" data-measure="xy">Cup position</button>
        </div>
      </div>
      <div aria-live="polite" aria-atomic="true">
        <table>
          <caption></caption>
          <thead><tr><th scope="col">Condition</th><th scope="col">Mean</th><th scope="col">Peak</th></tr></thead>
          <tbody></tbody>
        </table>
      </div>
      <p>Each condition had 20 trials with a 150 mL target. The supplementary run reused the same mug layouts as the basic flow test.</p>`;
    const buttons = panel.querySelectorAll('[data-measure]');
    function draw(key) {
      const m = measures[key];
      const rows = [];
      for (const [i, group] of groups.entries()) {
        if (i === 0 || i === 3) {
          const text = i === 0 ? 'Main study · 60/60 passed' : 'Supplement · 20/20 passed';
          rows.push(`<tr><th class="trials-stratum" colspan="3">${text}</th></tr>`);
        }
        const [mean, peak] = group[key];
        const format = n => n.toLocaleString('en-US', {minimumFractionDigits:m.digits, maximumFractionDigits:m.digits});
        rows.push(`<tr>
          <th scope="row">${group.name}</th>
          <td><div class="trials-mean"><span aria-hidden="true" style="--fraction:${100*mean/m.limit}%"></span>${format(mean)}</div></td>
          <td>${format(peak)}</td>
        </tr>`);
      }
      panel.querySelector('caption').textContent = m.label+' ('+m.unit+')';
      panel.querySelector('tbody').innerHTML = rows.join('');
      buttons.forEach(b=>b.setAttribute('aria-pressed', String(b.dataset.measure===key)));
    }
    buttons.forEach(b=>b.addEventListener('click',()=>draw(b.dataset.measure)));
    draw('fill');
    container.replaceChildren(panel);
  };
})();
