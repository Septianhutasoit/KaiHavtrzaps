// src/components/CategorySection.jsx
import { CATEGORIES } from "../data/products";

const ICONS = {
    Merch: "🧥",
    Elektronik: "🎧",
    Voucher: "🎟️",
    Peralatan: "✏️",
    Event: "📅",
};

function CategorySection({ selectedCategory, onChangeCategory }) {
    return (
        <section
            id="categories"
            className="max-w-6xl mx-auto px-4 py-6 border-t border-slate-800/60"
        >
            <h2 className="text-lg md:text-xl font-semibold mb-3">
                Kategori Populer
            </h2>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 text-xs">
                {CATEGORIES.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => onChangeCategory(cat)}
                        className={`flex flex-col items-center justify-center rounded-xl border px-2 py-3 bg-slate-900/80 ${selectedCategory === cat
                                ? "border-sky-500 text-sky-300"
                                : "border-slate-800 text-slate-200 hover:border-sky-500/60 hover:text-sky-300"
                            }`}
                    >
                        <span className="text-xl mb-1">
                            {ICONS[cat] || "🛒"}
                        </span>
                        <span className="text-[11px] text-center">{cat}</span>
                    </button>
                ))}
            </div>
        </section>
    );
}

export default CategorySection;
