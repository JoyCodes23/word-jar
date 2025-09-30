// Array of sweet notes
const notes = [
  "I’m so lucky to have you 💕",
  "You make my heart smile 😊",
  "I can’t wait to finally meet you ✨",
  "Thinking of you makes my day better 🌸",
  "You’re the best thing that’s happened to me 💖",
  "I love the way you make me laugh 😍",
  "You inspire me every single day 💫",
  "My heart belongs to you 💌",
  "You’re my safe place 🥰",
  "Even when we’re apart, you’re always in my heart ❤️",
  "I believe in you, always 💪✨",
  "You make my world brighter 🌞",
  "One day we’ll look back and smile at how far we’ve come 💖",
  "You’re my favorite person in the whole universe 🌎",
  "I fall for you more every single day 🌹",
  "I thank God for you every day 🙏💞",
  "Life feels sweeter because of you 🍯",
  "No distance can stop my love for you 🌍❤️",
  "You’re my best decision ever 🌟",
  "Forever is my favorite place with you 💍💕",
  "You’re an amazing man 💖",
  "You’re blessed and favored ✨",
  "I admire your heart and kindness 💞",
  "I love being your baby 🥹",
  "I love you so much my sweet boy ♥️",
  "XOXO, Joy 💋"
];

// Function to pick a random note
function getNote() {
  const noteBox = document.getElementById("note-box");
  const randomIndex = Math.floor(Math.random() * notes.length);
  const randomNote = notes[randomIndex];

  noteBox.textContent = randomNote;
  noteBox.style.display = "block"; // show the note box
}
