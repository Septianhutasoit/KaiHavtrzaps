// src/components/Navbar.jsx
function Navbar({ cartCount, onOpenCart }) {
    return (
        <header className="border-b border-slate-800/60 bg-slate-950/80 backdrop-blur sticky top-0 z-30">
            <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-sky-500 to-emerald-400 flex items-center justify-center text-xs font-bold">
                        DS
                    </div>
                    <div>
                        <p className="font-semibold tracking-tight">DelShop</p>
                        <p className="text-xs text-slate-400">
                            E-commerce ekosistem kampus IT Del
                        </p>
                    </div>
                </div>

                <nav className="hidden md:flex gap-6 text-sm text-slate-300">
                    <a href="#hero" className="hover:text-sky-400">
                        Beranda
                    </a>
                    <a href="#categories" className="hover:text-sky-400">
                        Kategori
                    </a>
                    <a href="#products" className="hover:text-sky-400">
                        Produk
                    </a>
                    <a href="#how-to-order" className="hover:text-sky-400">
                        Cara Pesan
                    </a>
                </nav>

                <button
                    onClick={onOpenCart}
                    className="relative flex items-center gap-2 text-xs md:text-sm px-3 py-1.5 rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold shadow-sm"
                >
                    <span>Keranjang</span>
                    <span className="w-5 h-5 rounded-full bg-slate-950 text-[10px] flex items-center justify-center font-bold">
                        {cartCount}
                    </span>
                </button>
            </div>
        </header>
    );
}

export default Navbar;
