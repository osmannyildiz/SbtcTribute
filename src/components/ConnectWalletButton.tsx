import { showConnect, UserSession } from "@stacks/connect";
import { useCallback, useEffect } from "react";
import { useAppContext } from "../contexts/appContext";

const userSession = new UserSession();

export function ConnectWalletButton() {
  const { isWalletConnected, setIsWalletConnected } = useAppContext();

  const handleConnectWallet = useCallback(async () => {
    await showConnect({
      appDetails: {
        name: "Tribute to Satoshi",
        icon: window.location.origin + "/vite.svg",
      },
      onFinish: () => {
        setIsWalletConnected(true);
      },
    });
  }, [setIsWalletConnected]);

  const handleDisconnectWallet = useCallback(() => {
    userSession.signUserOut();
    setIsWalletConnected(false);
  }, [setIsWalletConnected]);

  useEffect(() => {
    if (userSession.isUserSignedIn()) {
      setIsWalletConnected(true);
    }
  }, [setIsWalletConnected]);

  return (
    <button
      type="button"
      className="self-center rounded-lg bg-amber-500 p-4 text-xl font-semibold text-white"
      onClick={isWalletConnected ? handleDisconnectWallet : handleConnectWallet}
    >
      {isWalletConnected ? "Disconnect" : "Connect"} Wallet
    </button>
  );
}
