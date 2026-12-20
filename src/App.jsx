import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

// Komponen
import Navbar from "./components/layout/Navbar";

// Halaman
import WelcomePage from "./pages/WelcomePage";
import ConsentPage from "./pages/ConsentPage";
import QuestionnairePage from "./pages/QuestionnairePage";
import ResponsePage from "./pages/ResponsePage";

// Data dan Hooks
import { questions } from "./data/questions";
import useQuestionnaire from "./hooks/useQuestionnaire";

// Supabase
import { submitResponse } from "./services/responseService";

function App() {
    const [currentPage, setCurrentPage] = useState("welcome");

    const [reply, setReply] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState("");

    const questionnaire = useQuestionnaire(questions);

    // Mengirim jawaban ke database
    const handleSubmit = async () => {
        if (!reply.trim() || isSubmitting) return;

        setIsSubmitting(true);
        setSubmitError("");

        try {
            await submitResponse(questionnaire.answers, reply);

            setCurrentPage("thankyou");
        } catch (error) {
            console.error("Gagal mengirim jawaban:", error);

            setSubmitError(
                "Jawaban belum berhasil dikirim. Periksa koneksi internet dan coba lagi.",
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    // Mengatur halaman
    const renderPage = () => {
        switch (currentPage) {
            case "welcome":
                return (
                    <WelcomePage onStart={() => setCurrentPage("consent")} />
                );

            case "consent":
                return (
                    <ConsentPage
                        onAgree={() => setCurrentPage("questionnaire")}
                        onBack={() => setCurrentPage("welcome")}
                    />
                );

            case "questionnaire":
                return (
                    <QuestionnairePage
                        {...questionnaire}
                        onFinish={() => setCurrentPage("response")}
                        onBack={() => setCurrentPage("consent")}
                    />
                );

            case "response":
                return (
                    <ResponsePage
                        reply={reply}
                        onReplyChange={setReply}
                        onBack={() => setCurrentPage("questionnaire")}
                        onSubmit={handleSubmit}
                        isSubmitting={isSubmitting}
                        submitError={submitError}
                    />
                );

            case "thankyou":
                return (
                    <main className="grid-background min-h-[calc(100vh-65px)] p-6 md:p-12 flex items-center justify-center">
                        <div className="max-w-2xl w-full bg-[#F5F3ED] border-2 border-black p-8 md:p-12 brutal-shadow">
                            <div className="bg-[#BDF34D] border-2 border-black p-3 w-fit mb-8">
                                <span className="font-bold text-sm">
                                    JAWABAN BERHASIL DIKIRIM
                                </span>
                            </div>

                            <h1 className="text-4xl md:text-6xl font-bold mb-6">
                                TERIMA KASIH,
                                <br />
                                RORA.
                            </h1>

                            <p className="mono-text text-sm leading-relaxed mb-8">
                                Terima kasih sudah meluangkan waktu untuk
                                membaca dan memberikan jawaban. Aku menghargai
                                kejujuranmu.
                            </p>

                            <div className="bg-white border-2 border-black p-5 brutal-shadow">
                                <p className="mono-text text-xs font-bold mb-4">
                                    JAWABANMU
                                </p>

                                <p className="text-sm leading-relaxed whitespace-pre-wrap">
                                    {reply}
                                </p>
                            </div>

                            <p className="mono-text text-xs mt-8 text-right">
                                — Radhit (sun)
                            </p>
                        </div>
                    </main>
                );

            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen">
            {/* NAVBAR */}
            <Navbar
                currentPage={currentPage}
                onHome={() => setCurrentPage("welcome")}
                onGuide={() => setCurrentPage("consent")}
                onQuestionnaire={() => setCurrentPage("questionnaire")}
                onStart={() => setCurrentPage("consent")}
            />

            {/* TRANSISI HALAMAN */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentPage}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.25 }}
                >
                    {renderPage()}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}

export default App;
