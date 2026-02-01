/* 
  Flowers Project - SPA Logic
  Handles the flow from asking to final success state.
*/

// Configuration of the flow steps
const steps = [
  {
    image: "flower.gif",
    text: "Hey cutie pie,<br />will you bmy Valentine? 💘"
  },
  {
    image: "mitao-cat.webp",
    text: "Are you really sure? 🥺<br />just for you 🌸"
  },
  {
    image: "sad.gif",
    text: "Still thinking? 🥺 I’m already falling for you…💗💞"
  },
  {
    image: "bored-sad.gif",
    text: "This isn’t fair 😭 my Heart already chose YOU🫀💕"
  },
  {
    image: "mutlu.gif",
    text: "Okay… this is destiny now 🥺💖!"
  }
];

const finalState = {
  image: "kiss.gif",
  text: "<br />",
  title: "I knew it! 💓<br /> You just made my heart smile 😘🫶"
};

// DOM Elements
const mainImage = document.getElementById("mainImage");
const mainText = document.getElementById("mainText");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const btnGroup = document.getElementById("btnGroup");
const heartsContainer = document.getElementById("heartsContainer");

let currentStep = 0;

// Initialize
function init() {
  // Spawn background hearts
  setInterval(createHeart, 500);
}

// Event Listeners
yesBtn.addEventListener("click", goToFinal);
noBtn.addEventListener("click", advanceStep);

// Logic
function advanceStep() {
  currentStep++;

  if (currentStep >= steps.length) {
    // Safety fallback (should normally be caught by step 4 logic)
    goToFinal();
    return;
  }

  const stepData = steps[currentStep];

  // Update Content with simple animation
  mainImage.style.opacity = 0;
  mainText.style.opacity = 0;

  setTimeout(() => {
    mainImage.src = stepData.image;
    mainText.innerHTML = stepData.text;

    // Fade back in
    mainImage.style.opacity = 1;
    mainText.style.opacity = 1;
  }, 300);

  // Button Logic based on step
  if (currentStep === 1) {
    yesBtn.classList.add("yes-grow-1");
  } else if (currentStep === 2) {
    yesBtn.classList.add("yes-grow-2");
  } else if (currentStep === 3) {
    yesBtn.classList.add("yes-grow-3");
  } else if (currentStep === 4) {
    // Step 4: The "Destiny" step where No button disappears
    noBtn.classList.add("hidden");

    // Remove previous growth classes just in case
    yesBtn.classList.remove("yes-grow-1", "yes-grow-2", "yes-grow-3");

    // Add the MEGA class
    yesBtn.classList.add("yes-mega");
    yesBtn.innerText = "YES 💘";

    // Move image up so it isn't covered
    mainImage.classList.add("move-up");
  }

  // Move "No" button randomly slightly just to be annoying/playful
  // (Optional: if we wanted it to run away, we'd do mouseover, but click is fine for mobile)
}

function goToFinal() {
  // Hide buttons
  btnGroup.style.display = "none";

  // Update content to final
  mainImage.style.opacity = 0;
  mainText.style.opacity = 0;

  setTimeout(() => {
    mainImage.src = finalState.image;
    mainText.innerHTML = finalState.title + "<br><span style='font-size:1rem; font-weight:400; color:#555'>" + finalState.text + "</span>";

    mainImage.style.opacity = 1;
    mainText.style.opacity = 1;

    // Celebreatory hearts!
    launchCelebration();
  }, 300);
}

// Visual Effects
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "❤";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 3 + 5 + "s"; // 5-8s
  heartsContainer.appendChild(heart);

  // Clean up
  setTimeout(() => {
    heart.remove();
  }, 8000);
}

function launchCelebration() {
  // Spawn a burst of hearts
  for (let i = 0; i < 30; i++) {
    setTimeout(createHeart, i * 100);
  }
}

// Start
init();