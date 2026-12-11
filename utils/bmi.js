function validateBmiInputs(weightRaw, heightRaw) {
  const weight = Number(weightRaw);
  const height = Number(heightRaw);

  if (weightRaw === undefined || heightRaw === undefined || weightRaw === '' || heightRaw === '') {
    return { error: 'Please provide both weight (kg) and height (cm).' };
  }

  if (!Number.isFinite(weight) || !Number.isFinite(height)) {
    return { error: 'Weight and height must be valid finite numbers.' };
  }

  if (weight <= 0 || height <= 0) {
    return { error: 'Weight and height must be strictly greater than 0.' };
  }

  return { weight, height };
}

function calculateBmi(weightKg, heightCm) {
  const heightMeters = heightCm / 100;
  const rawBmi = weightKg / (heightMeters * heightMeters);
  const bmi = Number(rawBmi.toFixed(2));

  let category;
  let cssClass;
  let message;

  if (bmi < 18.5) {
    category = 'Underweight';
    cssClass = 'underweight';
    message = `Your BMI indicates you are underweight (calculated from ${weightKg} kg and ${heightCm} cm).`;
  } else if (bmi < 24.9) {
    category = 'Normal weight';
    cssClass = 'normal';
    message = `Your BMI is within the normal weight range (calculated from ${weightKg} kg and ${heightCm} cm).`;
  } else if (bmi < 25) {
    category = 'Overweight';
    cssClass = 'overweight';
    message = `Your BMI is slightly above the normal range (calculated from ${weightKg} kg and ${heightCm} cm).`;
  } else if (bmi < 29.9) {
    category = 'Overweight';
    cssClass = 'overweight';
    message = `Your BMI indicates you are overweight (calculated from ${weightKg} kg and ${heightCm} cm).`;
  } else {
    category = 'Obese';
    cssClass = 'obese';
    message = `Your BMI indicates obesity (calculated from ${weightKg} kg and ${heightCm} cm).`;
  }

  return { bmi, category, cssClass, message };
}

module.exports = { validateBmiInputs, calculateBmi };