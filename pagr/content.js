// Pagr — content script
// Injects the ticker bar and populates it from chrome.storage (set by background.js)

const SCROLL_SPEED_PX_PER_SEC = 80;

function formatChange(change) {
  const sign = change >= 0 ? "+" : "";
  return `${sign}${change.toFixed(2)}%`;
}

function buildStockItem(stock) {
  const item = document.createElement("span");
  item.className = "pagr-item";

  const symbol = document.createElement("span");
  symbol.className = "pagr-symbol";
  symbol.textContent = stock.symbol;

  const price = document.createElement("span");
  price.className = "pagr-price";
  price.textContent = `$${stock.price.toFixed(2)}`;

  const change = document.createElement("span");
  const dir = stock.change > 0 ? "up" : stock.change < 0 ? "down" : "flat";
  change.className = `pagr-change ${dir}`;
  change.textContent = formatChange(stock.change);

  item.append(symbol, price, change);
  return item;
}

function buildNewsItem(headline) {
  const item = document.createElement("span");
  item.className = "pagr-item";

  const dot = document.createElement("span");
  dot.className = "pagr-news-dot";

  const text = document.createElement("span");
  text.className = "pagr-news";
  text.textContent = headline;

  item.append(dot, text);
  return item;
}

function buildSeparator() {
  const sep = document.createElement("span");
  sep.className = "pagr-separator";
  sep.textContent = "·";
  return sep;
}

function buildTrackContent(stocks, headlines) {
  const frag = document.createDocumentFragment();
  stocks.forEach((s, i) => {
    frag.appendChild(buildStockItem(s));
    if (i < stocks.length - 1) frag.appendChild(buildSeparator());
  });

  // divider between stocks and news
  const bigSep = document.createElement("span");
  bigSep.className = "pagr-separator";
  bigSep.textContent = "  ▸  ";
  bigSep.style.cssText = "color:#333;padding:0 20px;font-size:11px;";
  frag.appendChild(bigSep);

  headlines.forEach((h, i) => {
    frag.appendChild(buildNewsItem(h));
    if (i < headlines.length - 1) frag.appendChild(buildSeparator());
  });

  return frag;
}

function injectTicker(stocks, headlines) {
  if (document.getElementById("pagr-ticker-root")) return;

  const root = document.createElement("div");
  root.id = "pagr-ticker-root";

  const track = document.createElement("div");
  track.id = "pagr-track";

  const content = buildTrackContent(stocks, headlines);
  track.appendChild(content);

  // Duplicate content for seamless loop
  const clone = content.cloneNode(true);
  track.appendChild(clone);

  root.appendChild(track);
  document.documentElement.prepend(root);

  // Push page body down so ticker doesn't overlap content
  const existing = document.body.style.marginTop;
  if (!existing || parseInt(existing) < 34) {
    document.body.style.marginTop = "34px";
  }

  // Set animation duration based on track width and desired speed
  requestAnimationFrame(() => {
    const halfWidth = track.scrollWidth / 2;
    const duration = halfWidth / SCROLL_SPEED_PX_PER_SEC;
    track.style.animationDuration = `${duration}s`;
  });
}

// Load data from storage (populated by background.js), fall back to defaults
chrome.storage.local.get(["pagr_stocks", "pagr_news"], (result) => {
  const stocks = result.pagr_stocks || [
    { symbol: "AAPL", price: 211.26, change: 1.24 },
    { symbol: "MSFT", price: 453.31, change: -0.87 },
    { symbol: "GOOGL", price: 178.85, change: 2.11 },
    { symbol: "AMZN", price: 201.30, change: -1.45 },
    { symbol: "META", price: 626.64, change: 3.52 },
    { symbol: "TSLA", price: 355.79, change: -5.21 },
    { symbol: "NVDA", price: 135.40, change: 4.87 }
  ];

  const news = result.pagr_news || [
    "Fed signals no rate cuts before Q4 amid sticky inflation",
    "OpenAI raises $40B at $300B valuation in SoftBank-led round",
    "Apple's M4 MacBook Air breaks pre-order records across Asia",
    "Tesla Cybertruck recall expanded to 46,000 units over wiper fault",
    "Amazon AWS outage disrupts streaming and banking for 3 hours"
  ];

  injectTicker(stocks, news);
});
