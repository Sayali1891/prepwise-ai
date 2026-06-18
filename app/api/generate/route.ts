import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { subject, topics, examDate } = await req.json();

    const topicsList = topics
      .split(",")
      .map((topic: string) => topic.trim());

    let plan = `📚 Study Plan for ${subject}\n\n`;
    plan += `📝 Exam Date: ${examDate}\n\n`;

    topicsList.forEach((topic: string, index: number) => {
      plan += `Day ${index + 1}: Study ${topic}\n`;
    });

    plan += `\nFinal Day: Revision + Mock Test`;

    return NextResponse.json({
      success: true,
      plan,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to generate plan",
      },
      { status: 500 }
    );
  }
}