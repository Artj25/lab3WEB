const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const form = document.getElementById("pointForm");
const tableBody = document.querySelector("#resultTable tbody");

const Y_MIN = -5;
const Y_MAX = 3;
const Y_MAX_LENGTH = 10;
const NUMBER_PATTERN = /^-?\d+(\.\d+)?$/;
const PREVIEW_RADIUS = 3;

let xCenter;
let yCenter;
let unitScale;

function resizeCanvas() {
  const { width, height } = canvas.getBoundingClientRect();
  canvas.width = Math.round(width);
  canvas.height = Math.round(height);

  xCenter = canvas.width / 2;
  yCenter = canvas.height / 2;
  unitScale = Math.min(canvas.width, canvas.height) / 12;

  redrawGraph();
}

function drawGraph(r) {
  const scale = r * unitScale;
  const half = scale / 2;
  const xEnd = canvas.width;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#3296ef";

  // Справа сверху — квадрат со стороной R.
  ctx.fillRect(xCenter, yCenter - scale, scale, scale);

  // Слева снизу — треугольник с катетами R/2.
  ctx.beginPath();
  ctx.moveTo(xCenter, yCenter);
  ctx.lineTo(xCenter - half, yCenter);
  ctx.lineTo(xCenter, yCenter + half);
  ctx.closePath();
  ctx.fill();

  // Справа снизу — четверть круга радиуса R/2.
  ctx.beginPath();
  ctx.moveTo(xCenter, yCenter);
  ctx.arc(xCenter, yCenter, half, 0, Math.PI / 2);
  ctx.closePath();
  ctx.fill();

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

function drawResultPoint(x, y, hit) {
  const pointX = xCenter + x * unitScale;
  const pointY = yCenter - y * unitScale;

  ctx.beginPath();
  ctx.arc(pointX, pointY, 5, 0, Math.PI * 2);
  ctx.fillStyle = hit ? "green" : "red";
  ctx.fill();
}

function drawSavedPoints(radius) {
  for (const row of tableBody.rows) {
    const [xCell, yCell, rCell, hitCell] = row.cells;

    if (Number(rCell.textContent) === radius) {
      drawResultPoint(
        Number(xCell.textContent),
        Number(yCell.textContent),
        hitCell.textContent.trim() === "Попадание"
      );
    }
  }
}

function currentRadius() {
  return form ? form.elements.namedItem("r").value : canvas.dataset.radius;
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

function postToController(action, params) {
  const postForm = document.createElement("form");
  postForm.method = "post";
  postForm.action = action;
  postForm.hidden = true;

  for (const [name, value] of Object.entries(params)) {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = value;
    postForm.append(input);
  }

  document.body.append(postForm);
  postForm.submit();
}

if (form) {
  const xError = document.getElementById("xError");
  const yError = document.getElementById("yError");
  const rError = document.getElementById("rError");
  const xInput = form.elements.namedItem("x");
  const yInput = form.elements.namedItem("y");
  const rInput = form.elements.namedItem("r");

  rInput.addEventListener("change", () => {
    rError.textContent = "";
    redrawGraph();
  });

  form.addEventListener("submit", (event) => {
    const rawY = yInput.value.trim().replace(",", ".");
    xError.textContent = xInput.value ? "" : "Выберите X";
    yError.textContent = validateY(rawY) ?? "";
    rError.textContent = rInput.value ? "" : "Выберите R";

    if (xError.textContent || yError.textContent || rError.textContent) {
      event.preventDefault();
      return;
    }

    yInput.value = rawY;
  });

  canvas.addEventListener("click", (event) => {
    const radius = rInput.value;

    if (!radius) {
      rError.textContent = "Невозможно определить координаты. Выберите R.";
      rInput.focus();
      return;
    }

    rError.textContent = "";

    const bounds = canvas.getBoundingClientRect();
    const pixelX = (event.clientX - bounds.left) * canvas.width / bounds.width;
    const pixelY = (event.clientY - bounds.top) * canvas.height / bounds.height;
    const x = (pixelX - xCenter) / unitScale;
    const y = (yCenter - pixelY) / unitScale;

    postToController(form.action, {
      x: x.toFixed(6),
      y: y.toFixed(6),
      r: radius,
      source: "graph"
    });
  });
}

const backToForm = document.getElementById("backToForm");
backToForm?.addEventListener("click", (event) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
    return;
  }

  event.preventDefault();
  postToController(backToForm.href, {});
});

window.addEventListener("resize", resizeCanvas);
resizeCanvas();