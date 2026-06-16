// src/App.jsx
import { useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CategorySection from "./components/CategorySection";
import ProductList from "./components/ProductList";
import HowToOrder from "./components/HowToOrder";
import CartDrawer from "./components/CartDrawer";
import Footer from "./components/Footer"  
import { PRODUCTS } from "./data/products";

function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

function App() {
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartTotalNumber = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity * item.price, 0),
    [cart]
  );

  const cartTotalFormatted = formatRupiah(cartTotalNumber);

  function handleAddToCart(product) {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setShowCart(true);
  }

  function handleUpdateQuantity(id, delta) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function handleRemoveFromCart(id) {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }

  function handleClearCart() {
    setCart([]);
  }

  function handleMockCheckout() {
    if (!cart.length) return;
    alert(
      "Checkout ini masih simulasi frontend. Untuk versi produksi, tombol ini akan memanggil API backend (misalnya Laravel/Node) dan payment gateway."
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setShowCart(true)}
      />

      <main className="flex-1">
        <Hero cartCount={cartCount} cartTotal={cartTotalFormatted} />
        <CategorySection
          selectedCategory={selectedCategory}
          onChangeCategory={setSelectedCategory}
        />
        <ProductList
          selectedCategory={selectedCategory}
          search={search}
          sort={sort}
          onSearchChange={setSearch}
          onSortChange={setSort}
          onAddToCart={handleAddToCart}
        />
        <HowToOrder />
      </main>

      <CartDrawer
        open={showCart}
        onClose={() => setShowCart(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemove={handleRemoveFromCart}
        onClear={handleClearCart}
        total={cartTotalNumber}
        onCheckout={handleMockCheckout}
      />

      <Footer />
    </div>
  );
}

export default App;
