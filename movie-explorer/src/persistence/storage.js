const KEY = "movieExplorerState";

export const storage = {
  save(state) {
    localStorage.setItem(KEY, JSON.stringify(state));
  },

  load() {
    try {
      return JSON.parse(localStorage.getItem(KEY));
    } catch {
      return null;
    }
  },
};