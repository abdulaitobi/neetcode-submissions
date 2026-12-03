class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        let res = []
        nums.sort((a, b) => a - b);

        for(let i = 0; i < nums.length; i++){
            if(nums[i] > 0) break;
            if(i > 0 && nums[i] == nums[i - 1]) continue
            let left = i + 1;
            let right = nums.length - 1;

            while(left < right){
                if(nums[i] + nums[left] + nums[right] == 0){
                    let arr = [nums[i], nums[left], nums[right]]
                    res.push(arr)
                    left++;
                    right--;
                    while (left < right && nums[left] === nums[left - 1]) {
                        left++;
                    }
                }
                else if(nums[i] + nums[left] + nums[right] < 0)left ++
                else right--
            }
        }
        return res
    }
}
        //  3Sum closet
