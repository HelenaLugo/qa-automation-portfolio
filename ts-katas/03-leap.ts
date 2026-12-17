function isLeap(year: number): boolean {
    if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
        return true;
    }
    return false;
}
console.log(isLeap(2020));
console.log(isLeap(1900));
console.log(isLeap(2000));

// Shorter version
function isLeapShorter(year: number): boolean {
    return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}
console.log(isLeapShorter(2020));
console.log(isLeapShorter(1900));
console.log(isLeapShorter(2000));
