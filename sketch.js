const container = document.querySelector('.container');
const newGridButton = document.getElementById('change-grid-size');
const randomColoursCheckbox = document.getElementById('random-colours');
let isRandomColour = randomColoursCheckbox.checked;
// Si el botón del mouse está presionado, cancela el efecto de hover
let isMouseDown = false;

document.addEventListener('mousedown', function (e) {
  e.preventDefault();
  isMouseDown = true;
});

document.addEventListener('mouseup', function (e) {
  e.preventDefault();
  isMouseDown = false;
});

randomColoursCheckbox.addEventListener('change', (e) => {
  isRandomColour = e.target.checked;
});

newGridButton.addEventListener('click', () => {
  const newSize = prompt('Introduzca las dimensiones de la nueva cuadrícula (ej. 16 para una de 16x16), tamaño máx. 100:', '16');
  if (newSize && !Number.isNaN(newSize) && newSize > 0 && newSize <= 100) {
    gridSize = Number.parseInt(newSize);
    createGrid(gridSize);
  } else {
    alert('Introduzca un número positivo válido');
  }
});

let gridSize = 16;
const initialColour = { r: 255, g: 255, b: 255 }; // Blanco
const opacityAddition = 10 / 100; // aumenta la opacidad en 10% con cada nueva pasada

function getRandomColour() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return { r, g, b };
}

function handleHover(e) {
  e.preventDefault();
  if (isMouseDown) return;

  const isTouchEvent = e.type === 'touchmove';
  const target = isTouchEvent ? document.elementFromPoint(e.touches[0].clientX, e.touches[0].clientY) : e.target;
  target.classList.remove('no-print');

  if (!target.dataset.alpha) target.dataset.alpha = opacityAddition;

  let alpha = parseFloat(target.dataset.alpha);
  alpha = Math.min(alpha + opacityAddition, 1);
  target.dataset.alpha = alpha;

  const currentCellColour = target.style.backgroundColor;
  const [r, g, b, a = 0] = currentCellColour.match(/[\d.]+/g).map(Number);
  const { r: initialR, g: initialG, b: initialB } = initialColour;

  if (r === initialR && g === initialG && b === initialB) {
    const newColour = isRandomColour ? getRandomColour() : { r: 0, g: 0, b: 0 };
    target.style.backgroundColor = `rgba(${newColour.r}, ${newColour.g}, ${newColour.b}, 0.1)`;
    return;
  }

  target.style.backgroundColor = `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function createGrid(size = gridSize) {
  container.innerHTML = '';
  const fragment = document.createDocumentFragment();
  const cellSize = 100 / size;

  for (let i = 1; i <= size * size; i++) {
    const cell = document.createElement('div');

    cell.classList.add('cell', 'no-print');
    cell.style.height = `${cellSize}%`;
    cell.style.width = `${cellSize}%`;
    cell.setAttribute('name', i);
    cell.style.backgroundColor = `rgb(${initialColour.r}, ${initialColour.g}, ${initialColour.b})`;

    fragment.appendChild(cell);
  }
  container.appendChild(fragment);

  container.removeEventListener('pointerover', handleHover);
  container.removeEventListener('touchmove', handleHover);

  container.addEventListener('pointerover', handleHover);
  container.addEventListener('touchmove', handleHover, { passive: false });
}

createGrid(gridSize);