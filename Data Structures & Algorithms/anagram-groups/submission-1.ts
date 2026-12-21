class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const signMap = new Map<string, string[]>();

        for(const str of strs) {
            const sorted = str.split("").sort().join();

            if(!signMap.has(sorted)) {
                signMap.set(sorted, []);
            }

            signMap.get(sorted).push(str);
        }

        return Array.from(signMap.values());
    }
}
