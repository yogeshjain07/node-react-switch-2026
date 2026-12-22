

function twoSum(nums: number[], target: number): number[] {
  for (let i= 0; i < nums.length ; i++) {
    for(let j = (i+1); j <nums.length; j++ ){
        if(target == (nums[i]+nums[j])){
            return [i,j];
        }
        }
    }
  return [];
}

console.log(twoSum([2, 7, 11, 15], 9)); // expected [0, 1]
console.log(twoSum([3, 2, 4], 6));      // expected [1, 2]
console.log(twoSum([3, 3], 6));         // expected [0, 1]