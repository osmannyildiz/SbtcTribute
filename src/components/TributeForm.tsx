import { openContractCall, UserSession } from "@stacks/connect";
import { Cl, Pc, PostConditionMode } from "@stacks/transactions";
import { useCallback, useState } from "react";
import { useAppContext } from "../contexts/appContext";
import { cn } from "../utils/classNamesHelper";
import { pluralify } from "../utils/pluralify";

const userSession = new UserSession();

export function TributeForm() {
  const { isWalletConnected } = useAppContext();

  const [sats, setSats] = useState(1);
  const [displayName, setDisplayName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = useCallback(() => {
    const pc = Pc.principal(
      userSession.loadUserData().profile.stxAddress.testnet,
    )
      .willSendEq(sats)
      .ft("ST1F7QA2MDF17S807EPA36TSS8AMEFY4KA9TVGWXT.sbtc-token", "sbtc-token");

    openContractCall({
      contractAddress: "ST1F7QA2MDF17S807EPA36TSS8AMEFY4KA9TVGWXT",
      contractName: "sbtc-token",
      functionName: "transfer",
      functionArgs: [
        Cl.uint(sats),
        Cl.standardPrincipal(
          userSession.loadUserData().profile.stxAddress.testnet,
        ),
        Cl.standardPrincipal("SP1HEJ1XHBJZJFNA2AECYQXQGZD8EQE4F30D6H5CR"),
        Cl.some(Cl.bufferFromUtf8(`${displayName}🪙${message}`)),
      ],
      postConditions: [pc],
      postConditionMode: PostConditionMode.Deny,
      network: "testnet",
      appDetails: {
        name: "Tribute to Satoshi",
        icon: window.location.origin + "/vite.svg",
      },
      userSession,
      onFinish: (data) => {
        console.log("Transaction approved:", data);
      },
      onCancel: () => {
        console.log("Transaction cancelled");
      },
    });
  }, [displayName, message, sats]);

  return (
    <section className="flex flex-col gap-6 rounded-xl border-4 border-amber-500 p-6">
      <h1 className="text-2xl font-bold">
        Send Satoshi Some <span className="text-amber-500">sBTC</span>
      </h1>

      <div className="flex items-center gap-4 text-lg">
        <div className="text-xl">Sats:</div>
        <button
          type="button"
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-full border",
            sats === 1 &&
              "border-transparent bg-amber-500 font-bold text-white",
          )}
          onClick={() => setSats(1)}
        >
          1
        </button>
        <button
          type="button"
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-full border",
            sats === 2 &&
              "border-transparent bg-amber-500 font-bold text-white",
          )}
          onClick={() => setSats(2)}
        >
          2
        </button>
        <button
          type="button"
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-full border",
            sats === 3 &&
              "border-transparent bg-amber-500 font-bold text-white",
          )}
          onClick={() => setSats(3)}
        >
          3
        </button>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="displayName" className="font-semibold">
          Display Name
        </label>
        <input
          type="text"
          id="displayName"
          placeholder="Your display name..."
          className="rounded-lg border border-amber-500 p-2"
          value={displayName}
          onChange={(event) => setDisplayName(event.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="message" className="font-semibold">
          Message
        </label>
        <textarea
          id="message"
          placeholder="Your message..."
          rows={3}
          className="rounded-lg border border-amber-500 p-2"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
      </div>

      <p className="rounded-lg bg-gray-200 p-2 text-justify text-sm leading-tight text-gray-700">
        Your display name and message will be inserted into the{" "}
        <code>memo</code> field of the transaction. Fees will vary depending on{" "}
        <code>memo</code> length.
      </p>

      <button
        type="button"
        disabled={!isWalletConnected}
        className="rounded-lg bg-amber-500 p-4 text-xl font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
        onClick={handleSubmit}
      >
        Send Satoshi {pluralify(sats, "sBTC sat", "sBTC sats")}
      </button>
    </section>
  );
}
