import { create } from "zustand/react";
import { Car, CarBuilder } from "@/patterns/builder/types";

const initCarState: Car = {
  engine: null,
  spoiler: false,
  color: null,
};

export const useBuilderModel = create<{
  car: Car;
  draft: Car;
  builder: () => CarBuilder;
}>((setState, getState) => ({
  car: { ...initCarState },
  draft: { ...initCarState },

  builder: (): CarBuilder => {
    return {
      setEngine(engine) {
        setState({
          draft: { ...getState().draft, engine },
        });
        return this;
      },
      setColor(color) {
        setState({
          draft: { ...getState().draft, color },
        });
        return this;
      },
      setSpoiler(spoiler) {
        setState({
          draft: { ...getState().draft, spoiler },
        });
        return this;
      },
      build() {
        const draft = getState().draft;
        setState({ car: draft });
        return draft;
      },
      resetDraft() {
        setState({ draft: { ...initCarState } });
        return this;
      },
    };
  },
}));
