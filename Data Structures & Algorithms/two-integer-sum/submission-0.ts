class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const hashMap: { [key: number]: number } = {};

        for(let i = 0; i < nums.length; i++) {
            hashMap[nums[i]] = i;
        }

        for(let i = 0; i < nums.length; i++) {
            let diff = target - nums[i];

            if(hashMap[diff] !== undefined && hashMap[diff] !== i) {
                return [i, hashMap[diff]];
            }
        }

        return [];
    }
}
