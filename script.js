// ==========================================
// EDIT ONLY THIS SECTION
// ==========================================
const gardenConfig = {
  title: "A Bouquet for You",
  subtitle: "the things i liked about you 🥴",
  finalHeading: "bhondu 😋",
  finalLetter:
    "if i am being honest these are the things how i express my feelings towards you so this is a big deal for me 🙇 you mean a lot to me tbh. so if u ever feel like he doesn't wanna talk to me and he is bored by me that thing will never happen i swear on my life. so before keeping yourself silent please talk to me if anything bothers you 🐨.\n\nWhenever you want a reminder, just open this link again.",
  signature: "— Yours, Always"
};

const flowers = [
  { id: "f1", bud: "🌷", title: "appki akheeeee........ 🙇", stemHeight: 82, note: "The way you laugh turns even a boring day into a good one." },
  { id: "f2", bud: "🌹", title: "aap bina kuch puche hamari baat sunlena 🙇 ", stemHeight: 104, note: "Thanks for putting up with my moods and still checking in." },
  { id: "f3", bud: "🌻", title: "aapka attitude 😋😋", stemHeight: 90, note: "You bring warmth into every conversation without even trying." },
  { id: "f4", bud: "🌸", title: "aapki smile 😋", stemHeight: 112, note: "Half the things we say wouldn't make sense to anyone else." },
  { id: "f5", bud: "🪻", title: "aapki awaj(2-3 baar hi suni hew phir bhi 😋😋)", stemHeight: 86, note: "My favorite chats are the ones that go way past when we planned to sleep." },
  { id: "f6", bud: "💐", title: "and the last mujhe me itni kami he phir bhi mere sath rehte ho aap 😋", stemHeight: 98, note: "No big speech needed—I'm just really glad it's you." }
];

// ==========================================
// GARDEN LOGIC
// ==========================================
document.getElementById("garden-title").textContent = gardenConfig.title;
document.getElementById("garden-subtitle").textContent = gardenConfig.subtitle;
document.getElementById("letter-heading").textContent = gardenConfig.finalHeading;
document.getElementById("letter-text").textContent = gardenConfig.finalLetter;
document.getElementById("letter-signature").textContent = gardenConfig.signature;

const stage = document.getElementById("garden-stage");
const progressPill = document.getElementById("progress-pill");
const noteFlower = document.getElementById("note-flower");
const noteHeading = document.getElementById("note-heading");
const noteBody = document.getElementById("note-body");
const letterBtn = document.getElementById("letter-btn");
const bloomAllBtn = document.getElementById("bloom-all-btn");
const backdrop = document.getElementById("letter-backdrop");

const bloomed = new Set(JSON.parse(localStorage.getItem("garden_bloomed") || "[]"));
const buttons = [];

function saveAndSync(activeId = null) {
  localStorage.setItem("garden_bloomed", JSON.stringify([...bloomed]));
  progressPill.textContent = `${bloomed.size} / ${flowers.length} bloomed`;

  buttons.forEach(({ id, el }) => {
    el.classList.toggle("bloomed", bloomed.has(id));
    el.classList.toggle("active", id === activeId);
  });

  const unlocked = bloomed.size === flowers.length;
  letterBtn.disabled = !unlocked;
  letterBtn.textContent = unlocked ? "Open Final Letter 💌" : "Unlock Final Letter 🔒";
}

flowers.forEach((flower) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "plant-btn";
  btn.setAttribute("aria-label", `Bloom ${flower.title}`);
  btn.innerHTML = `
    <span class="blossom">${flower.bud}</span>
    <span class="stem" style="height:${flower.stemHeight}px"></span>
  `;

  btn.addEventListener("click", () => {
    bloomed.add(flower.id);
    noteFlower.textContent = flower.bud;
    noteHeading.textContent = flower.title;
    noteBody.textContent = flower.note;
    saveAndSync(flower.id);
  });

  stage.appendChild(btn);
  buttons.push({ id: flower.id, el: btn });
});

bloomAllBtn.addEventListener("click", () => {
  flowers.forEach((f) => bloomed.add(f.id));
  const last = flowers[flowers.length - 1];
  noteFlower.textContent = last.bud;
  noteHeading.textContent = "Full Bouquet Bloomed";
  noteBody.textContent = "Every flower is open—tap any stem to re-read its note, or open your final letter below.";
  saveAndSync(last.id);
});

letterBtn.addEventListener("click", () => backdrop.classList.add("open"));
document.getElementById("letter-close").addEventListener("click", () => backdrop.classList.remove("open"));
backdrop.addEventListener("click", (e) => {
  if (e.target === backdrop) backdrop.classList.remove("open");
});

saveAndSync();
