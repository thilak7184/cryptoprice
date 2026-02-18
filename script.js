const coins = ["bitcoin", "ethereum", "solana", "dogecoin"];
const grid = document.getElementById("grid");

async function fetchData() {
  try {
    const response = await fetch(
      `https://api.coingecko.com/api/v3/coins/markets?vs_currency=inr&ids=${coins.join(",")}&sparkline=true`
    );

    const data = await response.json();
    grid.innerHTML = "";

    data.forEach(coin => {
      const trendClass =
        coin.price_change_percentage_24h >= 0 ? "up" : "down";

      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <div class="top">
          <img src="${coin.image}">
          <div class="name">${coin.name}</div>
          <div class="rank">Rank #${coin.market_cap_rank}</div>
        </div>

        <div class="price">₹ ${coin.current_price.toLocaleString()}</div>

        <div class="change ${trendClass}">
          ${coin.price_change_percentage_24h.toFixed(2)}% (24h)
        </div>

        <div class="stats">
          Market Cap: ₹ ${coin.market_cap.toLocaleString()} <br>
          Volume: ₹ ${coin.total_volume.toLocaleString()}
        </div>

        <canvas id="chart-${coin.id}" height="60"></canvas>
      `;

      grid.appendChild(card);
      renderChart(`chart-${coin.id}`, coin.sparkline_in_7d.price);
    });

  } catch (error) {
    grid.innerHTML = "Error loading market data";
    console.log(error);
  }
}

function renderChart(id, prices) {
  const ctx = document.getElementById(id);

  new Chart(ctx, {
    type: "line",
    data: {
      labels: prices.map(() => ""),
      datasets: [{
        data: prices,
        borderWidth: 2,
        pointRadius: 0,
        tension: 0.35
      }]
    },
    options: {
      plugins: { legend: { display: false } },
      scales: {
        x: { display: false },
        y: { display: false }
      }
    }
  });
}

fetchData();

/* Professional refresh interval */
setInterval(fetchData, 30000); // 30 seconds
