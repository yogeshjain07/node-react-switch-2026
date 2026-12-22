import { log } from "node:console";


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
function twoSumFast(nums: number[], target: number): number[] {
    const seen = new Map<number, number>();
  for (let i= 0; i < nums.length ; i++) {
    const needed = target - nums[i];    
        if(seen.has(needed)){
            return[seen.get(needed)!,i];
        }else{
            seen.set(nums[i], i);
        }
    }
  return [];
}


console.log(twoSumFast([2, 7, 11, 15], 9)); // expected [0, 1]
console.log(twoSumFast([3, 2, 4], 6));      // expected [1, 2]
console.log(twoSumFast([3, 3], 6));         // expected [0, 1]