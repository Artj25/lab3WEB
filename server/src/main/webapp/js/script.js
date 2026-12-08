const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const form = document.getElementById("pointForm");
const tableBody = document.querySelector("#resultTable tbody");

const Y_MIN = -5;
const Y_MAX = 5;
const Y_MAX_LENGTH = 10;
const NUMBER_PATTERN = /^-?\d+(\.\d+)?$/;
const PREVIEW_RADIUS = 5;

let xEnd;
let yCenter;
let xCenter;
let unitScale;

function resizeCanvas() {
  const { width, height } = canvas.getBoundingClientRect();
  canvas.width = Math.round(width);
  canvas.height = Math.round(height);

  xEnd = canvas.width;
  yCenter = canvas.height / 2;
  xCenter = canvas.width / 2;

  unitScale = Math.min(canvas.width, canvas.height) / 12;

  redrawGraph();
}

function drawGraph(r) {
  const scale = r * unitScale;
  const half = scale / 2;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#3296ef";
  ctx.strokeStyle = "black";


  // Справа сверху — четверть круга радиуса R.
  ctx.beginPath();
  ctx.moveTo(xCenter, yCenter);
  ctx.arc(xCenter, yCenter, scale, -Math.PI / 2, 0);
  ctx.closePath();
  ctx.fill();

  // Слева снизу — треугольник с вершинами (−R/2, 0), (0, 0), (0, −R).
  ctx.beginPath();
  ctx.moveTo(xCenter - half, yCenter);
  ctx.lineTo(xCenter, yCenter);
  ctx.lineTo(xCenter, yCenter + scale);
  ctx.closePath();
  ctx.fill();

  // Слева сверху — прямоугольник от (−R, R/2) до (0, 0).
  ctx.fillRect(xCenter - scale, yCenter - half, scale, half);

  // Оси и стрелки.
  ctx.strokeStyle = "black";
  ctx.fillStyle = "black";
  ctx.beginPath();

  ctx.moveTo(0, yCenter);
  ctx.lineTo(xEnd - 2, yCenter);
  ctx.moveTo(xEnd - 10, yCenter - 4);
  ctx.lineTo(xEnd - 2, yCenter);
  ctx.lineTo(xEnd - 10, yCenter + 4);

  ctx.moveTo(xCenter, canvas.height);
  ctx.lineTo(xCenter, 2);
  ctx.moveTo(xCenter - 4, 10);
  ctx.lineTo(xCenter, 2);
  ctx.lineTo(xCenter + 4, 10);

  ctx.stroke();

  ctx.font = "14px sans-serif";
  ctx.fillText("x", xEnd - 12, yCenter - 8);
  ctx.fillText("y", xCenter + 8, 14);

  drawAxisLabels(scale);
}

function drawAxisLabels(scale) {
  const ticks = [
    { label: "-R", offset: -scale },
    { label: "-R/2", offset: -scale / 2 },
    { label: "R/2", offset: scale / 2 },
    { label: "R", offset: scale }
  ];

  ctx.save();
  ctx.fillStyle = "black";
  ctx.strokeStyle = "black";
  ctx.font = "12px sans-serif";
  ctx.beginPath();

  for (const { label, offset } of ticks) {
    const x = xCenter + offset;
    const y = yCenter - offset;

    ctx.moveTo(x, yCenter - 3);
    ctx.lineTo(x, yCenter + 3);
    ctx.moveTo(xCenter - 3, y);
    ctx.lineTo(xCenter + 3, y);

    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText(label, x, yCenter - 5);

    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(label, xCenter + 6, y);
  }

  ctx.stroke();
  ctx.restore();
}

function drawPoint(pointX, pointY, hit) {
  ctx.beginPath();
  ctx.arc(pointX, pointY, 5, 0, Math.PI * 2);
  if (hit){
    ctx.fillStyle = "green";
  }else {
    ctx.fillStyle = "red";
  }
  ctx.fill();
}

function drawResultPoint(result) {
  const pointX = xCenter + result.x * unitScale;
  const pointY = yCenter - result.y * unitScale;

  drawPoint(pointX, pointY, result.hit);
}

function drawSavedPoints(currentR) {
  for (const row of tableBody.rows) {
    const [xCell, yCell, rCell, hitCell] = row.cells;

    if (Number(rCell.textContent) === currentR) {
      drawResultPoint({
        x: Number(xCell.textContent),
        y: Number(yCell.textContent),
        hit: hitCell.textContent.trim() === "Попадание"
      });
    }
  }
}

function currentRadius() {
  if (!form) {
    return canvas.dataset.radius;
  }
  return form.querySelector('input[name="r"]:checked')?.value;
}

function redrawGraph() {
  const radius = currentRadius();
  drawGraph(radius ? Number(radius) : PREVIEW_RADIUS);
  if (radius) {
    drawSavedPoints(Number(radius));
  }
}

function validateY(rawY) {
  if (rawY === "") {
    return "Введите Y";
  }
  if (rawY.length > Y_MAX_LENGTH) {
    return `Y не длиннее ${Y_MAX_LENGTH} символов`;
  }
  if (!NUMBER_PATTERN.test(rawY)) {
    return "Y должен быть числом, например -1.5";
  }
  const y = Number(rawY);
  if (y <= Y_MIN || y >= Y_MAX) {
    return `Y должен быть в интервале (${Y_MIN}; ${Y_MAX})`;
  }
  return null;
}

if (form) {
  const xError = document.getElementById("xError");
  const yError = document.getElementById("yError");
  const rError = document.getElementById("rError");
  const yInput = form.elements.namedItem("y");
  const radioButtons = form.querySelectorAll('input[name="r"]');
  const returnRadius = new URLSearchParams(window.location.search).get("radius");

  for (const radio of radioButtons) {
    if (radio.value === returnRadius) {
      radio.checked = true;
    }
  }

  form.addEventListener("change", (event) => {
    if (event.target.name === "r") {
      rError.textContent = "";
      redrawGraph();
    }
  });

  form.addEventListener("submit", (event) => {
    const rawY = yInput.value.trim().replace(",", ".");
    xError.textContent = form.querySelector('input[name="x"]:checked') ? "" : "Выберите X";
    yError.textContent = validateY(rawY) ?? "";
    rError.textContent = currentRadius() ? "" : "Выберите R";

    if (xError.textContent || yError.textContent || rError.textContent) {
      event.preventDefault();
      return;
    }
    yInput.value = rawY;
  });

  canvas.addEventListener("click", (event) => {
    const radius = currentRadius();
    if (!radius) {
      rError.textContent = "Невозможно определить координаты. Выберите R.";
      radioButtons[0].focus();
      return;
    }

    rError.textContent = "";
    const bounds = canvas.getBoundingClientRect();
    const pixelX = (event.clientX - bounds.left) * canvas.width / bounds.width;
    const pixelY = (event.clientY - bounds.top) * canvas.height / bounds.height;
    const x = (pixelX - xCenter) / unitScale;
    const y = (yCenter - pixelY) / unitScale;

    const url = new URL(form.action);
    url.searchParams.set("x", x.toFixed(6));
    url.searchParams.set("y", y.toFixed(6));
    url.searchParams.set("r", radius);
    url.searchParams.set("source", "graph");
    window.location.assign(url);
  });
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
