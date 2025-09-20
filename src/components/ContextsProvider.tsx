import { AppContext, buildAppContextState } from "../contexts/appContext";

interface Props {
  children: React.ReactNode;
}

export function ContextsProvider({ children }: Props) {
  const appContextValue = buildAppContextState();

  return (
    <AppContext.Provider value={appContextValue}>
      {children}
    </AppContext.Provider>
  );
}
