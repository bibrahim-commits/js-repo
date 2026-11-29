// 1. Select the elements
const weightInput = document.querySelector('#weight');
const heightInput = document.querySelector('#height');
const calcBtn = document.querySelector('#calc-btn');
const resetBtn = document.querySelector('#reset-btn');
const resultBox = document.querySelector('#result');
const bmiValue = document.querySelector('#bmi-value');
const bmiCategory = document.querySelector('#bmi-category');

// 2. Work out the category from the BMI number
function getCategory(bmi) {
  if (bmi < 18.5) return { text: 'Underweight', cls: 'underweight' };
  if (bmi < 25) return { text: 'Normal weight', cls: 'normal' };
  if (bmi < 30) return { text: 'Overweight', cls: 'overweight' };
  return { text: 'Obese', cls: 'obese' };
}

// 3. Calculate and show the result
function calculateBMI() {
  const weight = parseFloat(weightInput.value);
  const heightCm = parseFloat(heightInput.value);

  // Check the inputs
  if (!weight || !heightCm || weight <= 0 || heightCm <= 0) {
    resultBox.classList.remove('hidden');
    bmiValue.textContent = '';
    bmiCategory.textContent = 'Please enter a valid weight and height.';
    bmiCategory.className = 'bmi-category';
    return;
  }

  const heightM = heightCm / 100;
  const bmi = weight / (heightM * heightM);
  const category = getCategory(bmi);

  bmiValue.textContent = bmi.toFixed(1);
  bmiCategory.textContent = category.text;
  bmiCategory.className = 'bmi-category ' + category.cls;
  resultBox.classList.remove('hidden');
}

// 4. Clear everything
function resetForm() {
  weightInput.value = '';
  heightInput.value = '';
  resultBox.classList.add('hidden');
  weightInput.focus();
}

// 5. Connect the buttons (and the Enter key)
calcBtn.addEventListener('click', calculateBMI);
resetBtn.addEventListener('click', resetForm);

[weightInput, heightInput].forEach(function (input) {
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') calculateBMI();
  });
});