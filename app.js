async function loadChart() {
  const urlParams = new URLSearchParams(window.location.search);
  const symbol = urlParams.get("symbol") || "BTCUSDT";
  document.getElementById("title").innerText = `Analisa ${symbol}`;

  // Fetch candlestick data (6h timeframe)
  const res = await fetch(`https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=6h&limit=150`);
  const data = await res.json();

  const candles = data.map(d => ({
    time: d[0] / 1000,
    open: parseFloat(d[1]),
    high: parseFloat(d[2]),
    low: parseFloat(d[3]),
    close: parseFloat(d[4])
  }));

  // Create chart
  const chart = LightweightCharts.createChart(document.getElementById("chart"), {
    width: document.getElementById("chart").clientWidth,
    height: 400,
    layout: { background: { color: "#fff" }, textColor: "#333" },
    grid: { vertLines: { color: "#eee" }, horzLines: { color: "#eee" } }
  });

  const candleSeries = chart.addCandlestickSeries();
  candleSeries.setData(candles);

  // Indicators
  const closes = candles.map(c => c.close);
  const rsi = calculateRSI(closes, 14);
  const fibo = calculateFibo(closes);

  // Auto analysis
  const lastClose = closes[closes.length - 1];
  let analisa = `Hallo teman-teman Trader,<br><br>
  ${symbol} saat ini berada di timeframe 6 jam.<br>
  Harga terakhir: <b>$${lastClose}</b><br><br>
  Analisa Panel:<br>
  - Fibonacci 0.618: $${fibo.f618}<br>
  - Support: $${fibo.support}<br>
  - Resistance: $${fibo.resistance}<br>
  - RSI(14): ${rsi.toFixed(2)}<br>`;

  if (rsi > 70) analisa += "<br>?? Kondisi Overbought (potensi koreksi).";
  else if (rsi < 30) analisa += "<br>? Kondisi Oversold (potensi rebound).";
  else analisa += "<br>?? Kondisi Netral.";

  document.getElementById("analysis").innerHTML = analisa;
}

window.onload = loadChart;
