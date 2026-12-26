// Варіант 1. Номер у журналі — 13.
function calculateSum(n) {
  if (!Number.isSafeInteger(n) || n < 0) throw new RangeError("n має бути невід’ємним цілим");
  return n * (n + 1) / 2;
}

const multiply = function (a, b) {
  return a * b;
};

const power = (a, b) => a ** b;

function harmonicSeries(n) {
  if (!Number.isSafeInteger(n) || n < 0 || n > 1000) {
    throw new RangeError("Для рекурсії введіть ціле n від 0 до 1000");
  }
  function sum(k) {
    if (k === 0) return 0;
    return 1 / k + sum(k - 1);
  }
  return sum(n);
}

function createMultiplier(multiplier) {
  return number => number * multiplier;
}

function applyFunction(value, func) {
  return func(value);
}

function processSet(set, callback) {
  return new Set([...set].map(callback));
}

function runExamples(n, a, b, multiplier) {
  const scale = createMultiplier(multiplier);
  return [
    ["1. calculateSum(n)", calculateSum(n)],
    ["2. multiply(a, b)", multiply(a, b)],
    ["3. power(a, b)", power(a, b)],
    ["4. harmonicSeries(n)", harmonicSeries(n)],
    ["5. createMultiplier", scale(a)],
    ["6. Подвоєння", applyFunction(a, x => x * 2)],
    ["6. Квадрат", applyFunction(a, x => x ** 2)],
    ["7. processSet", [...processSet(new Set([a, b, n]), x => x * 2)]]
  ];
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { calculateSum, multiply, power, harmonicSeries, createMultiplier, applyFunction, processSet, runExamples };
}

if (typeof document !== "undefined") {
  const form = document.querySelector("#examples");
  const results = document.querySelector("#results");
  function render() {
    try {
      const values = ["n", "a", "b", "multiplier"].map(id => Number(document.getElementById(id).value));
      if (values.some(v => !Number.isFinite(v))) throw new Error("Введіть скінченні числа");
      const rows = runExamples(...values);
      results.replaceChildren();
      rows.forEach(([label, value]) => {
        const row = document.createElement("tr");
        const title = document.createElement("th");
        const output = document.createElement("td");
        title.scope = "row";
        title.textContent = label;
        output.textContent = Array.isArray(value) ? JSON.stringify(value) : String(Number(value.toPrecision(12)));
        row.append(title, output);
        results.append(row);
      });
      console.table(rows.map(([task, result]) => ({ task, result: String(result) })));
    } catch (error) {
      results.replaceChildren();
      const row = document.createElement("tr");
      const cell = document.createElement("td");
      cell.textContent = error.message;
      cell.colSpan = 2;
      row.append(cell);
      results.append(row);
    }
  }
  form.addEventListener("submit", event => { event.preventDefault(); render(); });
  render();
}
