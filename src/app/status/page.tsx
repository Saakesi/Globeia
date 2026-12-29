"use client";
import { FormEvent, useState } from "react";

export default function StatusPage() {
  const [result, setResult] = useState("");

  async function check(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.currentTarget));
    const res = await fetch("/api/status", { method: "POST", body: JSON.stringify(body) });
    const data = await res.json();
    setResult(res.ok ? `${data.message} ${data.timing}` : data.error);
  }

  return (
    <main style={{ padding: 24 }}>
      <h1>Check your order</h1>
      <form onSubmit={check}>
        <input name="reference" placeholder="Order reference" required />{" "}
        <input name="email" type="email" placeholder="Email" required />{" "}
        <button>Check</button>
      </form>
      <p role="status">{result}</p>
    </main>
  );
}