export const LANGUAGES = [
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "fr", name: "Français", flag: "🇫🇷" },
  { code: "es", name: "Español", flag: "🇪🇸" },
  { code: "de", name: "Deutsch", flag: "🇩🇪" },
  { code: "pt", name: "Português", flag: "🇧🇷" },
  { code: "ar", name: "العربية", flag: "🇸🇦" },
  { code: "zh", name: "中文", flag: "🇨🇳" },
  { code: "ja", name: "日本語", flag: "🇯🇵" },
  { code: "ko", name: "한국어", flag: "🇰🇷" },
  { code: "hi", name: "हिन्दी", flag: "🇮🇳" },
  { code: "ru", name: "Русский", flag: "🇷🇺" },
  { code: "it", name: "Italiano", flag: "🇮🇹" },
  { code: "tr", name: "Türkçe", flag: "🇹🇷" },
  { code: "nl", name: "Nederlands", flag: "🇳🇱" },
  { code: "sw", name: "Kiswahili", flag: "🇰🇪" },
];

export const CATEGORIES = [
  "All", "Food", "Sports", "Music", "Movies", "Tech", "Fashion", "Gaming", "Travel", "Science"
];

export const TUTORIAL_SLIDES = [
  {
    title: "Vote",
    description: "Pick your side in epic comparisons. One vote, one chance — make it count!",
    icon: "vote" as const,
  },
  {
    title: "Comment",
    description: "Share your take. Get approved by the community with ✓, ✗, or 🧠 reactions.",
    icon: "comment" as const,
  },
  {
    title: "Create",
    description: "Launch your own duel. Upload images, set a duration, and watch opinions roll in.",
    icon: "create" as const,
  },
  {
    title: "Explore",
    description: "Discover trending comparisons. Search by tags and find what the world thinks.",
    icon: "explore" as const,
  },
];

export interface ComparisonCard {
  id: string;
  question: string;
  category: string;
  optionA: {
    label: string;
    image: string;
    description?: string;
  };
  optionB: {
    label: string;
    image: string;
    description?: string;
  };
  votesA: number;
  votesB: number;
  totalComments: number;
  topComment?: {
    user: string;
    text: string;
    approves: number;
  };
  tags: string[];
  duration: string;
  createdBy: string;
  createdAt: string;
  layout: "horizontal" | "vertical";
}

export const MOCK_COMPARISONS: ComparisonCard[] = [
  {
    id: "1",
    question: "Who's the GOAT? 🐐",
    category: "Sports",
    optionA: { label: "Messi", image: "https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=400&h=500&fit=crop", description: "7 Ballon d'Or titles" },
    optionB: { label: "Ronaldo", image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=500&fit=crop", description: "5 Champions League titles" },
    votesA: 12847,
    votesB: 11293,
    totalComments: 2341,
    topComment: { user: "FootballFan99", text: "Messi's dribbling is from another planet 🪄", approves: 847 },
    tags: ["messi", "ronaldo", "football", "goat"],
    duration: "7 days",
    createdBy: "SportsDebater",
    createdAt: "2026-03-10",
    layout: "vertical",
  },
  {
    id: "2",
    question: "Best comfort food? 🍔🍕",
    category: "Food",
    optionA: { label: "Burger", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=500&fit=crop", description: "Classic American delight" },
    optionB: { label: "Pizza", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=500&fit=crop", description: "Italian masterpiece" },
    votesA: 8234,
    votesB: 9102,
    totalComments: 1523,
    topComment: { user: "FoodieKing", text: "Pizza wins because of the variety 🍕", approves: 423 },
    tags: ["burger", "pizza", "food", "comfort"],
    duration: "14 days",
    createdBy: "TasteTest",
    createdAt: "2026-03-08",
    layout: "horizontal",
  },
  {
    id: "3",
    question: "Better for productivity? 💻",
    category: "Tech",
    optionA: { label: "MacBook", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=500&fit=crop", description: "Apple ecosystem" },
    optionB: { label: "ThinkPad", image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=500&fit=crop", description: "Business powerhouse" },
    votesA: 6723,
    votesB: 5891,
    totalComments: 987,
    topComment: { user: "DevLife", text: "ThinkPad keyboards are unmatched ⌨️", approves: 312 },
    tags: ["macbook", "thinkpad", "tech", "laptop"],
    duration: "10 days",
    createdBy: "TechReviewer",
    createdAt: "2026-03-12",
    layout: "vertical",
  },
  {
    id: "4",
    question: "Summer destination? ✈️",
    category: "Travel",
    optionA: { label: "Bali", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&h=500&fit=crop", description: "Tropical paradise" },
    optionB: { label: "Santorini", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=400&h=500&fit=crop", description: "Greek island beauty" },
    votesA: 7431,
    votesB: 8012,
    totalComments: 654,
    topComment: { user: "Wanderlust", text: "Santorini sunsets hit different 🌅", approves: 201 },
    tags: ["bali", "santorini", "travel", "summer"],
    duration: "21 days",
    createdBy: "TravelGuru",
    createdAt: "2026-03-05",
    layout: "horizontal",
  },
];
