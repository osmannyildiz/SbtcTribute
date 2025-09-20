import { createContext, useContext } from "react";

export default function buildContext<TContextState>(): [
  React.Context<TContextState | null>,
  () => TContextState,
] {
  const builtContext = createContext<TContextState | null>(null);

  const builtUseContext = () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const contextInstance = useContext(builtContext);
    if (contextInstance === null) {
      throw new Error(
        "You can use this hook only inside the context's provider.",
      );
    }
    return contextInstance;
  };

  return [builtContext, builtUseContext];
}
