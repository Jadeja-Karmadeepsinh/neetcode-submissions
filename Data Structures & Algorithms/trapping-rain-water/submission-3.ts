class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        let ans = 0;
        let l = 0;
        let r = height.length - 1;
        let leftMax = 0;
        let rightMax = 0;

        while(l < r) {
            if(height[l] <= height[r]) {
                leftMax = Math.max(height[l], leftMax);
                ans = ans + (leftMax - height[l]);
                l++;
            }else {
                rightMax = Math.max(height[r], rightMax);
                ans = ans + (rightMax - height[r]);
                r--;
            }
        }

        return ans;
    }
}
