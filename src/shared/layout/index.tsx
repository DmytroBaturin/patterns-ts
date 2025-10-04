import type { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
  patternName: string;
}

export const Layout = ({ children, patternName }: LayoutProps) => {
  return (
    <div>
      <div>{patternName}</div>
      <div>{children}</div>
    </div>
  );
};
