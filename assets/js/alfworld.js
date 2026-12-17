(() => {
  const tools = document.querySelector('.alf-tools');
  const table = document.querySelector('#scores');
  const body = table.tBodies[0];
  const rows = Array.from(body.rows);
  let size = '1.5B', column = 3, descending = true;
  const score = row => parseFloat(row.cells[column].textContent);

  function render() {
    for (const button of tools.querySelectorAll('[data-size], [data-col]')) {
      button.setAttribute('aria-pressed', button.dataset.size === size || Number(button.dataset.col) === column);
    }
    const header = table.tHead.rows[0];
    for (const i of [2, 3]) {
      header.cells[i].hidden = i !== column;
      header.cells[i].removeAttribute('aria-sort');
    }
    header.cells[column].setAttribute('aria-sort', descending ? 'descending' : 'ascending');
    const sorted = rows.slice().sort((a, b) => (score(a) - score(b)) * (descending ? -1 : 1));
    for (const row of sorted) {
      row.hidden = size !== 'all' && row.cells[1].textContent !== size;
      row.cells[2].hidden = column !== 2;
      row.cells[3].hidden = column !== 3;
      row.cells[column].style.setProperty('--score', score(row) + '%');
      body.append(row);
    }
  }
  tools.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.size) size = button.dataset.size;
    if (button.dataset.col) column = Number(button.dataset.col);
    if (button.hasAttribute('data-sort')) {
      descending = !descending;
      button.querySelector('[lang=zh]').textContent = descending ? '降序' : '升序';
      button.querySelector('[lang=en]').textContent = descending ? 'High first' : 'Low first';
      button.lastChild.textContent = descending ? ' ↓' : ' ↑';
    }
    render();
  });
  render();
  table.classList.add('chart');
  tools.hidden = false;

  const video = document.querySelector('.alf-demo video');
  const scenes = document.querySelector('.alf-scenes');
  const steps = Array.from(scenes.children);
  for (const step of steps) {
    step.onclick = () => {
      video.currentTime = Number(step.dataset.time);
      video.play().catch(() => video.focus());
    };
  }
  function markStep() {
    const active = steps.filter(step => video.currentTime >= Number(step.dataset.time)).pop();
    for (const step of steps) step.setAttribute('aria-current', step === active ? 'step' : 'false');
  }
  video.addEventListener('timeupdate', markStep);
  scenes.hidden = false;
})();
