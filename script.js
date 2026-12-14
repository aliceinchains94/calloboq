
for (let i = 0; i < 60; i++) {
  const star = document.createElement("div");
  star.className = "star";
  const size = Math.random() * 3 + 1;
  star.style.width = size + "px";
  star.style.height = size + "px";
  star.style.left = Math.random() * 100 + "vw";
  star.style.animationDuration = (Math.random() * 40 + 40) + "s";   // slow
  star.style.animationDelay = "-" + Math.random() * 80 + "s";
  document.body.appendChild(star);
}

const heads = document.querySelectorAll(".head");
const counter = document.getElementById("counter");
let dropped = 0;

heads.forEach(function (head) {
  head.addEventListener("click", function () {

    const spot = head.getBoundingClientRect();


    const copy = document.createElement("img");
    copy.src = "head.png";
    copy.className = "falling";
    copy.style.width = spot.width + "px";
    copy.style.left = spot.left + "px";
    copy.style.top = spot.top + "px";
    document.body.appendChild(copy);
    setTimeout(function () { copy.remove(); }, 1500);


    head.style.visibility = "hidden";


    for (let i = 0; i < 3; i++) {
      const word = document.createElement("div");
      word.className = "he";
      word.textContent = "HE";
      word.style.left = (spot.left + 10 + i * 35) + "px";
      word.style.top = (spot.top + spot.height / 2) + "px";
      word.style.animationDelay = (i * 0.3) + "s";
      document.body.appendChild(word);
      setTimeout(function () { word.remove(); }, 3000);
    }

    dropped++;
    counter.textContent = dropped + " / " + heads.length;
  });
});


function resetBouquet() {
  heads.forEach(function (head) {
    head.style.visibility = "visible";
  });
  dropped = 0;
  counter.textContent = "0 / " + heads.length;
}