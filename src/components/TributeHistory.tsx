import { createClient } from "@stacks/blockchain-api-client";
import { Buffer } from "buffer";
import { useCallback, useEffect, useState } from "react";
import { TributeHistoryItem } from "./TributeHistoryItem";

export interface Tribute {
  displayName: string;
  message: string;
  txid: string;
}

const client = createClient({
  baseUrl: "https://api.testnet.hiro.so",
});

export function TributeHistory() {
  const [tributes, setTributes] = useState<Tribute[]>([]);

  const fetchTributes = useCallback(async () => {
    const { data } = await client.GET(
      "/extended/v1/contract/{contract_id}/events",
      {
        params: {
          path: {
            contract_id: "ST1F7QA2MDF17S807EPA36TSS8AMEFY4KA9TVGWXT.sbtc-token",
          },
        },
      },
    );

    const events = data?.results;

    const filteredEvents = events?.filter((e) => {
      if (e.event_type === "smart_contract_log") {
        return e.contract_log.value.repr.includes("f09faa99");
      }
    });

    const adjustedEvents = filteredEvents?.map((c) => {
      const split = c.contract_log!.value.repr.slice(2).split("f09faa99");

      const displayName = Buffer.from(split[0], "hex").toString("utf8");
      const message = Buffer.from(split[1], "hex").toString("utf8");

      return {
        displayName,
        message,
        txid: c.tx_id,
      };
    });

    setTributes(adjustedEvents ?? []);
  }, []);

  useEffect(() => {
    fetchTributes();
  }, [fetchTributes]);

  return (
    <section className="flex flex-col gap-6 rounded-xl border-4 border-amber-500 p-6">
      <h1 className="text-2xl font-bold">Tribute History</h1>

      <div className="flex flex-col gap-4">
        {tributes.map((tribute) => (
          <TributeHistoryItem key={tribute.txid} {...tribute} />
        ))}
      </div>
    </section>
  );
}
