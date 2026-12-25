class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        //leftMax, rightMax approach with array
        //make array for leftMax
        //makr array for rightMax
        const n = height.length;

        if (n === 0) {
            return 0;
        }

        const leftMax: number[] = Array.from({ length: n });
        const rightMax: number[] = Array.from({ length: n });
        let ans = 0;

        //leftMax array
        let leftMaxNum = height[0];
        leftMax[0] = height[0];

        for(let i = 1; i < n; i++) {
            leftMaxNum = Math.max(height[i], leftMaxNum);
            leftMax[i] = leftMaxNum;
        }

        //rightMax array
        let rightMaxNum = height[n - 1];
        rightMax[n - 1] = height[n - 1];

        for(let i = n - 2; i >= 0; i--) {
            rightMaxNum = Math.max(height[i], rightMaxNum);
            rightMax[i] = rightMaxNum;
        }

        //now iterrate over the array and calculate water
        for(let i = 0; i < n; i++) {
            let water = Math.min(leftMax[i], rightMax[i]) - height[i];
            ans += water;
        }

        return ans;
    }
}
