class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        let res = []
        nums.sort((a, b) => a - b);

        for(let i = 0; i < nums.length; i++){
            let left = i + 1;
            let right = nums.length - 1;

            while(left < right){
                if(nums[i] + nums[left] + nums[right] == 0){
                    let arr = [nums[i], nums[left], nums[right]]
                    const alreadyExists = res.some(triplet =>
                        triplet[0] === arr[0] &&
                        triplet[1] === arr[1] &&
                        triplet[2] === arr[2]
                    );

                    if (!alreadyExists) {
                        res.push(arr);
                    }
                    left++;
                }
                else if(nums[i] + nums[left] + nums[right] < 0){
                    left ++
                }
                else{
                    right--
                }
            }
        }
        return res
    }
}
        //  3Sum closet
