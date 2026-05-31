// Static last-close prices for Mag7 (2025-05-30)
// Replace with live API calls in a future phase
const MAG7_STATIC = [
  { symbol: "AAPL", price: 211.26, change: 1.24 },
  { symbol: "MSFT", price: 453.31, change: -0.87 },
  { symbol: "GOOGL", price: 178.85, change: 2.11 },
  { symbol: "AMZN", price: 201.30, change: -1.45 },
  { symbol: "META", price: 626.64, change: 3.52 },
  { symbol: "TSLA", price: 355.79, change: -5.21 },
  { symbol: "NVDA", price: 135.40, change: 4.87 }
];

const NEWS_STATIC = [
  "Fed signals no rate cuts before Q4 amid sticky inflation",
  "OpenAI raises $40B at $300B valuation in SoftBank-led round",
  "Apple's M4 MacBook Air breaks pre-order records across Asia",
  "Tesla Cybertruck recall expanded to 46,000 units over wiper fault",
  "Amazon AWS outage disrupts streaming and banking for 3 hours",
  "Microsoft and Google in bidding war for fintech startup Plaid",
  "NVIDIA Blackwell GPU supply constrained through end of 2025"
];

// Expose for both extension (content.js) and standalone preview
if (typeof module !== "undefined") {
  module.exports = { MAG7_STATIC, NEWS_STATIC };
}
