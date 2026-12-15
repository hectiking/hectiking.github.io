const tipForm = document.querySelector("#tip-form");
const billInput = document.querySelector("#bill");
const tipInput = document.querySelector("#tip");
const tipOutput = document.querySelector("#tip-output");
const peopleInput = document.querySelector("#people");
const perPerson = document.querySelector("#per-person");
const tipAmount = document.querySelector("#tip-amount");
const tipTotal = document.querySelector("#tip-total");
const peopleResult = document.querySelector("#people-result");
const resetButton = document.querySelector("#reset-tip");
const presetButtons = [...document.querySelectorAll("[data-tip]")];

let currencyFormatter;

try {
  currencyFormatter = new Intl.NumberFormat("es-CU", {
    style: "currency",
    currency: "CUP",
    currencyDisplay: "code",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
} catch (error) {
  currencyFormatter = new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "CUP",
    currencyDisplay: "code",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function formatMoney(value) {
  return currencyFormatter.format(Number.isFinite(value) ? value : 0);
}

function parseAmount(value) {
  const normalized = String(value).replace(",", ".");
  const amount = Number.parseFloat(normalized);

  return Number.isFinite(amount) && amount >= 0 ? amount : 0;
}

function normalizePeople(value) {
  const people = Math.floor(Number(value));

  if (!Number.isFinite(people) || people < 1) return 1;
  return Math.min(people, 50);
}

function updateCalculation() {
  const bill = parseAmount(billInput.value);
  const percent = Number(tipInput.value);
  const people = normalizePeople(peopleInput.value);
  const tip = bill * (percent / 100);
  const total = bill + tip;
  const share = total / people;

  tipOutput.textContent = `${percent} %`;
  tipAmount.textContent = formatMoney(tip);
  tipTotal.textContent = formatMoney(total);
  peopleResult.textContent = String(people);
  perPerson.textContent = formatMoney(share);

  presetButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(Number(button.dataset.tip) === percent));
  });
}

tipForm.addEventListener("submit", (event) => {
  event.preventDefault();
  updateCalculation();
});

[billInput, tipInput, peopleInput].forEach((input) => {
  input.addEventListener("input", updateCalculation);
});

peopleInput.addEventListener("blur", () => {
  peopleInput.value = String(normalizePeople(peopleInput.value));
  updateCalculation();
});

presetButtons.forEach((button) => {
  button.addEventListener("click", () => {
    tipInput.value = button.dataset.tip;
    updateCalculation();
  });
});

resetButton.addEventListener("click", () => {
  tipForm.reset();
  updateCalculation();
  billInput.focus();
});

updateCalculation();
