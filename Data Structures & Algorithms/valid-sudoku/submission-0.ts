class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board: string[][]): boolean {
        const rows: Set<string>[] = Array.from(
            { length: 9 },
            () => new Set<string>()
        );

        const cols: Set<string>[] = Array.from(
            { length: 9 },
            () => new Set<string>()
        );

        const boxes: Set<string>[] = Array.from(
            { length: 9 },
            () => new Set<string>()
        );

        for(let row = 0; row < board.length; row++) {
            for(let col = 0; col < board[row].length; col++) {
                if(board[row][col] === ".") {
                    continue;
                }

                const val = board[row][col];
                const boxNum = Math.floor(row / 3) * 3 + Math.floor(col / 3);

                if(rows[row].has(val) || cols[col].has(val) || boxes[boxNum].has(val)) {
                    return false;
                }

                rows[row].add(val);
                cols[col].add(val);
                boxes[boxNum].add(val);
            }
        }

        return true;
    }
}
