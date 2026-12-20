import { ArrowLeft, ArrowRight, ClipboardList } from "lucide-react";

function ConsentPage({ onAgree, onBack }) {
    return (
        <main className="grid-background min-h-[calc(100vh-65px)] p-6 md:p-12 flex items-center justify-center">
            <div className="w-full max-w-5xl grid md:grid-cols-5 border-2 border-black bg-[#F5F3ED] brutal-shadow">
                {/* BAGIAN KIRI */}
                <section className="md:col-span-3 p-7 md:p-12">
                    <div className="flex items-center gap-2 mb-10">
                        <span className="bg-[#7952EC] text-white px-3 py-2 text-xs font-bold">
                            KUESIONER / 001
                        </span>

                        <span className="mono-text text-xs">TAHAP 01</span>
                    </div>

                    <p className="mono-text text-sm mb-4">
                        SEBELUM KITA MULAI...
                    </p>

                    <h1 className="text-4xl md:text-6xl font-bold leading-[1.05] mb-6">
                        APAKAH
                        <br />
                        KAMU
                        <br />
                        BERSEDIA
                        <br />
                        MENJAWAB
                        <br />
                        BEBERAPA
                        <span className="text-[#7952EC]"> PERTANYAAN?</span>
                    </h1>

                    <p className="mono-text text-sm leading-relaxed max-w-md mb-10">
                        Tenang saja, tidak akan memakan banyak waktumu. Hanya
                        ada beberapa pertanyaan sederhana yang ingin saya
                        ajukan. Jawablah dengan santai dan sesuai dengan apa
                        yang kamu pikirkan.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <button
                            onClick={onAgree}
                            className="brutal-button bg-[#BDF34D] px-6 py-4 font-bold text-sm flex items-center gap-3"
                        >
                            YA, SAYA BERSEDIA!
                            <ArrowRight size={18} />
                        </button>

                        <button
                            onClick={onBack}
                            className="brutal-button bg-white px-6 py-4 font-bold text-sm flex items-center gap-3"
                        >
                            LAIN KALI
                            <ArrowLeft size={18} />
                        </button>
                    </div>
                </section>

                {/* BAGIAN KANAN */}
                <section className="md:col-span-2 bg-[#FA7DA8] border-t-2 md:border-t-0 md:border-l-2 border-black p-7 md:p-9 flex items-center justify-center">
                    <div className="w-full bg-[#7952EC] text-white border-2 border-black p-6 brutal-shadow">
                        <div className="flex justify-between items-center mb-10">
                            <ClipboardList size={32} />

                            <span className="mono-text text-xs">
                                CATATAN_001
                            </span>
                        </div>

                        <h2 className="text-3xl font-bold mb-6">
                            BEBERAPA HAL YANG PERLU DIKETAHUI.
                        </h2>

                        <div className="space-y-5 mono-text text-xs leading-relaxed">
                            <div className="border-t border-white/40 pt-4">
                                <p className="font-bold mb-1">
                                    01 / TIDAK PERLU TERBURU-BURU
                                </p>
                                <p>Tidak ada batas waktu untuk menjawab.</p>
                            </div>

                            <div className="border-t border-white/40 pt-4">
                                <p className="font-bold mb-1">
                                    02 / JAWAB DENGAN JUJUR
                                </p>
                                <p>Tidak ada jawaban benar atau salah.</p>
                            </div>

                            <div className="border-t border-white/40 pt-4">
                                <p className="font-bold mb-1">
                                    03 / NIKMATI PROSESNYA
                                </p>
                                <p>
                                    Anggap saja ini pengalaman kecil yang
                                    menyenangkan.
                                </p>
                            </div>
                        </div>

                        <div className="mt-10 border-t border-white/40 pt-4 text-right mono-text text-xs">
                            AKHIR PENGANTAR.
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}

export default ConsentPage;
