class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        let l = 0;
        let r = s.length - 1;

        while(l < r) {
            // Keep moving left until an alphanumeric character is found
            while(l < r && !/[a-z0-9]/i.test(s[l])) {
                l++;
            }

            // Keep moving right until an alphanumeric character is found
            while(l < r && !/[a-z0-9]/i.test(s[r])) {
                r--;
            }

            // Compare characters
            if(s[l].toLowerCase() !== s[r].toLowerCase()) {
                return false;
            }

            l++;
            r--;
        }

        return true;
    }
}
