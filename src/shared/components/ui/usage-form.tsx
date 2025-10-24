import { FC, HTMLProps, JSX, ReactNode } from "react";

interface BaseProps {
  children?: ReactNode;
}

type TextProps = HTMLProps<HTMLHeadingElement>;
type DivProps = HTMLProps<HTMLDivElement>;

type Components = {
  Title: FC<TextProps>;
  Actions: FC<DivProps>;
  Form: FC<DivProps>;
  Box: FC<DivProps>;
  Text: FC<TextProps>;
};

type CompoundComponent = ((props: DivProps) => JSX.Element) & Components;

const Title = ({ children, ...rest }: BaseProps & TextProps) => (
  <h1 {...rest}>{children}</h1>
);

const Text = ({ children, ...rest }: BaseProps & TextProps) => (
  <h1 {...rest}>{children}</h1>
);

const Actions = ({ children, ...rest }: BaseProps & DivProps) => (
  <div {...rest}>{children}</div>
);
const Form = ({ children, ...rest }: BaseProps & DivProps) => (
  <div {...rest}>{children}</div>
);

const Box = ({ children, ...rest }: BaseProps & DivProps) => (
  <div {...rest}>{children}</div>
);

export const UsageForm = (({ children, ...rest }: BaseProps) => {
  return <div {...rest}>{children}</div>;
}) as CompoundComponent;

UsageForm.Title = Title;
UsageForm.Text = Text;
UsageForm.Form = Form;
UsageForm.Box = Box;
UsageForm.Actions = Actions;
