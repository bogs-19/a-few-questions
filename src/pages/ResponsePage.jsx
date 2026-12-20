import { ArrowLeft, Send, MessageSquareText } from "lucide-react";

function ResponsePage({
    reply,
    onReplyChange,
    onBack,
    onSubmit,
    isSubmitting,
    submitError,
}) {
    return (
        <main className="grid-background min-h-[calc(100vh-65px)] p-6 md:p-12 flex items-center justify-center">
            <div className="w-full max-w-4xl border-2 border-black bg-[#F5F3ED] brutal-shadow">
                {/* HEADER */}
                <div className="bg-[#7952EC] text-white border-b-2 border-black p-5 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <MessageSquareText size={24} />

                        <span className="font-bold text-sm">RUANG JAWABAN</span>
                    </div>

                    <span className="mono-text text-xs">BAGIAN 05</span>
                </div>

                {/* CONTENT */}
                <section className="p-7 md:p-12">
                    <div className="inline-block bg-[#FA7DA8] border-2 border-black px-3 py-2 text-xs font-bold mb-7">
                        SEKARANG GILIRANMU
                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                        JADI,
                        <br />
                        BAGAIMANA
                        <br />
                        MENURUTMU?
                    </h1>

                    <p className="mono-text text-sm leading-relaxed max-w-xl mb-8">
                        Aku sudah menyampaikan apa yang ingin aku katakan.
                        Sekarang, aku ingin mendengar apa yang ada di pikiranmu.
                        Nggak perlu memikirkan harus menjawab apa. Tulis saja
                        apa yang benar-benar kamu rasakan.
                    </p>

                    {/* TEXTAREA */}
                    <div className="mb-7">
                        <label className="block font-bold text-sm mb-3">
                            TULISKAN JAWABANMU DI SINI
                        </label>

                        <textarea
                            value={reply}
                            onChange={(event) =>
                                onReplyChange(event.target.value)
                            }
                            placeholder="Aku ingin mengatakan..."
                            rows={7}
                            disabled={isSubmitting}
                            className="w-full border-2 border-black bg-white p-5 text-sm leading-relaxed resize-y outline-none focus:shadow-[4px_4px_0_#111111] transition-all disabled:opacity-60"
                        />
                    </div>

                    <p className="mono-text text-xs text-gray-600 mb-8">
                        Kamu bebas menjawab kapan pun kamu siap. Aku nggak
                        memaksa dan akan menghargai jawabanmu.
                    </p>

                    {/* ERROR MESSAGE */}
                    {submitError && (
                        <div
                            role="alert"
                            className="bg-[#FA7DA8] border-2 border-black p-4 mb-7 text-sm font-bold"
                        >
                            {submitError}
                        </div>
                    )}

                    {/* BUTTONS */}
                    <div className="flex flex-wrap justify-between gap-4 border-t-2 border-black pt-6">
                        <button
                            onClick={onBack}
                            disabled={isSubmitting}
                            className="brutal-button bg-white px-5 py-3 font-bold text-xs flex items-center gap-2 disabled:opacity-40"
                        >
                            <ArrowLeft size={16} />
                            KEMBALI
                        </button>

                        <button
                            onClick={onSubmit}
                            disabled={!reply.trim() || isSubmitting}
                            className="brutal-button bg-[#BDF34D] px-6 py-3 font-bold text-xs flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? "MENGIRIM..." : "KIRIM JAWABAN"}

                            <Send size={16} />
                        </button>
                    </div>
                </section>
            </div>
        </main>
    );
}

export default ResponsePage;
