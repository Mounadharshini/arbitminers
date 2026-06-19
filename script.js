function toggleTheme() {
    document.body.classList.toggle("dark-mode");
    document.body.classList.toggle("light-mode");
}
document.getElementById("themeToggleBtn").addEventListener("click", function () {
    if (this.textContent === "DARK") {
        this.textContent = "LIGHT";
    } else {
        this.textContent = "DARK";
    }
});


// Live Clock
setInterval(() => {
    const now = new Date();
    document.getElementById("clock").textContent = now.toLocaleTimeString();
}, 1000);

function simulateArbitrage() {
    const coin = document.getElementById("coinSelect").value;
    const amount = parseFloat(document.getElementById("tradeAmount").value);
    const fee = parseFloat(document.getElementById("feePercent").value) / 100;

    const exchanges = ["Binance", "Coinbase", "Kraken"];
    const results = [];

    const basePrice = 10000 + Math.random() * 5000;

    exchanges.forEach((ex) => {
        const buyPrice = +(basePrice + (Math.random() - 0.5) * 1000).toFixed(2);
        const sellPrice = +(buyPrice + (Math.random() - 0.3) * 1000).toFixed(2);

        const grossProfit = (sellPrice - buyPrice) * (amount / buyPrice);
        const feeCost = amount * fee * 2;
        const netProfit = (grossProfit - feeCost).toFixed(2);

        results.push({
            exchange: ex,
            buyPrice,
            sellPrice,
            netProfit,
        });
    });

    const bestProfit = Math.max(...results.map(r => r.netProfit));
    const table = document.getElementById("resultsTable");
    table.innerHTML = "";

    results.forEach((r) => {
        const row = document.createElement("tr");
        if (parseFloat(r.netProfit) == bestProfit) row.classList.add("highlight");
        row.innerHTML = `
        <td>${r.exchange}</td>
        <td>$${r.buyPrice}</td>
        <td>$${r.sellPrice}</td>
        <td>$${r.netProfit}</td>
      `;
        table.appendChild(row);
    });

    // Save results for CSV
    window.latestResults = results;
}

function downloadCSV() {
    if (!window.latestResults) return alert("Please run a simulation first.");
    const rows = [
        ["Exchange", "Buy Price", "Sell Price", "Profit After Fee"],
        ...window.latestResults.map(r => [r.exchange, r.buyPrice, r.sellPrice, r.netProfit])
    ];
    const csvContent = rows.map(r => r.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "arbitrage_report.csv";
    link.click();
}
if (!coinPrices[selectedCoin]) {
  alert("Could not fetch the live price for the selected coin.");
}
