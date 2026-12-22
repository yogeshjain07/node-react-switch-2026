function containsDuplicate(nums: number[]): boolean {
  const seen = new Set<number>();
  for(let i = 0; i<nums.length;i++){
    if(seen.has(nums[i])){
        return true
    }else{
        seen.add(nums[i]);
    }
  }
  return false;
}

console.log(containsDuplicate([1, 2, 3, 1])); // expected true
console.log(containsDuplicate([1, 2, 3, 4])); // expected false
console.log(containsDuplicate([1, 1, 1, 3, 3, 4, 3, 2, 4, 2])); // expected true