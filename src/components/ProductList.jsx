// src/components/ProductList.jsx
import { PRODUCTS } from "../data/products";

function formatRupiah(value) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(value);
}

function ProductList({
    selectedCategory,
    search,
    sort,
    onSearchChange,
    onSortChange,
    onAddToCart,
}) {
    const filtered = PRODUCTS.filter((p) => {
        const matchCat =
            selectedCategory === "Semua" || p.category === selectedCategory;
        const term = search.trim().toLowerCase();
        const matchSearch =
            term === "" ||
            p.name.toLowerCase().includes(term) ||
            p.shop.toLowerCase().includes(term);
        return matchCat && matchSearch;
    }).sort((a, b) => {
        if (sort === "termurah") return a.price - b.price;
        if (sort === "termahal") return b.price - a.price;
        if (sort === "terlaris") return b.sold - a.sold;
        return 0;
    });

    return (
        <section
            id="products"
            className="max-w-6xl mx-auto px-4 py-8 border-t border-slate-800/60"
        >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
                <div>
                    <h2 className="text-2xl md:text-3xl font-semibold">
                        Katalog Produk DelShop
                    </h2>
                    <p className="text-sm text-slate-300">
                        Tampilan mirip e-commerce modern: gambar produk, rating, terjual,
                        badge, dan informasi toko.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 md:justify-end">
                    <input
                        type="text"
                        placeholder="Cari produk / toko..."
                        value={search}
                        onChange={(e) => onSearchChange(e.target.value)}
                        className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-sky-500"
                    />
                    <select
                        value={sort}
                        onChange={(e) => onSortChange(e.target.value)}
                        className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-sky-500"
                    >
                        <option value="default">Urutkan</option>
                        <option value="termurah">Harga: Termurah</option>
                        <option value="termahal">Harga: Termahal</option>
                        <option value="terlaris">Terlaris</option>
                    </select>
                </div>
            </div>

            {filtered.length === 0 ? (
                <p className="text-sm text-slate-400">
                    Tidak ada produk yang cocok dengan filter saat ini.
                </p>
            ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {filtered.map((product) => (
                        <article
                            key={product.id}
                            className="rounded-xl border border-slate-800 bg-slate-900/80 overflow-hidden flex flex-col"
                        >
                            {/* gambar produk */}
                            <div className="relative h-40 bg-slate-800">
                                <img
                                    src={product.imageUrl}
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                />
                                {product.badge && (
                                    <span className="absolute top-2 left-2 text-[10px] px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950 font-semibold">
                                        {product.badge}
                                    </span>
                                )}
                                {product.freeShipping && (
                                    <span className="absolute bottom-2 left-2 text-[10px] px-2 py-0.5 rounded-full bg-sky-500/90 text-slate-950 font-semibold">
                                        Gratis Ongkir
                                    </span>
                                )}
                            </div>

                            {/* info produk */}
                            <div className="p-4 flex flex-col gap-2 flex-1">
                                <h3 className="font-semibold text-sm md:text-base line-clamp-2">
                                    {product.name}
                                </h3>
                                <p className="text-xs text-slate-400">{product.shop}</p>

                                <div className="flex items-center justify-between text-xs text-slate-300">
                                    <span>{product.category}</span>
                                    <span>
                                        ⭐ {product.rating} · Terjual {product.sold}
                                    </span>
                                </div>

                                <p className="font-semibold text-sky-300 text-sm">
                                    {formatRupiah(product.price)}
                                </p>

                                <button
                                    onClick={() => onAddToCart(product)}
                                    className="mt-2 text-xs px-3 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold"
                                >
                                    Tambah ke Keranjang
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}

export default ProductList;
