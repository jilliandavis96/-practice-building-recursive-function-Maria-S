function reverseString(word) {
    if (word.length <= 1) {
        return word;
    }
    
    return word[word.length - 1] + reverseString(word.slice(0, -1));
}

console.log(reverseString("hello"));      // Outputs: "olleh"
console.log(reverseString("recursion"));  // Outputs: "noisrucer"
console.log(reverseString("a"));          // Outputs: "a"
console.log(reverseString(""));           // Outputs: ""