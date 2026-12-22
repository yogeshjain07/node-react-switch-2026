function maxProfit(prices: number[]): number {
    let minPrice = prices[0];
    let profit = 0;
  for (let i = 1; i < prices.length; i++) {
    minPrice = Math.min(minPrice, prices[i]);
    profit = Math.max(profit, prices[i] - minPrice);
  }
  return profit;
}

console.log(maxProfit([7, 1, 5, 3, 6, 4])); // expected 5 (buy 1, sell 6)
console.log(maxProfit([7, 6, 4, 3, 1]));    // expected 0 (price only falls)
console.log(maxProfit([2, 4, 1]));          // expected 2 (buy 2, sell 4)