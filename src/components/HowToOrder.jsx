// src/components/HowToOrder.jsx
function HowToOrder() {
    return (
        <section
            id="how-to-order"
            className="max-w-6xl mx-auto px-4 py-10 border-t border-slate-800/60"
        >
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">
                Cara Pemesanan di DelShop (Flow Frontend)
            </h2>
            <div className="grid md:grid-cols-4 gap-4 text-sm">
                <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                    <p className="text-xs text-sky-300 mb-1">01 · Pilih Produk</p>
                    <p className="font-semibold mb-1">Browsing & filter katalog</p>
                    <p className="text-slate-300">
                        User menjelajahi katalog, memfilter kategori, dan mencari produk
                        atau toko tertentu.
                    </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                    <p className="text-xs text-sky-300 mb-1">02 · Tambah ke Keranjang</p>
                    <p className="font-semibold mb-1">Kelola keranjang</p>
                    <p className="text-slate-300">
                        Produk dapat ditambahkan ke keranjang, kuantitas bisa dinaikkan
                        atau diturunkan, dan item bisa dihapus.
                    </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                    <p className="text-xs text-sky-300 mb-1">03 · Review Pesanan</p>
                    <p className="font-semibold mb-1">Cek total & ringkasan</p>
                    <p className="text-slate-300">
                        User melihat ringkasan belanja: daftar produk, jumlah, dan total
                        harga sebelum checkout.
                    </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                    <p className="text-xs text-sky-300 mb-1">04 · Checkout (Simulasi)</p>
                    <p className="font-semibold mb-1">Siap disambungkan ke backend</p>
                    <p className="text-slate-300">
                        Tombol checkout mensimulasikan proses pemesanan. Di versi produksi,
                        tombol ini akan memanggil API backend untuk membuat order,
                        mengatur alamat, metode pembayaran, dan status transaksi.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default HowToOrder;
