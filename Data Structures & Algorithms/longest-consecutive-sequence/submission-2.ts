class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        //sort the array and see the longest subsequence
        if(nums.length === 0) {
            return 0;
        }
        const sortedArr = nums.sort((a, b) => a - b);
        let currentCount = 1;
        let ans = 1;

        for(let i = 1; i < sortedArr.length; i++) {
            if(sortedArr[i] === sortedArr[i - 1]) {
                continue;
            }

            if(sortedArr[i] === sortedArr[i - 1] + 1) {
                currentCount++;
            }

            if(sortedArr[i] !== sortedArr[i - 1] + 1) {
                ans = Math.max(ans, currentCount);
                currentCount = 1;
            }
        }

        return Math.max(ans, currentCount);
    }
}
