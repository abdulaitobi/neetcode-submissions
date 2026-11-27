class Solution {
public:
    bool isValid(string s) {
        stack <char> parentheses;

       for(int i = 0; i < s.size(); i++){
            if((s[i] == '(') || (s[i] == '{') || (s[i] == '[')){
                parentheses.push(s[i]);
            }
            else if (parentheses.empty()) {
                return false;
            }
            else if((s[i] == ')') && parentheses.top() == '('){
                parentheses.pop();
            }
            else if((s[i] == '}') && parentheses.top() == '{'){
                parentheses.pop();
            }
            else if((s[i] == ']') && parentheses.top() == '['){
                parentheses.pop();
            }
            else{
                return false;
            }
       } 
        return parentheses.empty();
    }
};
