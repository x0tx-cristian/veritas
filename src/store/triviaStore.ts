import { create } from 'zustand';

interface TriviaState {
  isTriviaOpen: boolean;
  activeArticleId: string | null;
  score: number;
  startTrivia: (articleId: string) => void;
  closeTrivia: () => void;
  incrementScore: () => void;
}

export const useTriviaStore = create<TriviaState>((set) => ({
  isTriviaOpen: false,
  activeArticleId: null,
  score: 0,
  startTrivia: (articleId) => set({ isTriviaOpen: true, activeArticleId: articleId, score: 0 }),
  closeTrivia: () => set({ isTriviaOpen: false, activeArticleId: null, score: 0 }),
  incrementScore: () => set((state) => ({ score: state.score + 1 })),
}));
