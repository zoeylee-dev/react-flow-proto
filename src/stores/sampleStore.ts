import { create } from 'zustand';

type sampleData = {
  count: number;
};
export const useSampleStore = create<sampleData>((set) => {
  return {
    count: 0,
    increase: () => set((state) => ({ count: state.count + 1 })),
  };
});
