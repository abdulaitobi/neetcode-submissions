class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let map = new Map()
        let res = []
        for(let i = 0; i < strs.length; i++){
            let array = new Array(26).fill(0);
            for(let j = 0; j < strs[i].length; j++){
                array[strs[i].charCodeAt(j) - 'a'.charCodeAt(0)] += 1
            }
            const key = array.join(",");
            if(!map.has(key)){
                let group = []
                group.push(strs[i])
                map.set(key, group)
            }
            else{
                map.get(key).push(strs[i])
            }
        }
        for(const value of map.values()){
            res.push(value)
        }
        return res
    }
}
