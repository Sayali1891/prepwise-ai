import Link from "next/link";
import StudyForm from "@/components/StudyForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto mb-4 text-right">
        <Link
          href="/plans"
          className="text-blue-600 font-semibold"
        >
          View Saved Plans →
        </Link>
      </div>

      <StudyForm />
    </main>
  );
}