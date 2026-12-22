class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs: string[]): string {
        //we will do len of str + # + str to encode the string
        let ans = "";
        for(const str of strs) {
            const length = str.length;
            ans = ans + String(length) + "#" + str;
        }

        return ans;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        //first take a pointer i = 0
        //iterate over the encoded string 
        //take a pointer j = i and move it till you find first #
        //now the length of the str is i to j(j excluded)
        //slice the string from j + 1 to j + 1 + length and add to ans list
        //update i to j + 1 + length

        const ans: string[] = [];
        let i = 0;

        while(i < str.length) {
            let j = i;
            while(str[j] !== "#") {
                j++;
            }

            const length = parseInt(str.slice(i, j));

            ans.push(str.slice(j + 1, j + 1 + length));

            i = j + 1 + length;
        }

        return ans;
    }
}
