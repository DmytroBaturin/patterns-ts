import { ComponentProps, ComponentType } from "react";

export type ButtonBaseProps = ComponentProps<"button">;
export type ButtonComponent = ComponentType<ButtonBaseProps>;

export interface ButtonFactory {
  createSubmit(props?: ButtonBaseProps): ButtonComponent;
  createDestructive(props?: ButtonBaseProps): ButtonComponent;
}

export type MacOSFactory = ButtonFactory;
export type WindowsFactory = ButtonFactory;

export interface AbstractButtonsFactory {
  mac: () => MacOSFactory;
  windows: () => WindowsFactory;
}

// better example

// export interface UIFactory {
//   button(props: any): ButtonComponent;
//   widget(props: any): WidgetComponent (DIV);
//   select(props: any): SelectComponent (Select);
// }

// export type MacOSFactory = UIFactory;
// export type WindowsFactory = UIFactory;

// export interface AbstractUIFactory {
//   mac: () => MacOSFactory;
//   windows: () => WindowsFactory;
// }
