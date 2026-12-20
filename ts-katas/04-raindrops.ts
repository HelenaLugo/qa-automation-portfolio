function convert(num: number): string {
    let sound: string = "";

    if (num % 3 === 0) {
        sound += "Pling";
    }
    if (num % 5 === 0) {
        sound += "Plang";
    }
    if (num % 7 === 0) {
        sound += "Plong";
    }
    if (num % 3 === 0 || num % 5 === 0 || num % 7 === 0) {
        return sound;
    }
    return `${num}`;
}

console.log(convert(28));
console.log(convert(30));
console.log(convert(34));


//Shorter version
function convertShorter(num: number): string {
    let sound: string = "";
    if (num % 3 === 0) sound += "Pling";
    if (num % 5 === 0) sound += "Plang";
    if (num % 7 === 0) sound += "Plong";
    if (sound === "") {
        return `${num}`;
    }
    return sound;
}

console.log(convertShorter(28));
console.log(convertShorter(30));
console.log(convertShorter(34));
