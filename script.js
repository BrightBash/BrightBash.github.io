// Default configuration
const defaultConfig = {
  main_title: "Bright Bash",
  tagline: "Making parties fun, memorable and mess-free!",
  services_title: "Our Party Services",
  event_planning_title: "Event Planning",
  event_planning_description:
    "From birthday bashes to corporate celebrations, we handle every detail to make your event spectacular and stress-free!",
  catering_title: "Catering",
  catering_description:
    "Delicious food that wows your guests! From appetizers to desserts, we serve up memorable flavors for any occasion.",
  cleaning_title: "Cleaning",
  cleaning_description:
    "Party hard, clean easy! Our professional cleaning crew ensures you can enjoy your event without worrying about the aftermath.",
  cta_title: "Let's Make Your Next Event Unforgettable!",
  cta_button_text: "Get Started Today! 🚀",
  background_color: "#ff6b6b",
  surface_color: "#ffffff",
  text_color: "#374151",
  primary_action_color: "#ef4444",
  secondary_action_color: "#10b981",
  font_family: "Inter",
  font_size: 16
};

// Interactive party button functionality
const partyButton = document.getElementById("party-button");
const partyMessage = document.getElementById("party-message");
const partyMessages = [
  "🎉 Let's get this party started! 🎉",
  "🎈 Time to celebrate! 🎈",
  "🍰 Sweet celebrations await! 🍰",
  "✨ Making memories, one party at a time! ✨",
  "🎊 Your perfect party is just a call away! 🎊"
];

partyButton.addEventListener("click", function () {
  const randomMessage = partyMessages[Math.floor(Math.random() * partyMessages.length)];
  partyMessage.textContent = randomMessage;
  partyMessage.style.opacity = "1";

  // Bounce animation
  this.style.transform = "scale(1.2)";
  setTimeout(() => (this.style.transform = "scale(1)"), 200);



  // Confetti burst
  createConfettiBurst();
});

function createConfettiBurst() {
  const colors = ["#ff6b6b", "#ffd93d", "#6bcf7f", "#4ecdc4", "#45b7d1"];
  for (let i = 0; i < 20; i++) {
    setTimeout(() => {
      const confetti = document.createElement("div");
      confetti.className = "confetti";
      confetti.style.left = Math.random() * 100 + "%";
      confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.animationDelay = "0s";
      document.body.appendChild(confetti);
      setTimeout(() => confetti.remove(), 3000);
    }, i * 100);
  }
}

// new JS to be tested //

// Confetti drop on button click
document.getElementById("party-button").addEventListener("click", function () {
  const confettiContainer = document.createElement("div");
  confettiContainer.classList.add("confetti-container");
  document.body.appendChild(confettiContainer);

  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");

    // Random colors
    const colors = ["#ff6b6b", "#ffd93d", "#6bcf7f", "#4d96ff", "#ff9ff3"];
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

    // Random position and delay
    confetti.style.left = `${Math.random() * 100}vw`;
    confetti.style.animationDelay = `${Math.random() * 0.5}s`;
    confetti.style.animationDuration = `${2 + Math.random() * 3}s`;

    confettiContainer.appendChild(confetti);
  }

  // Remove confetti after animation
  setTimeout(() => {
    confettiContainer.remove();
  }, 5000);
});







// END //

// Smooth scroll from Hero CTA to Services
document.getElementById("hero-cta").addEventListener("click", () => {
  document.querySelector("section:nth-child(2)").scrollIntoView({ behavior: "smooth" });
});

// SDK configuration handler
async function onConfigChange(config) {
  const baseSize = config.font_size || defaultConfig.font_size;
  const customFont = config.font_family || defaultConfig.font_family;
  const baseFontStack = "system-ui, -apple-system, sans-serif";

  // Update text content
  const textMap = {
    "main-title": "main_title",
    tagline: "tagline",
    "services-title": "services_title",
    "event-planning-title": "event_planning_title",
    "event-planning-description": "event_planning_description",
    "catering-title": "catering_title",
    "catering-description": "catering_description",
    "cleaning-title": "cleaning_title",
    "cleaning-description": "cleaning_description",
    "cta-title": "cta_title",
    "cta-button": "cta_button_text"
  };

  Object.entries(textMap).forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = config[key] || defaultConfig[key];
  });

  // Colors
  const backgroundColor = config.background_color || defaultConfig.background_color;
  const surfaceColor = config.surface_color || defaultConfig.surface_color;
  const textColor = config.text_color || defaultConfig.text_color;
  const primaryActionColor = config.primary_action_color || defaultConfig.primary_action_color;
  const secondaryActionColor = config.secondary_action_color || defaultConfig.secondary_action_color;

  document.body.style.backgroundColor = backgroundColor;
  document.querySelector("section:nth-child(2)").style.backgroundColor = surfaceColor;
  document.querySelector("section:nth-child(4)").style.backgroundColor = surfaceColor;

  document.querySelectorAll("h1, h2, h3, p").forEach((el) => {
    if (!el.closest(".gradient-bg") && !el.closest('[class*="bg-gradient"]')) {
      el.style.color = textColor;
    }
  });

  document.querySelectorAll(".bg-red-500, #hero-cta").forEach((btn) => (btn.style.backgroundColor = primaryActionColor));
  document.querySelectorAll(".bg-green-500").forEach((btn) => (btn.style.backgroundColor = secondaryActionColor));

  // Fonts
  document.body.style.fontFamily = `${customFont}, ${baseFontStack}`;

  // Font sizes
  document.getElementById("main-title").style.fontSize = `${baseSize * 4}px`;
  document.getElementById("tagline").style.fontSize = `${baseSize * 1.5}px`;
  document.getElementById("services-title").style.fontSize = `${baseSize * 3}px`;

  document.querySelectorAll("#event-planning-title, #catering-title, #cleaning-title").forEach(
    (title) => (title.style.fontSize = `${baseSize * 1.5}px`)
  );
  document.querySelectorAll("#event-planning-description, #catering-description, #cleaning-description").forEach(
    (desc) => (desc.style.fontSize = `${baseSize}px`)
  );
  document.getElementById("cta-title").style.fontSize = `${baseSize * 2.5}px`;
}

// Initialize Element SDK
if (window.elementSdk) {
  window.elementSdk.init({
    defaultConfig,
    onConfigChange
  });
}
