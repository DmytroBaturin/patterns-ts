import { useState } from "react";
import { Car, CarBuilder } from "@/patterns/builder/types";

export const initCarState: Car = {
  engine: null,
  spoiler: false,
  color: null,
};

export const useBuilderModelUseState = () => {
  const [carDetails, setCarDetails] = useState<Car>(initCarState);

  const builder: CarBuilder = {
    setEngine(engine) {
      setCarDetails((prev) => ({ ...prev, engine }));
      return builder;
    },
    setColor(color) {
      setCarDetails((prev) => ({ ...prev, color }));
      return builder;
    },
    setSpoiler(spoiler) {
      setCarDetails((prev) => ({ ...prev, spoiler }));
      return builder;
    },

    resetDraft() {
      setCarDetails(initCarState);
      return builder;
    },

    build() {
      return carDetails;
    },
  };

  return { carDetails, builder };
};
