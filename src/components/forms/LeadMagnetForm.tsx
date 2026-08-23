"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";

export function LeadMagnetForm({ resourceSlug }: { resourceSlug: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [email, setEmail] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/lead-magnet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, resourceSlug }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p className="text-xs font-medium text-navy-700">
        Check your inbox — your download link is on its way.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="email"
        required
        placeholder="Your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full flex-1 rounded-sm border border-gray-300 px-3 py-2 text-sm focus:border-navy-500 focus:outline-none"
      />
      <Button type="submit" size="sm" variant="accent" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Download"}
      </Button>
    </form>
  );
}
