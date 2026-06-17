function word(word, segment1, segment2) {
    const available = segment1 + segment2;
    const letterCounts = {};
    
    for (const char of available) {
        letterCounts[char] = (letterCounts[char] || 0) + 1;
    }    
    for (const char of word) {
        if (!letterCounts[char] || letterCounts[char] <= 0) {
            return false;
        }
        letterCounts[char]--;
    }
    
    return true;
}

console.log(word('umpk', 'um', 'pk'));
console.log(word('umpk', 'u', 'pkm'));
console.log(word('umpk', 'ym', 'pk'));
