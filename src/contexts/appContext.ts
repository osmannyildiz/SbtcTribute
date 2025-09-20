import { useState } from "react";
import buildContext from "../utils/buildContext";

interface AppContextState {
  isWalletConnected: boolean;
  setIsWalletConnected: (newValue: boolean) => void;
}

export const [AppContext, useAppContext] = buildContext<AppContextState>();

export function buildAppContextState(): AppContextState {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [isWalletConnected, setIsWalletConnected] = useState(false);

  return {
    isWalletConnected,
    setIsWalletConnected,
  };
}
