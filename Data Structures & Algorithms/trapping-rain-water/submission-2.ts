class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        const n = height.length;

        if (n === 0) {
            return 0;
        }

        let left = 0;
        let right = n - 1;

        let leftMax = height[left];
        let rightMax = height[right];

        let ans = 0;

        while(left < right) {
            if(leftMax <= rightMax) {
                //move left
                left++;

                leftMax = Math.max(height[left], leftMax);

                ans += leftMax - height[left];
            }else {
                //move right
                right--;

                rightMax = Math.max(height[right], rightMax);

                ans += rightMax - height[right];
            }
        }

        return ans;
    }
}
