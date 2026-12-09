"use client";

import { useState } from "react";

export function CopySnippet({ id, snippet }: { id: string; snippet: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      (document.getElementById(id) as HTMLTextAreaElement | null)?.select();
    }
  }
  return (
    <div className="embed-snippet">
      <label htmlFor={id}>Einbau-Code</label>
      <textarea id={id} readOnly rows={4} value={snippet} onFocus={(event) => event.currentTarget.select()} />
      <button type="button" className="button" onClick={copy}>{copied ? "Kopiert" : "Code kopieren"}</button>
    </div>
  );
}
