const menuButtons = document.querySelectorAll('.option');
const breadSelect = document.getElementById('bread');
const sauceSelect = document.getElementById('sauce');
const toppingsInputs = document.querySelectorAll('.toppings-group input[type="checkbox"]');
const summaryText = document.getElementById('summary-text');
const orderButton = document.getElementById('orderButton');

let selectedKebab = 'classic';

function updateSummary() {
  const bread = breadSelect.value;
  const sauce = sauceSelect.value.replace('garlic', 'Garlic Sauce').replace('hot', 'Hot Sauce').replace('yogurt', 'Yogurt Sauce');
  const selectedToppings = Array.from(toppingsInputs)
    .filter(input => input.checked)
    .map(input => input.value);

  const kebabLabel = selectedKebab === 'classic' ? 'Classic Kebab' : selectedKebab === 'spicy' ? 'Spicy Kebab' : 'Veggie Kebab';
  const toppingsText = selectedToppings.length ? selectedToppings.join(', ') : 'no extra toppings';

  summaryText.textContent = `${kebabLabel} in ${bread} with ${toppingsText} and ${sauce}.`;
}

menuButtons.forEach(button => {
  button.addEventListener('click', () => {
    menuButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    selectedKebab = button.dataset.value;
    updateSummary();
  });
});

breadSelect.addEventListener('change', updateSummary);
sauceSelect.addEventListener('change', updateSummary);
toppingsInputs.forEach(input => input.addEventListener('change', updateSummary));

orderButton.addEventListener('click', () => {
  const kebabName = selectedKebab === 'classic' ? 'Classic Kebab' : selectedKebab === 'spicy' ? 'Spicy Kebab' : 'Veggie Kebab';
  alert(`Order placed!\n\n${kebabName} with ${breadSelect.value}, ${Array.from(toppingsInputs).filter(i => i.checked).map(i => i.value).join(', ') || 'no extra toppings'}, and ${sauceSelect.value}.");
});

updateSummary();
