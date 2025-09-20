import type { Tribute } from "./TributeHistory";

export function TributeHistoryItem({ txid, displayName, message }: Tribute) {
  return (
    <section className="flex flex-col gap-1 rounded-lg border border-amber-500 p-4">
      <p className="text-xl leading-tight">{message}</p>
      <div className="leading-tight">
        by <span className="font-medium">{displayName}</span>
      </div>
      <div className="text-xs text-gray-700">
        TXID: {txid.slice(0, 9) + "..." + txid.slice(-7)}
      </div>
    </section>
  );
}
