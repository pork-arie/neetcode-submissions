class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {

        let map = {}

        for(const item of strs){
            const key = item.split('').sort().join("")
            if(!map[key]){
                map[key] = [];
            }
            map[key].push(item)
        }
        return Object.values(map)
    }
}
