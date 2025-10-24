import type { ReactNode } from "react";

interface PatternMeta {
  path: string;
  name: string;
  description: string;
}

interface PatternsRoutes {
  path: string;
  element: ReactNode;
  name: string;
}

export const patterns: Record<string, PatternMeta> = {
  builder: {
    path: "builder-pattern",
    name: "Builder",
    description: "Builder pattern",
  },
  abstractFactory: {
    path: "abstract-Factory",
    name: "Abstract Factory",
    description: "Abstract Factory",
  },
};

export const routerMapper = (
  route: PatternMeta,
  element: ReactNode,
): PatternsRoutes => {
  return {
    ...route,
    element,
  };
};
