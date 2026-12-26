class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        let ans = 0;
        let l = 0;
        const seen = new Set<string>();

        for(let r = 0; r < s.length; r++) {
            while(seen.has(s[r])) {
                seen.delete(s[l]);
                l++;
            }

            seen.add(s[r]);

            const length = r - l + 1;

            ans = Math.max(ans, length);
        }

        return ans;
    }
}
