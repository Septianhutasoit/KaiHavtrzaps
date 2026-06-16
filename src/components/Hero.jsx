// src/components/Hero.jsx
function Hero({ cartCount, cartTotal }) {
    return (
        <section
            id="hero"
            className="max-w-6xl mx-auto px-4 py-10 md:py-14 grid md:grid-cols-2 gap-10 items-center"
        >
            <div className="space-y-5">
                <p className="inline-flex items-center gap-2 text-xs font-medium px-2.5 py-1 rounded-full bg-sky-500/10 text-sky-300 border border-sky-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Terinspirasi tampilan e-commerce modern
                </p>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
                    DelShop:{" "}
                    <span className="text-sky-400">
                        marketplace internal kampus IT Del
                    </span>
                </h1>
                <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                    Belanja merch kampus, voucher, tiket event, dan kebutuhan mahasiswa
                    dalam satu platform. Tampilan modern dan responsif yang siap
                    dikembangkan menjadi e-commerce penuh seperti Tokopedia versi
                    ekosistem kampus.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <a
                        href="#products"
                        className="px-4 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-sm font-semibold text-slate-950 text-center"
                    >
                        Belanja Sekarang
                    </a>
                    <a
                        href="#how-to-order"
                        className="px-4 py-2.5 rounded-lg border border-slate-700 text-sm hover:border-sky-500/70 hover:text-sky-300 text-center"
                    >
                        Lihat Cara Pemesanan
                    </a>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 text-xs text-slate-300">
                    <div>
                        <p className="font-semibold text-slate-100">UI Modern</p>
                        <p>Layout mirip e-commerce besar, rapi dan responsif.</p>
                    </div>
                    <div>
                        <p className="font-semibold text-slate-100">Siap Dikembangkan</p>
                        <p>Frontend bisa disambungkan ke API & payment gateway.</p>
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                        <p className="font-semibold text-slate-100">Status Keranjang</p>
                        <p>
                            {cartCount} item · Perkiraan:{" "}
                            <span className="text-emerald-400 font-semibold">
                                {cartTotal}
                            </span>
                        </p>
                    </div>
                </div>
            </div>

            {/* Banner / Image area */}
            <div className="relative">
                <div className="absolute -inset-8 bg-sky-500/20 blur-3xl opacity-40" />
                <div className="relative rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-xl space-y-4">
                    <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-900">
                        {/* Ini area gambar banner, nanti bisa lu ganti dengan img asli */}
                        <div className="h-40 md:h-52 bg-gradient-to-br from-sky-500/40 via-emerald-400/30 to-violet-500/40 flex items-center justify-center">
                            <p className="text-xs md:text-sm font-semibold text-slate-950 bg-slate-100/70 px-3 py-1 rounded-full">
                                Banner Promo / Campaign DelShop
                            </p>
                        </div>
                    </div>
                    <p className="text-xs text-slate-300">
                        Area di atas bisa diganti dengan gambar banner promo seperti di
                        Tokopedia: slider promo, diskon merch, event kampus, dan lain-lain.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default Hero;
