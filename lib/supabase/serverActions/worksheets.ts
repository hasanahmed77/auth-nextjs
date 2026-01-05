"use server";

import { createSupabaseServerClient } from "../server";
import { Worksheet, Question } from "@/types/worksheet";

const dummyQuestions = [
  "Solve 2x + 3 = 7",
  "Solve 3x − 5 = 10",
  "Simplify 4(x + 2) − 5",
  "Factor x^2 − 9",
  "Solve for y: 2y − 4 = 10",
  "Solve 5x + 7 = 2x + 13",
  "Simplify 3(x − 1) + 2"
];

export async function generateWorksheet(subject: string, topic: string) {
  const supabase = await createSupabaseServerClient();

  // 1️⃣ Get current user
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Not logged in");

  // 2️⃣ Pick 5–7 random questions
  const questions: Question[] = [];
  const shuffled = dummyQuestions.sort(() => Math.random() - 0.5);
  shuffled.slice(0, Math.floor(Math.random() * 3) + 5).forEach(q => {
    questions.push({ question: q });
  });

  // 3️⃣ Save to DB
    const { data, error } = await supabase
    .from("worksheets")
    .insert({
        user_id: user.id,
        subject,
        topic,
        questions,
    })
    .select()
    .single();


  if (error) throw error;

  return data;
}
