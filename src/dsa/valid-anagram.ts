function isAnagram(s: string, t: string): boolean {
    if (s.length !== t.length) {
        return false;
    }
    const map = new Map<string, number>();
    for (let i = 0; i < s.length; i++) {
        map.set(s[i], (map.get(s[i]) ?? 0) + 1);  // s up
        map.set(t[i], (map.get(t[i]) ?? 0) - 1);  // t down 
    }
    for (const count of map.values()) {
        if (count !== 0) {
            return false
        }
    }
    return true;
}

console.log(isAnagram("anagram", "nagaram")); // expected true
console.log(isAnagram("rat", "car"));         // expected false
console.log(isAnagram("listen", "silent"));   // expected true