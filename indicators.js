function calculateRSI(closes, period = 14) {
  let gains = 0, losses = 0;
  for (let i = 1; i < period + 1; i++) {
    let diff = closes[i] - closes[i-1];
    if (diff >= 0) gains += diff;
    else losses -= diff;
  }
  let avgGain = gains / period;
  let avgLoss = losses / period;
  if (avgLoss === 0) return 100;
  let rs = avgGain / avgLoss;
  return 100 - (100 / (1 + rs));
}

function calculateFibo(closes) {
  const high = Math.max(...closes);
  const low = Math.min(...closes);
  return {
    f618: (high - (high - low) * 0.618).toFixed(2),
    support: low.toFixed(2),
    resistance: high.toFixed(2)
  };
}
