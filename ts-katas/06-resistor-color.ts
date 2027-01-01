const colorCode = (color: string): number => 
    COLORS.indexOf(color)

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

console.log(colorCode("black")); // 0
