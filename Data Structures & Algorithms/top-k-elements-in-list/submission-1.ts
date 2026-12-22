class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        //create a hashmap with array elements as key value count
        //sort the hashmap with keys in desending order of the frequency 
        //return top k frequency keys 
        
        const hashMap: { [key: number]: number } = {};

        for(const num of nums) {
            const val = (hashMap[num] || 0) + 1;
            hashMap[num] = val;
        }

        const sortedKey = Object.keys(hashMap).sort((a, b) => hashMap[Number(b)] - hashMap[Number(a)]);

        return sortedKey.slice(0, k).map(Number);
    }
}
