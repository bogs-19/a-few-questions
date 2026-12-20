import {
    ArrowLeft,
    ArrowRight,
    Check,
    ClipboardList,
    BookOpen,
} from "lucide-react";

function QuestionnairePage({
    currentIndex,
    currentQuestion,
    currentAnswer,
    progress,
    isAnswered,
    totalQuestions,
    answerQuestion,
    goToNext,
    goToPrevious,
    onFinish,
    onBack,
}) {
    const isLastQuestion = currentIndex === totalQuestions - 1;

    const canContinue = currentQuestion.type === "story" || isAnswered;

    const handlePrevious = () => {
        if (currentIndex === 0) {
            onBack();
        } else {
            goToPrevious();
        }
    };

    const handleNext = () => {
        if (!canContinue) return;

        if (isLastQuestion) {
            onFinish();
        } else {
            goToNext();
        }
    };

    return (
        <main className="grid-background min-h-[calc(100vh-65px)] p-5 md:p-10 flex items-center justify-center">
            <div className="w-full max-w-6xl grid md:grid-cols-5 border-2 border-black bg-[#F5F3ED] brutal-shadow">
                {/* BAGIAN KIRI */}
                <section className="md:col-span-3 p-6 md:p-10">
                    {/* HEADER */}
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
                        <span className="bg-[#7952EC] text-white px-3 py-2 text-xs font-bold">
                            KUESIONER / 001
                        </span>

                        <span className="mono-text text-xs">
                            {currentQuestion.type === "story"
                                ? "BAGIAN"
                                : "PERTANYAAN"}{" "}
                            {String(currentIndex + 1).padStart(2, "0")}
                            {" / "}
                            {String(totalQuestions).padStart(2, "0")}
                        </span>
                    </div>

                    {/* PROGRESS */}
                    <div className="mb-10">
                        <div className="flex justify-between mono-text text-xs mb-2">
                            <span>PROGRES PENGISIAN</span>
                            <span>{Math.round(progress)}%</span>
                        </div>

                        <div className="h-4 border-2 border-black bg-white overflow-hidden">
                            <div
                                className="h-full bg-[#BDF34D] border-r-2 border-black transition-all duration-300"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>

                    {/* KATEGORI */}
                    <div className="flex items-center gap-2 mb-5">
                        <span className="w-3 h-3 bg-[#FA7DA8] border border-black" />

                        <span className="mono-text text-xs font-bold">
                            {currentQuestion.category}
                        </span>
                    </div>

                    {/* JUDUL */}
                    <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
                        {currentQuestion.question}
                    </h1>

                    <p className="mono-text text-xs md:text-sm text-gray-600 mb-8 leading-relaxed">
                        {currentQuestion.description}
                    </p>

                    {/* PILIHAN GANDA */}
                    {currentQuestion.type === "choice" && (
                        <div className="space-y-3">
                            {currentQuestion.options.map((option, index) => {
                                const isSelected = currentAnswer === option;

                                return (
                                    <button
                                        key={index}
                                        type="button"
                                        onClick={() =>
                                            answerQuestion(
                                                currentQuestion.id,
                                                option,
                                            )
                                        }
                                        aria-pressed={isSelected}
                                        className={`w-full border-2 border-black p-4 text-left flex items-center gap-4 transition-all ${
                                            isSelected
                                                ? "bg-[#BDF34D] shadow-[4px_4px_0_#111111] translate-x-[-2px]"
                                                : "bg-white hover:bg-[#F0E9E1]"
                                        }`}
                                    >
                                        <span className="w-8 h-8 flex items-center justify-center border-2 border-black text-xs font-bold shrink-0">
                                            {String.fromCharCode(65 + index)}
                                        </span>

                                        <span className="font-semibold text-sm md:text-base flex-1">
                                            {option}
                                        </span>

                                        {isSelected && (
                                            <Check size={20} strokeWidth={3} />
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    )}

                    {/* JAWABAN TEKS */}
                    {currentQuestion.type === "text" && (
                        <textarea
                            value={currentAnswer}
                            onChange={(event) =>
                                answerQuestion(
                                    currentQuestion.id,
                                    event.target.value,
                                )
                            }
                            placeholder={currentQuestion.placeholder}
                            rows={5}
                            className="w-full border-2 border-black bg-white p-5 mono-text text-sm resize-y outline-none focus:shadow-[4px_4px_0_#111111] transition-all"
                        />
                    )}

                    {/* CERITA KHUSUS */}
                    {currentQuestion.type === "story" && (
                        <div className="bg-white border-2 border-black p-5 md:p-8 brutal-shadow">
                            {/* HEADER PESAN */}
                            <div className="flex justify-between items-center border-b-2 border-black pb-4 mb-6">
                                <div className="flex items-center gap-2">
                                    <BookOpen size={19} />

                                    <span className="mono-text text-xs font-bold">
                                        SEBUAH PESAN
                                    </span>
                                </div>

                                <span className="mono-text text-xs">
                                    UNTUK RORA
                                </span>
                            </div>

                            {/* JUDUL CERITA */}
                            <h2 className="text-2xl md:text-3xl font-bold leading-tight mb-8">
                                Untuk Rora,
                                <br />
                                ada sesuatu yang ingin kusampaikan.
                            </h2>

                            {/* ISI CERITA */}
                            <div className="space-y-6 text-sm md:text-base leading-[1.9] text-gray-800">
                                {currentQuestion.paragraphs.map(
                                    (paragraph, index) => (
                                        <p key={index}>{paragraph}</p>
                                    ),
                                )}
                            </div>

                            {/* TANDA TANGAN */}
                            <div className="border-t-2 border-black mt-8 pt-6 flex justify-end">
                                <div className="bg-[#BDF34D] border-2 border-black px-5 py-4 font-bold text-sm">
                                    {currentQuestion.signature}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* NAVIGASI */}
                    <div className="flex flex-wrap justify-between gap-4 mt-10 pt-6 border-t-2 border-black">
                        <button
                            type="button"
                            onClick={handlePrevious}
                            className="brutal-button bg-white px-5 py-3 font-bold text-xs flex items-center gap-2"
                        >
                            <ArrowLeft size={16} />

                            {currentIndex === 0 ? "KEMBALI" : "SEBELUMNYA"}
                        </button>

                        <button
                            type="button"
                            onClick={handleNext}
                            disabled={!canContinue}
                            className="brutal-button bg-[#BDF34D] px-5 py-3 font-bold text-xs flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            {isLastQuestion
                                ? "LANJUT KE JAWABAN"
                                : "SELANJUTNYA"}

                            <ArrowRight size={16} />
                        </button>
                    </div>
                </section>

                {/* BAGIAN KANAN */}
                <section className="md:col-span-2 bg-[#FA7DA8] border-t-2 md:border-t-0 md:border-l-2 border-black p-6 md:p-9 flex flex-col justify-between">
                    <div className="bg-[#7952EC] text-white border-2 border-black p-6 brutal-shadow">
                        {/* HEADER INFORMASI */}
                        <div className="flex justify-between items-center mb-10">
                            <ClipboardList size={30} />

                            <span className="mono-text text-xs">
                                INFORMASI / 001
                            </span>
                        </div>

                        {/* JUDUL INFORMASI */}
                        <h2 className="text-3xl font-bold leading-tight mb-6">
                            {currentQuestion.type === "story" ? (
                                <>
                                    ADA
                                    <br />
                                    SESUATU
                                    <br />
                                    YANG INGIN
                                    <br />
                                    KUSAMPAIKAN.
                                </>
                            ) : (
                                <>
                                    JAWAB
                                    <br />
                                    DENGAN
                                    <br />
                                    SANTAI.
                                </>
                            )}
                        </h2>

                        {/* INFORMASI TAMBAHAN */}
                        <div className="border-t border-white/50 pt-5 space-y-5 mono-text text-xs leading-relaxed">
                            {currentQuestion.type === "story" ? (
                                <>
                                    <div>
                                        <p className="font-bold mb-1">
                                            01 / BACA SAMPAI SELESAI
                                        </p>
                                        <p>
                                            Luangkan sedikit waktu untuk membaca
                                            pesan ini.
                                        </p>
                                    </div>

                                    <div>
                                        <p className="font-bold mb-1">
                                            02 / TIDAK PERLU TERBURU-BURU
                                        </p>
                                        <p>Kamu bisa membaca dengan santai.</p>
                                    </div>

                                    <div>
                                        <p className="font-bold mb-1">
                                            03 / SETELAH INI
                                        </p>
                                        <p>
                                            Ada ruang untuk menyampaikan apa
                                            yang kamu pikirkan.
                                        </p>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div>
                                        <p className="font-bold mb-1">
                                            01 / TIDAK ADA BATAS WAKTU
                                        </p>
                                        <p>Kamu bisa menjawab dengan tenang.</p>
                                    </div>

                                    <div>
                                        <p className="font-bold mb-1">
                                            02 / JAWAB DENGAN JUJUR
                                        </p>
                                        <p>
                                            Tidak ada jawaban benar atau salah.
                                        </p>
                                    </div>

                                    <div>
                                        <p className="font-bold mb-1">
                                            03 / TETAP JADI DIRIMU
                                        </p>
                                        <p>
                                            Jawablah sesuai dengan apa yang kamu
                                            pikirkan.
                                        </p>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    {/* FOOTER */}
                    <div className="mt-10 flex justify-between items-end">
                        <span className="mono-text text-xs font-bold">
                            KUESIONER NOMOR 001
                        </span>

                        <span className="text-5xl font-bold">
                            {String(currentIndex + 1).padStart(2, "0")}
                        </span>
                    </div>
                </section>
            </div>
        </main>
    );
}

export default QuestionnairePage;
