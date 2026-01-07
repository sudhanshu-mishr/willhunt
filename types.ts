
export interface Quote {
  id: string;
  text: string;
  author: string;
  category: QuoteCategory;
}

export enum QuoteCategory {
  ALL = 'All',
  SUCCESS = 'Success',
  GRATITUDE = 'Gratitude',
  SELF_LOVE = 'Self-love',
  DISCIPLINE = 'Discipline',
  MINDFULNESS = 'Mindfulness'
}

export interface UserState {
  favorites: string[]; // Array of quote IDs
  lastDailyQuoteId: string | null;
  lastDailyDate: string | null;
}
