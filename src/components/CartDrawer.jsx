// src/components/CartDrawer.jsx
function formatRupiah(value) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(value);
}

function CartDrawer({
    open,
    onClose,
    cart,
    onUpdateQuantity,
    onRemove,
    onClear,
    total,
    onCheckout,
}) {
    return (
        <div
            className={`fixed inset-0 z-40 ${open ? "pointer-events-auto" : "pointer-events-none"
                }`}
        >
            <div
                className={`absolute inset-0 bg-black/60 transition-opacity ${open ? "opacity-100" : "opacity-0"
                    }`}
                onClick={onClose}
            />

            <div
                className={`absolute right-0 top-0 h-full w-full max-w-md bg-slate-950 border-l border-slate-800 shadow-xl transform transition-transform ${open ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
                    <div>
                        <p className="font-semibold text-sm">Keranjang Belanja</p>
                        <p className="text-xs text-slate-400">
                            Kelola item sebelum melanjutkan ke proses checkout (simulasi).
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-xs px-2 py-1 rounded-md border border-slate-700 text-slate-300 hover:border-sky-500 hover:text-sky-300"
                    >
                        Tutup
                    </button>
                </div>

                <div className="flex flex-col h-[calc(100%-48px)]">
                    <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
                        {cart.length === 0 ? (
                            <p className="text-sm text-slate-400">
                                Keranjang masih kosong. Tambahkan produk dari katalog DelShop.
                            </p>
                        ) : (
                            cart.map((item) => (
                                <div
                                    key={item.id}
                                    className="border border-slate-800 rounded-lg p-3 flex flex-col gap-2"
                                >
                                    <div className="flex justify-between gap-2">
                                        <div>
                                            <p className="text-sm font-semibold">{item.name}</p>
                                            <p className="text-xs text-slate-400">
                                                {item.shop} · {item.category}
                                            </p>
                                        </div>
                                        <button
                                            onClick={() => onRemove(item.id)}
                                            className="text-[11px] text-rose-400 hover:text-rose-300"
                                        >
                                            Hapus
                                        </button>
                                    </div>
                                    <div className="flex items-center justify-between text-xs">
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() => onUpdateQuantity(item.id, -1)}
                                                className="w-6 h-6 flex items-center justify-center rounded border border-slate-700 hover:border-sky-500 hover:text-sky-300"
                                            >
                                                −
                                            </button>
                                            <span>{item.quantity}</span>
                                            <button
                                                onClick={() => onUpdateQuantity(item.id, 1)}
                                                className="w-6 h-6 flex items-center justify-center rounded border border-slate-700 hover:border-sky-500 hover:text-sky-300"
                                            >
                                                +
                                            </button>
                                        </div>
                                        <p className="font-semibold text-sky-300">
                                            {formatRupiah(item.price * item.quantity)}
                                        </p>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    <div className="border-t border-slate-800 px-4 py-3 space-y-2">
                        <div className="flex justify-between text-sm">
                            <span>Total</span>
                            <span className="font-semibold text-emerald-400">
                                {formatRupiah(total)}
                            </span>
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={onClear}
                                className="flex-1 text-xs px-3 py-2 rounded-lg border border-slate-700 text-slate-300 hover:border-rose-500 hover:text-rose-300"
                                disabled={!cart.length}
                            >
                                Kosongkan
                            </button>
                            <button
                                onClick={onCheckout}
                                className="flex-1 text-xs px-3 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold disabled:opacity-40 disabled:cursor-not-allowed"
                                disabled={!cart.length}
                            >
                                Checkout (Simulasi)
                            </button>
                        </div>
                        <p className="text-[11px] text-slate-500">
                            Di sistem produksi, tombol checkout ini akan memanggil API backend
                            untuk membuat order & pembayaran.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CartDrawer;
