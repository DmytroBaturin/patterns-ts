import { create } from "zustand/react";

export type Engine = "V18" | "V8";

export type Color = "red" | "green" | "blue";

interface Car {
  engine: Engine | null;
  color: Color | null;
  spoiler: boolean | null;
}

interface CarBuilder {
  setEngine(engine: Engine): CarBuilder;
  setColor(color: Color): CarBuilder;
  setSpoiler(spoiler: boolean): CarBuilder;
  resetDraft(): CarBuilder;
  build(): Car;
}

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
