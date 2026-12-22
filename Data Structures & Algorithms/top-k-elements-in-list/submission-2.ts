class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        //first we need a frequency hashmap to calculate frequency of each array ele
        //then we will use buckets of frequency means
        //bucket: frequency <- list of element that share this same frequency
        //then we itreate over the bucket from the hhighest freq
        //because we want top k most frequent elements
        //so we iterate over buckets till we find k most frequent elements

        const freqMap: { [key: number]: number } = {};
        const bucket: number[][] = Array.from(
            { length: nums.length + 1 },
            () => [] 
        );

        //count freq
        for(const num of nums) {
            freqMap[num] = (freqMap[num] || 0) + 1;
        }

        //make the buckets of frequency
        for(const key in freqMap) {
            bucket[freqMap[key]].push(parseInt(key));
        }

        //iterrate over the bucket from highest frequency
        const ans: number[] = [];
        for(let i = bucket.length - 1; i > 0; i--) {
            for(const num of bucket[i]) {
                ans.push(num);
                if(ans.length === k) {
                    return ans;
                }
            }
        }

        return ans;
    }
}
