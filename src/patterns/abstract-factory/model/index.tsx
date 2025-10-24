import {
  ButtonComponent,
  ButtonFactory,
} from "@/patterns/abstract-factory/types";

export const useButtonFactory = (): ButtonFactory => {
  const createSubmit = () => {
    const Submit: ButtonComponent = (props) => (
      <button
        {...props}
        className={
          "px-4 py-2 rounded bg-blue-400 text-white " + (props.className ?? "")
        }
      />
    );
    return Submit;
  };

  const createDestructive = () => {
    const Destructive: ButtonComponent = (props) => (
      <button
        {...props}
        className={
          "px-4 py-2 rounded bg-red-400 text-white " + (props.className ?? "")
        }
      />
    );
    return Destructive;
  };

  return { createSubmit, createDestructive };
};
