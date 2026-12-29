"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function OrderActions({ reference, stage }: { reference: string; stage: string }) {
  const router = useRouter();
  const [actor, setActor] = useState("");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  async function act(action: string) {
    setError("");
    const res = await fetch(`/api/orders/${reference}/actions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, actor, reason,from: stage}),
    });
    if (!res.ok) return setError((await res.json()).error);
    setReason("");
    router.refresh();
  }

  if (stage === "DELIVERED") return <p>Delivered. No further actions.</p>;

  return (
    <div>
      <input placeholder="Your name" value={actor} onChange={(e) => setActor(e.target.value)} />{" "}
      {stage === "ON_HOLD" ? (
        <button onClick={() => act("resume")}>Take off hold</button>
      ) : (
        <>
          <button onClick={() => act("advance")}>Next stage</button>{" "}
          <input placeholder="Hold reason" value={reason} onChange={(e) => setReason(e.target.value)} />{" "}
          <button onClick={() => act("hold")}>Put on hold</button>
        </>
      )}
      <p role="alert">{error}</p>
    </div>
  );
}