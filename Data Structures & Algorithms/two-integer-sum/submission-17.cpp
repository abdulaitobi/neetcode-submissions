using namespace std;
class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> values;
        vector<int> result = {};
        for(int i = 0; i < nums.size(); i++){
            if((values.count(target - nums[i]) > 0) && values.at(target - nums[i]) < i){
                result.push_back(values.at(target - nums[i]));
                result.push_back(i);
            }
            else{
                values[nums[i]] = i;
            }
        }  
        return result;
    }
};
