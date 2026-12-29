// Idealised side view with one scale for both axes, in SVG units per mm.
// The fixed-grip comparison is hypothetical. tool0 is 100 mm behind the grip.
(() => {
  const diagram = document.querySelector('.pivot');
  const tilt = diagram.querySelector('#tilt');
  const buttons = diagram.querySelectorAll('[data-pivot]');
  const set = (id, attributes) => {
    const node = document.getElementById(id);
    for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  };
  const scale = 2 / 3, gripToSpout = 120, rimRadius = 40;
  const x = 214, rim = 298 - 100 * scale, y = rim - 235 * scale;
  const radius = gripToSpout * scale;
  let fixedSpout = true;
  function render() {
    const degrees = Number(tilt.value);
    const radians = degrees * Math.PI / 180;
    const offset = fixedSpout ? 0 : gripToSpout * Math.sin(radians);
    const gripX = fixedSpout ? x - radius * Math.sin(radians) : x;
    const gripY = fixedSpout ? y + radius * Math.cos(radians) : y + radius;
    const mouthX = x + offset * scale;
    const mouthY = fixedSpout ? y : gripY - radius * Math.cos(radians);
    set('bottle', {transform: 'translate('+mouthX+' '+mouthY+') rotate('+degrees+')'});
    set('track', {d: fixedSpout ? 'M'+x+' '+(y+radius)+' A80 80 0 0 1 '+gripX+' '+gripY :
      'M'+x+' '+y+' A80 80 0 0 1 '+mouthX+' '+mouthY});
    set('projection', {d:'M'+mouthX+' '+mouthY+' V'+rim});
    set('landing', {cx:mouthX,cy:rim});
    set('pin', {transform:'translate('+x+' '+(fixedSpout ? y : gripY)+')'});
    set('pinName', {x:fixedSpout ? 233 : 136, y:fixedSpout ? y-13 : gripY+4});
    document.getElementById('clearance').textContent = fixedSpout ? '235 mm' : 'INITIAL 235 mm';
    const description = Number(offset.toFixed(1))+' mm from centre · '+(offset>rimRadius ? 'outside' : 'inside')+' the 40 mm rim radius';
    diagram.querySelector('#description').textContent = (fixedSpout ? 'Fixed spout. ' : 'Fixed grip. ')+description;
    diagram.querySelector('#explain').textContent = description;
    diagram.querySelector('#angle').value = degrees+'°';
    tilt.setAttribute('aria-valuetext', degrees+' degrees. '+description);
    tilt.style.setProperty('--amount', degrees/Number(tilt.max)*100+'%');
  }
  buttons.forEach(button => button.onclick = () => {
    fixedSpout = button.dataset.pivot==='spout';
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(button===b)));
    render();
  });
  tilt.oninput = render;
  render();
})();
