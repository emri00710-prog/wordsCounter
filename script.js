console.clear();
const textArea = document.querySelector(".inputs");
const chars = document.querySelector(".target2");
const words = document.querySelector(".target1");
const spaces = document.querySelector(".target3");
const abr = document.querySelector(".target4");
textArea.addEventListener("input", () => {
  chars.textContent = textArea.value.length;
  words.textContent = textArea.value.split(" ").filter((i) => i).length;
  console.log();
  spaces.textContent = textArea.value
    .split("")
    .filter((item) => item == " ").length;
  abr.textContent = textArea.value
    .split(" ")
    .filter(
      (item) =>
        item.split("").every((char) => char.toUpperCase() == char) && item
    ).lenght;
});
let letter = "a";
console.log(letter.toLowerCase());
console.log(letter.toUpperCase());
if (letter.toUpperCase() == letter) {
  console.log(true);
}
