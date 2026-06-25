import {
  AbstractButtonsFactory,
  ButtonBaseProps,
  ButtonComponent,
  MacOSFactory,
} from "@/patterns/abstract-factory/types";

export const useAbstractButtonsFactory = (): AbstractButtonsFactory => {
  const macOSButtonsFactory = (): MacOSFactory => {
    return {
      createSubmit(): ButtonComponent {
        return (props?: ButtonBaseProps) => <button className='bg-green-400' {...props}>{props?.children}</button>;
      },
      createDestructive(): ButtonComponent {
        return (props?: ButtonBaseProps) => <button className='bg-red-400' {...props}>{props?.children}</button>;
      },
    };
  };

  const windowsButtonsFactory = (): MacOSFactory => {
    return {
      createSubmit(): ButtonComponent {
        return (props?: ButtonBaseProps) => <button {...props}>{props?.children}</button>;
      },
      createDestructive(): ButtonComponent {
        return (props?: ButtonBaseProps) => <button {...props}>{props?.children}</button>;
      },
    };
  };

  return { mac: macOSButtonsFactory, windows: windowsButtonsFactory };
};
