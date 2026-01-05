"use client";

import { useState } from "react";
import { generateWorksheet } from "@/lib/supabase/serverActions/worksheets";
import { Worksheet } from "@/types/worksheet";

export default function PracticePage() {
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [worksheet, setWorksheet] = useState<Worksheet | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    if (!subject || !topic) return;
    setLoading(true);

    try {
      const data = await generateWorksheet(subject, topic);
      setWorksheet(data);
    } catch (err) {
      console.error(err);
      alert("Failed to generate worksheet");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-md">
      <h1 className="text-2xl font-bold mb-6">Generate Practice Worksheet</h1>

      <form onSubmit={handleGenerate} className="space-y-4">
        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={e => setSubject(e.target.value)}
          className="w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
          required
        />

        <input
          type="text"
          placeholder="Topic"
          value={topic}
          onChange={e => setTopic(e.target.value)}
          className="w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gray-900 text-white py-2 rounded-lg hover:bg-gray-800 transition"
        >
          {loading ? "Generating..." : "Generate Worksheet"}
        </button>
      </form>

      {worksheet && (
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-2">Your Worksheet:</h2>
          <ul className="list-decimal list-inside space-y-1">
            {worksheet.questions.map((q, i) => (
              <li key={i}>{q.question}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
