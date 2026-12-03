class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length != t.length){
            return false
        }
        let sMap = new Map()
        let tMap = new Map()

        for(let i = 0; i < s.length; i ++){
            if(sMap.has(s.charAt(i))){
                let temp = sMap.get(s.charAt(i))
                temp ++
                sMap.set(s.charAt(i), temp)
            }
            else{
                sMap.set(s.charAt(i), 0)
            }
        }
        for(let i = 0; i < s.length; i ++){
            if(tMap.has(t.charAt(i))){
                let temp = tMap.get(t.charAt(i))
                temp ++
                tMap.set(t.charAt(i), temp)
            }
            else{
                tMap.set(t.charAt(i), 0)
            }
        }

        for(const key of sMap.keys()){
            if(!tMap.has(key)){
                return false
            }
            if(tMap.get(key) != sMap.get(key)){
                return false
            }
        }

        return true
    }
}
