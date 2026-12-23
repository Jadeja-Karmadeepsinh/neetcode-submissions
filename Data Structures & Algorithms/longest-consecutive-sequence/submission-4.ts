class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        //add all the elements in set
        //best = 1
        //iterate over the nums
        //if num - 1 doenst exsist in set means start of sequence
        //currNum = num and currStreak = 1
        //while currNum + 1 exsists in set
        //currStreak++, currNum++
        //when while loop ends update best = max(best, currStreak)
        if(nums.length === 0) {
            return 0;
        }

        const numSet = new Set<number>(nums);
        let bestStreak = 1;

        for(const num of numSet) {
            if(!numSet.has(num - 1)) {
                let currNum = num;
                let currStreak = 1;

                while(numSet.has(currNum + 1)) {
                    currStreak++;
                    currNum++;
                }

                bestStreak = Math.max(bestStreak, currStreak);
            }
        }

        return bestStreak;
    }
}
