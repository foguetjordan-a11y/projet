const form = document.getElementById("mortgageForm");
const clearBtn = document.getElementById("clearBtn");

const emptyResults = document.getElementById("emptyResults");
const results = document.getElementById("results");

const monthlyPaymentEl = document.getElementById("monthlyPayment");
const totalPaymentEl = document.getElementById("totalPayment");

function formatMoney(value) {
  return `£${value.toLocaleString("en-GB", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let valid = true;

  const amount = document.getElementById("amount");
  const term = document.getElementById("term");
  const rate = document.getElementById("rate");

  [amount, term, rate].forEach(input => {
    const group = input.parentElement;
    if (!input.value) {
      group.classList.add("invalid");
      valid = false;
    } else {
      group.classList.remove("invalid");
    }
  });

  if (!valid) return;

  const principal = Number(amount.value);
  const years = Number(term.value);
  const interestRate = Number(rate.value) / 100;
  const type = document.querySelector("input[name='type']:checked").value;

  const months = years * 12;
  const monthlyRate = interestRate / 12;

  let monthlyPayment;

  if (type === "repayment") {
    monthlyPayment =
      (principal * monthlyRate) /
      (1 - Math.pow(1 + monthlyRate, -months));
  } else {
    monthlyPayment = principal * monthlyRate;
  }

  const totalPayment = monthlyPayment * months;

  monthlyPaymentEl.textContent = formatMoney(monthlyPayment);
  totalPaymentEl.textContent = formatMoney(totalPayment);

  emptyResults.classList.add("hidden");
  results.classList.remove("hidden");
});

clearBtn.addEventListener("click", () => {
  form.reset();
  document
    .querySelectorAll(".form-group")
    .forEach(g => g.classList.remove("invalid"));

  results.classList.add("hidden");
  emptyResults.classList.remove("hidden");
});
