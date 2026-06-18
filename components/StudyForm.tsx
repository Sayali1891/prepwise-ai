"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function StudyForm() {
  const [subject, setSubject] = useState("");
  const [topics, setTopics] = useState("");
  const [examDate, setExamDate] = useState("");

  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);

  const generatePlan = async () => {
    if (!subject || !topics || !examDate) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          subject,
          topics,
          examDate,
        }),
      });

      const data = await response.json();

      setPlan(data.plan);

      await supabase.from("study_plans").insert([
        {
          subject,
          topics,
          exam_date: examDate,
          plan: data.plan,
        },
      ]);
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div className="w-full border p-3 rounded mb-4 text-black">
      <h1 className="text-3xl font-bold mb-6 text-center text-black">
        PrepWise AI
      </h1>

      <input
        type="text"
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        className="w-full border p-3 rounded mb-4"
      />

      <textarea
        placeholder="Topics (comma separated)"
        value={topics}
        onChange={(e) => setTopics(e.target.value)}
        className="w-full border p-3 rounded mb-4"
        rows={4}
      />

      <input
        type="date"
        value={examDate}
        onChange={(e) => setExamDate(e.target.value)}
        className="w-full border p-3 rounded mb-4"
      />

      <button
        onClick={generatePlan}
        disabled={loading}
        className="bg-blue-600 text-white px-6 py-3 rounded w-full"
      >
        {loading ? "Generating..." : "Generate Study Plan"}
      </button>

      {plan && (
       <div className="max-w-2xl mx-auto bg-white text-black p-6 rounded-lg shadow">
          <h2 className="font-bold mb-2">
            Generated Plan
          </h2>

         <pre className="whitespace-pre-wrap text-black">
  {plan}
</pre>
        </div>
      )}
    </div>
  );
}