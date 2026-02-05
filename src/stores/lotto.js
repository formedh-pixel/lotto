import { defineStore } from 'pinia';

export const useLottoStore = defineStore('lotto', {
  state: () => ({
    history: [],
  }),
  actions: {
    addHistory(numbers) {
      this.history.push({ numbers: [...numbers], timestamp: new Date() });
    },
  },
});
