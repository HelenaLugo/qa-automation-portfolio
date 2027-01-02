function decodedValue(colors: string[]): number {
    const first = COLORS.indexOf(colors[0] ?? "");
    const second = COLORS.indexOf(colors[1] ?? "");

    return ((first * 10) + second);
}


const COLORS = [
    "black",
    "brown",
    "red",
    "orange",
    "yellow",
    "green",
    "blue",
    "violet",
    "grey",
    "white",
];

console.log(decodedValue(["brown", "green"])); // 15
console.log(decodedValue(["yellow", "violet"])); // 47
console.log(decodedValue(["blue", "grey"])); // 68
console.log(decodedValue(["blue", "grey", "pink"])); // 68
console.log(decodedValue([])); // -11 (Error handling will be added later)
