var lengthOfLongestSubstring = function(s) {
    if (s.length===0) return 0
    let obj = {}
    obj[s[0]] = 0
    let a=0
    let b=1
    let maxLength = 1
    while(b<s.length) {
        
        if(obj[s[b]]===undefined || obj[s[b]]<a) {

            maxLength = Math.max(maxLength,s.slice(a,b+1).length)
            
        } else {
            a=obj[s[b]]+1
        }
        obj[s[b]] = b
        b++
    }
    return maxLength
};

let s = "tmmzuxt"
console.log(lengthOfLongestSubstring(s))