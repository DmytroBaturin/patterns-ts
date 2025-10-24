export type Engine = "V18" | "V8";

export type Color = "red" | "green" | "blue";

export interface Car {
  engine: Engine | null;
  color: Color | null;
  spoiler: boolean | null;
}

export interface CarBuilder {
  setEngine(engine: Engine): CarBuilder;
  setColor(color: Color): CarBuilder;
  setSpoiler(spoiler: boolean): CarBuilder;
  resetDraft(): CarBuilder;
  build(): Car;
}
