class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let minPrice = Infinity;
        let maxProfit = 0;

        for(let i = 0; i < prices.length; i++) {
            let profit = prices[i] - minPrice;

            maxProfit = Math.max(profit, maxProfit);

            minPrice = Math.min(prices[i], minPrice);
        }

        return maxProfit;
    }
}
