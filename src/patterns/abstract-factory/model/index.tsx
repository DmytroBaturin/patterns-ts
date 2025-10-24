import {
  AbstractButtonsFactory,
  ButtonBaseProps,
  ButtonComponent,
  MacOSFactory,
} from "@/patterns/abstract-factory/types";

export const useAbstractButtonsFactory = (): AbstractButtonsFactory => {
  const macOSButtonsFactory = (): MacOSFactory => {
    return {
      createSubmit(props?: ButtonBaseProps): ButtonComponent {
        return () => <button {...props}>{props?.children}</button>;
      },
      createDestructive(props?: ButtonBaseProps): ButtonComponent {
        return () => <button {...props}>{props?.children}</button>;
      },
    };
  };

  const windowsButtonsFactory = (): MacOSFactory => {
    return {
      createSubmit(props?: ButtonBaseProps): ButtonComponent {
        return () => <button {...props}>{props?.children}</button>;
      },
      createDestructive(props?: ButtonBaseProps): ButtonComponent {
        return () => <button {...props}>{props?.children}</button>;
      },
    };
  };

  return { mac: macOSButtonsFactory, windows: windowsButtonsFactory };
};
