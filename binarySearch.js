var search = function(nums, target) {
    let l = 0
    let r = nums.length-1
    while (r>=l) {
        let mid = Math.floor((l+r)/2)
        if (nums[mid] === target) {
            return mid
        } else {
            if (nums[mid]>target) {
                r=mid-1
            } else {
                l=mid+1
            }
        }
    }
    return -1
};

let nums = [3, 5, 7, 9, 11]
let target = 9
let res = search(nums, target)
console.log(res)