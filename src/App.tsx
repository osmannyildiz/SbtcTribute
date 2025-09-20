import { ConnectWalletButton } from "./components/ConnectWalletButton";
import { TributeForm } from "./components/TributeForm";
import { TributeHistory } from "./components/TributeHistory";

export function App() {
  return (
    <main className="mx-auto flex max-w-xl flex-col gap-6 py-6">
      <ConnectWalletButton />
      <TributeForm />
      <TributeHistory />
    </main>
  );
}
