function reverse(word: string): string {
    let inverseWord = "";
    for (let index = word.length - 1; index >= 0; index--) {
        inverseWord += word[index];
    }
    return inverseWord;
}

console.log(reverse("stressed"));
console.log(reverse("strops"));
console.log(reverse("racecar"));
console.log(reverse(""));

// Shorter version
function reverseShorter(word: string): string {
    return word.split("").reverse().join("");
}

console.log(reverseShorter("stressed"));
console.log(reverseShorter("strops"));
console.log(reverseShorter("racecar"));
console.log(reverseShorter(""));
