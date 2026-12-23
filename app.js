// app.js

import {
  calculatePips,
  calculatePipValue,
  calculateProfit,
  calculateMargin,
  calculateSpread
} from "./calculations.js";

const entry = document.getElementById("entry");
const exit = document.getElementById("exit");
const lot = document.getElementById("lot");
const leverage = document.getElementById("leverage");
const bid = document.getElementById("bid");
const ask = document.getElementById("ask");
const tradeType = document.getElementById("type");

const pipsEl = document.getElementById("pips");
const profitEl = document.getElementById("profit");
const marginEl = document.getElementById("margin");
const spreadEl = document.getElementById("spread");

function update() {
  const entryVal = parseFloat(entry.value);
  const exitVal = parseFloat(exit.value);
  const lotVal = parseFloat(lot.value);
  const leverageVal = parseFloat(leverage.value);
  const bidVal = parseFloat(bid.value);
  const askVal = parseFloat(ask.value);

  if (!entryVal || !exitVal || !lotVal || !leverageVal) return;

  const pips = calculatePips(entryVal, exitVal);
  const pipValue = calculatePipValue(lotVal);
  const profit = calculateProfit(pips, pipValue, tradeType.value, entryVal, exitVal);
  const margin = calculateMargin(lotVal, entryVal, leverageVal);
  const spread = calculateSpread(bidVal, askVal, pipValue);

  pipsEl.innerText = pips.toFixed(1);
  profitEl.innerText = profit.toFixed(2);
  marginEl.innerText = margin.toFixed(2);
  spreadEl.innerText = spread.toFixed(2);
}

document.querySelectorAll("input, select").forEach(el => {
  el.addEventListener("input", update);
});
