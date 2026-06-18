type PlanCardProps = {
  subject: string;
  examDate: string;
  topics: string;
  plan: string;
};

export default function PlanCard({
  subject,
  examDate,
  topics,
  plan,
}: PlanCardProps) {
  return (
    <div className="bg-white shadow rounded-lg p-5">
      <h2 className="text-xl font-bold mb-2">
        {subject}
      </h2>

      <p className="text-gray-600 mb-2">
        Exam Date: {examDate}
      </p>

      <p className="mb-3">
        <strong>Topics:</strong> {topics}
      </p>

      <div className="bg-gray-100 p-3 rounded">
        <pre className="whitespace-pre-wrap">
          {plan}
        </pre>
      </div>
    </div>
  );
}