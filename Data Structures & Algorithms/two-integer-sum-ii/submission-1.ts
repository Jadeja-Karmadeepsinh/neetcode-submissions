class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers: number[], target: number): number[] {
        //non decresing means we can move pointers based on result
        //take 2 pointers l = 0 and r = n - 1
        //check l + r if < target move l++
        //check l + r if > target move r--
        //check l + r === target return [l, r]

        let l = 0;
        let r = numbers.length - 1;

        while (l < r) {
            const sum = numbers[l] + numbers[r];

            if (sum === target) {
                return [l + 1, r + 1];
            }

            if (sum < target) {
                l++;
            } else {
                r--;
            }
        }

        return [-1, -1];
    }
}
