class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let map = new Map();
        for (let i = 0; i < nums.length; i++) {
            const diff = target - nums[i]
            map.set(diff, i)
        }
        console.log(map)
        for (let i = 0; i < nums.length; i++) {
            if (map.has(nums[i]) && map.get(nums[i]) !== i) {
                return [map.get(nums[i]), i]
            }
        }
    }
}
