class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        // Convert the string to lowercase
        // Remove all non-alphanumeric characters
        const cleaned = s.toLowerCase().replace(/[^a-z0-9]/g, '');

        // Copy the cleaned string and reverse it
        const reversed = cleaned.split("").reverse().join("");

        // Compare both strings and return the result
        return cleaned === reversed;
    }
}
