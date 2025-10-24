import { ComponentProps, ComponentType } from "react";

export type ButtonBaseProps = ComponentProps<"button">;
export type ButtonComponent = ComponentType<ButtonBaseProps>;

export interface ButtonFactory {
  createSubmit(props?: ButtonBaseProps): ButtonComponent;
  createDestructive(props?: ButtonBaseProps): ButtonComponent;
}
