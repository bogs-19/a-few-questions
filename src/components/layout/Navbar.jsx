import { Code2, ArrowRight } from "lucide-react";

function Navbar({ currentPage, onHome, onGuide, onQuestionnaire, onStart }) {
    const navItems = [
        { label: "BERANDA", page: "welcome", action: onHome },
        { label: "PETUNJUK", page: "consent", action: onGuide },
        {
            label: "KUESIONER",
            page: "questionnaire",
            action: onQuestionnaire,
        },
    ];

    return (
        <nav className="flex flex-col md:flex-row border-b-2 border-black bg-[#F5F3ED]">
            {/* LOGO */}
            <button
                type="button"
                onClick={onHome}
                className="bg-[#BDF34D] border-b-2 md:border-b-0 md:border-r-2 border-black px-5 py-4 flex items-center justify-center gap-2"
            >
                <Code2 size={18} strokeWidth={2.5} />

                <span className="font-bold text-sm whitespace-nowrap">
                    KUESIONER 001
                </span>
            </button>

            {/* NAVIGASI */}
            <div className="flex-1 grid grid-cols-3 items-center text-center">
                {navItems.map((item) => (
                    <button
                        key={item.page}
                        type="button"
                        onClick={item.action}
                        aria-current={
                            currentPage === item.page ? "page" : undefined
                        }
                        className={`px-2 py-4 text-xs font-bold transition-colors duration-150 ${
                            currentPage === item.page
                                ? "bg-[#BDF34D]"
                                : "hover:bg-[#BDF34D]"
                        }`}
                    >
                        {item.label}
                    </button>
                ))}
            </div>

            {/* TOMBOL MULAI */}
            <button
                type="button"
                onClick={onStart}
                className="bg-[#7952EC] text-white px-6 py-4 border-t-2 md:border-t-0 md:border-l-2 border-black flex items-center justify-center gap-3 font-bold text-xs hover:bg-[#6740D6] transition-colors"
            >
                MULAI
                <ArrowRight size={16} />
            </button>
        </nav>
    );
}

export default Navbar;
