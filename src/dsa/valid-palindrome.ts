function isPalindrome(s: string): boolean {
    let left = 0;
    let right = s.length - 1;
    while (left < right) {
        if(s[left] === s[right]){
            left++;
            right--;
        }else{
            return false
        }
        
    }
  return true;
}

console.log(isPalindrome("racecar")); // expected true
console.log(isPalindrome("hello"));   // expected false
console.log(isPalindrome("madam"));   // expected true
console.log(isPalindrome("ab"));      // expected false