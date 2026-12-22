class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const seenSet = new Set();
        for (let i = 0; i < nums.length; i++) {
            const num = nums[i]
            if (seenSet.has(num)) {
                return true;
            } else {
                seenSet.add(num)
            }
        }
        return false;
    }
}
