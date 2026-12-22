class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const ans: number[] = [];
        let pref = 1;
        let suff = 1;

        for(let i = 0; i < nums.length; i++) {
            ans[i] = pref;
            pref *= nums[i];
        }    

        for(let i = nums.length - 1; i >= 0; i--) {
            ans[i] = ans[i] * suff;
            suff *= nums[i];
        }

        return ans;
    }
}
