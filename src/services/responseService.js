import { supabase } from "../lib/supabase";

export async function submitResponse(answers, reply) {
    const { error } = await supabase.from("confession_responses").insert({
        answers: answers,
        confession_reply: reply,
    });

    if (error) {
        console.error("Gagal menyimpan jawaban:", error);
        throw error;
    }

    return true;
}
