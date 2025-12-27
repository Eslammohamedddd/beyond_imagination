/* ================== DOM ================== */
const generateForm = document.getElementById("generate-form");
const promptInput = document.getElementById("prompt-input");
const imageGallery = document.getElementById("image-gallery");
const generateBtn = document.getElementById("generate-btn");
const clearGalleryBtn = document.getElementById("clear-gallery-btn");
const randomPromptBtn = document.getElementById("random-prompt-btn");
const themeToggle = document.getElementById("theme-toggle");

/* ================== PROMPTS ================== */
const randomPrompts = [
  "A futuristic cyberpunk city at night, neon lights",
  "A realistic lion king wearing a golden crown",
  "A cute cat astronaut floating in space",
  "A fantasy castle above the clouds",
  "A cyber samurai with glowing armor",
  "An anime girl with white hair, soft lighting",
  "A magical forest with glowing mushrooms",
  "A dragon made of fire flying over a city",
  "A post apocalyptic city reclaimed by nature",
  "A photorealistic warrior woman portrait",
];

/* ================== THEME ================== */
themeToggle?.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const icon = themeToggle.querySelector("i");
  if (document.body.classList.contains("light-mode")) {
    icon.classList.replace("fa-moon", "fa-sun");
  } else {
    icon.classList.replace("fa-sun", "fa-moon");
  }
});

/* ================== RANDOM PROMPT ================== */
randomPromptBtn?.addEventListener("click", () => {
  const random =
    randomPrompts[Math.floor(Math.random() * randomPrompts.length)];
  promptInput.value = random;
});

/* ================== CLEAR GALLERY ================== */
clearGalleryBtn?.addEventListener("click", () => {
  imageGallery.innerHTML = `
    <div class="empty-state">
      <i class="fa-regular fa-image"></i>
      <p>Your creations will appear here</p>
    </div>`;
});

/* ================== FORM SUBMIT ================== */
generateForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const prompt = promptInput.value.trim() || "random artistic image";
  const count = Number(document.getElementById("image-count")?.value) || 4;

  imageGallery.innerHTML = "";
  generateBtn.disabled = true;
  generateBtn.innerText = "Generating...";

  let loaded = 0;

  for (let i = 0; i < count; i++) {
    generateImage(prompt, () => {
      loaded++;
      if (loaded === count) {
        generateBtn.disabled = false;
        generateBtn.innerText = "Generate Art";
      }
    });
  }
});

/* ================== IMAGE GENERATION ================== */
function generateImage(prompt, onLoadDone) {
  const seed = Math.floor(Math.random() * 100000);
  const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(
    prompt
  )}?seed=${seed}&width=512&height=512&nologo=true`;

  const wrapper = document.createElement("div");
  wrapper.className = "image-wrapper"; // مهم للبنية

  const img = document.createElement("img");
  img.loading = "lazy";
  img.src = url;
  img.alt = prompt;

  img.onload = () => onLoadDone();
  img.onerror = () => {
    img.src = "https://placehold.co/512x512?text=Failed";
    onLoadDone();
  };

  wrapper.appendChild(img);
  imageGallery.appendChild(wrapper);
}
