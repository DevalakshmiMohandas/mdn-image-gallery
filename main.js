const displayedImage = document.querySelector(".displayed-img");
const thumbBar = document.querySelector(".thumb-bar");
const btn = document.querySelector("button");
const overlay = document.querySelector(".overlay");

const imageArray = [
  "https://picsum.photos/id/1015/800/500",
  "https://picsum.photos/id/1016/800/500",
  "https://picsum.photos/id/1018/800/500",
  "https://picsum.photos/id/1020/800/500",
  "https://picsum.photos/id/1024/800/500"
];

for (let i = 0; i < imageArray.length; i++) {
  const newImage = document.createElement("img");

  newImage.setAttribute("src", imageArray[i]);

  thumbBar.appendChild(newImage);

  newImage.addEventListener("click", () => {
    displayedImage.src = imageArray[i];
  });
}

btn.addEventListener("click", () => {
  const currentClass = btn.getAttribute("class");

  if (currentClass === "dark") {
    btn.setAttribute("class", "light");
    btn.textContent = "Lighten";
    overlay.style.backgroundColor = "rgba(0,0,0,0.5)";
  } else {
    btn.setAttribute("class", "dark");
    btn.textContent = "Darken";
    overlay.style.backgroundColor = "rgba(0,0,0,0)";
  }
});