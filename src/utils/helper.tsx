// Generate emoji avatar based on name
export const generateEmojiAvatar = (name: string): string => {
  const emojis = ["😀", "😎", "🤓", "🧑", "👨", "👩", "🧔", "👱", "🤖", "👽", "🎭", "🐱", "🦊", "🐼"];
  const index = name.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0) % emojis.length;
  return emojis[index];
};

// Generate random name for live chat
export const generateRandomName = (): string => {
  const names = [
    "Alex", "Jordan", "Taylor", "Morgan", "Casey", "Riley", "Sam", "Jamie",
    "Drew", "Chris", "Priya", "Raj", "Ankit", "Neha", "Amit", "Swati"
  ];
  return names[Math.floor(Math.random() * names.length)];
};

// Generate random string for messages
export const generateRandomString = (length: number): string => {
  const phrases = [
    "Great video! ",
    "Love this content ",
    "First time watching ",
    "Amazing explanation ",
    "Keep it up! ",
    "Very helpful ",
    "Thanks for sharing ",
    "Subscribed! ",
    "Best channel ever ",
    "This is awesome ",
    "Learned so much ",
    "Quality content ",
  ];
  const phrase = phrases[Math.floor(Math.random() * phrases.length)];
  return phrase.slice(0, length);
};
