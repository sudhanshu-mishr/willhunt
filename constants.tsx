
import { Quote, QuoteCategory } from './types';

// Fragments for procedural generation (The Infinite Wisdom Engine)
export const WISDOM_FRAGMENTS = {
  subjects: [
    "Your journey", "The soul", "True strength", "Each moment", "Your potential",
    "Inner peace", "The path", "Greatness", "Discipline", "Gratitude", "Persistence",
    "Awareness", "The quiet mind", "Courage", "Kindness", "Your light"
  ],
  actions: [
    "is found in", "requires", "blooms within", "begins where", "thrives through",
    "is a reflection of", "is awakened by", "nourishes", "transforms into",
    "illuminates", "surrenders to", "echoes through", "anchors"
  ],
  insights: [
    "the stillness of now", "the courage to start", "quiet persistence",
    "the beauty of the small", "unwavering belief", "the lessons of failure",
    "a heart full of thanks", "the rhythm of nature", "inner harmony",
    "unspoken truths", "the depth of your being", "the infinite horizon",
    "the simple act of being", "a peaceful resolve", "the wisdom of silence"
  ],
  closures: [
    "Breathe.", "Keep going.", "You are ready.", "Stay present.", "Trust the process.",
    "Rise higher.", "Find your light.", "Embrace it.", "Peace is here.", "Walk on."
  ],
  archetypes: [
    "The Still Mind", "The Eternal Heart", "Aura Collective", "The Voyager",
    "The Grounded Soul", "Ancient Whisper", "Modern Sage", "Inner Compass"
  ]
};

export const INITIAL_QUOTES: Quote[] = [
  { id: 's1', text: "The only way to do great work is to love what you do.", author: "Steve Jobs", category: QuoteCategory.SUCCESS },
  { id: 'g1', text: "Gratitude turns what we have into enough.", author: "Anonymous", category: QuoteCategory.GRATITUDE },
  { id: 'sl1', text: "Self-love is the greatest middle finger of all time.", author: "Unknown", category: QuoteCategory.SELF_LOVE },
  { id: 'd1', text: "Discipline is choosing between what you want now and what you want most.", author: "Abraham Lincoln", category: QuoteCategory.DISCIPLINE },
  { id: 'm1', text: "The present moment is filled with joy and happiness. If you are attentive, you will see it.", author: "Thich Nhat Hanh", category: QuoteCategory.MINDFULNESS },
  { id: 's2', text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill", category: QuoteCategory.SUCCESS },
  { id: 'g2', text: "Be thankful for what you have; you'll end up having more.", author: "Oprah Winfrey", category: QuoteCategory.GRATITUDE },
  { id: 'sl2', text: "To love oneself is the beginning of a lifelong romance.", author: "Oscar Wilde", category: QuoteCategory.SELF_LOVE },
  { id: 'm2', text: "Mindfulness is the key to the present moment.", author: "Unknown", category: QuoteCategory.MINDFULNESS },
  { id: 'd2', text: "Rule your mind or it will rule you.", author: "Horace", category: QuoteCategory.DISCIPLINE }
];

export const HERO_ASSETS = {
  bg: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1920&auto=format&fit=crop",
  video: "https://me7aitdbxq.ufs.sh/f/2wsMIGDMQRdYuZ5R8ahEEZ4aQK56LizRdfBSqeDMsmUIrJN1",
  poster: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1280&auto=format&fit=crop"
};
