const express = require('express');
const path = require('path');
const { validateBmiInputs, calculateBmi } = require('./utils/bmi');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

function renderPage({ weight = '', height = '', result = null, error = null } = {}) {
  const resultHtml = result
    ? `
      <div class="result ${result.cssClass}">
        <h2>BMI: ${result.bmi}</h2>
        <p><strong>Category:</strong> ${result.category}</p>
        <p>${result.message}</p>
      </div>
    `
    : '';

  const errorHtml = error
    ? `
      <div class="alert error" role="alert">
        ${error}
      </div>
    `
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>BMI Calculator</title>
  <link rel="stylesheet" href="/styles.css" />
</head>
<body>
  <main class="container">
    <h1>BMI Calculator</h1>
    <p class="subtitle">Enter your weight in kilograms and height in centimeters.</p>

    ${errorHtml}

    <form id="bmiForm" action="/calculate-bmi" method="POST" novalidate>
      <div class="form-group">
        <label for="weight">Weight (kg)</label>
        <input
          type="number"
          id="weight"
          name="weight"
          step="any"
          min="0.01"
          value="${escapeHtml(String(weight))}"
          placeholder="e.g. 70"
          required
        />
      </div>

        <div class="form-group">
        <label for="height">Height (cm)</label>
        <input
            type="number"
            id="height"
            name="height"
            step="any"
            min="1"
            value="${escapeHtml(String(height))}"
            placeholder="e.g. 180"
            required
        />
        </div>

      <button type="submit">Calculate BMI</button>
    </form>

    ${resultHtml}
  </main>

  <script>
    const form = document.getElementById('bmiForm');
    form.addEventListener('submit', (e) => {
      const w = parseFloat(document.getElementById('weight').value);
      const h = parseFloat(document.getElementById('height').value);
      if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) {
        e.preventDefault();
        alert('Please enter valid positive numbers for weight (kg) and height (cm).');
      }
    });
  </script>
</body>
</html>`;
}

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

app.get('/', (req, res) => {
  res.send(renderPage());
});

app.post('/calculate-bmi', (req, res) => {
  const { weight: weightRaw, height: heightRaw } = req.body;
  const validation = validateBmiInputs(weightRaw, heightRaw);

  if (validation.error) {
    return res.status(400).send(
      renderPage({
        weight: weightRaw ?? '',
        height: heightRaw ?? '',
        error: validation.error,
      })
    );
  }

  const result = calculateBmi(validation.weight, validation.height);
  return res.send(
    renderPage({
      weight: validation.weight,
      height: validation.height,
      result,
    })
  );
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});