class Solution {
public:
    bool hasDuplicate(vector<int>& nums) {
        unordered_map<int, int> seen;
        bool result = false;

        for(int i = 0; i < nums.size(); i++){
            if(seen.count(nums[i]) > 0){
                result = true;
                return result;
            }
            else{
                seen[nums[i]] = i;
            }
        }

        return result;
    }
};