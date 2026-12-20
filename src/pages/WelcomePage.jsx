import { ArrowRight, Sparkles } from "lucide-react";

function WelcomePage({ onStart }) {
    return (
        <main className="grid md:grid-cols-2 border-b-2 border-black">
            {/* BAGIAN KIRI */}
            <section className="grid-background p-8 md:p-14 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 bg-[#7952EC] text-white px-3 py-2 w-fit text-xs font-bold mb-8">
                    <Sparkles size={14} />
                    SEBUAH PENGALAMAN INTERAKTIF
                </div>

                <h1 className="text-5xl md:text-7xl font-bold leading-[0.95] tracking-tight mb-6">
                    SEBUAH
                    <br />
                    KUESIONER
                    <span className="text-[#7952EC]">.</span>
                </h1>

                <p className="mono-text text-sm md:text-base leading-relaxed max-w-md mb-8">
                    Ada beberapa pertanyaan sederhana yang ingin saya ajukan.
                    Luangkan sedikit waktu, nikmati prosesnya, dan jawablah
                    dengan jujur.
                </p>

                <button
                    onClick={onStart}
                    className="brutal-button bg-[#BDF34D] px-6 py-4 w-fit font-bold text-sm flex items-center gap-3"
                >
                    MULAI KUESIONER
                    <ArrowRight size={18} />
                </button>

                <p className="mono-text text-xs mt-8">KUESIONER NOMOR 001</p>
            </section>

            {/* BAGIAN KANAN */}
            <section className="bg-[#FA7DA8] border-t-2 md:border-t-0 md:border-l-2 border-black min-h-[350px] p-8 md:p-12 flex items-center justify-center">
                <div className="relative w-full max-w-sm">
                    <div className="absolute inset-0 bg-[#BDF34D] border-2 border-black translate-x-4 -translate-y-4" />

                    <div className="relative bg-[#F5F3ED] border-2 border-black p-8 brutal-shadow">
                        <div className="mono-text text-xs mb-8">
                            // PESAN PEMBUKA
                        </div>

                        <h2 className="text-4xl font-bold leading-tight mb-5">
                            SIAP
                            <br />
                            MENJAWAB
                            <br />
                            BEBERAPA
                            <br />
                            PERTANYAAN?
                        </h2>

                        <div className="h-2 bg-[#7952EC] border border-black mb-5" />

                        <p className="mono-text text-xs leading-relaxed">
                            Tidak perlu terburu-buru. Tidak ada jawaban benar
                            atau salah. Cukup jawab sesuai pikiranmu.
                        </p>

                        <div className="flex justify-end mt-8">
                            <span className="bg-[#BDF34D] border-2 border-black p-3">
                                <ArrowRight size={24} />
                            </span>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default WelcomePage;
