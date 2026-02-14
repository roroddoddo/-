const data = [
  { quarter: "2025-Q3", dividend: 361 },
  { quarter: "2025-Q2", dividend: 361 },
  { quarter: "2025-Q1", dividend: 361 },
  { quarter: "2024-Q4", dividend: 361 },
  { quarter: "2024-Q3", dividend: 361 },
  { quarter: "2024-Q2", dividend: 361 },
  { quarter: "2024-Q1", dividend: 361 },
  { quarter: "2023-Q4", dividend: 361 }
];

const quarterSelect = document.getElementById("quarter");
const tbody = document.getElementById("history-table");
const result = document.getElementById("result");

for (const row of data) {
  const option = document.createElement("option");
  option.value = row.quarter;
  option.textContent = `${row.quarter} (${row.dividend.toLocaleString()}원)`;
  quarterSelect.appendChild(option);

  const tr = document.createElement("tr");
  tr.innerHTML = `<td>${row.quarter}</td><td>${row.dividend.toLocaleString()}원</td>`;
  tbody.appendChild(tr);
}

document.getElementById("dividend-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const shares = Number(document.getElementById("shares").value);
  const selectedQuarter = quarterSelect.value;
  const item = data.find((d) => d.quarter === selectedQuarter);

  if (!item || shares <= 0) {
    result.textContent = "유효한 주식 수를 입력해 주세요.";
    return;
  }

  const gross = shares * item.dividend;
  result.textContent = `${shares.toLocaleString()}주 × ${item.dividend.toLocaleString()}원 = 예상 배당금 ${gross.toLocaleString()}원`;
});

document.getElementById("year").textContent = new Date().getFullYear();
