class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        //create a hashmap with array elements as key value count
        //iterate over map to find element who are k times 
        //return that array
        
        const hashMap: { [key: number]: number } = {};

        for(const num of nums) {
            const val = (hashMap[num] || 0) + 1;
            hashMap[num] = val;
        }

        const sortedKey = Object.keys(hashMap).sort((a, b) => hashMap[Number(b)] - hashMap[Number(a)]);

        return sortedKey.slice(0, k).map(Number);
    }
}
