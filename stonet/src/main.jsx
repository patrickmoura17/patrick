import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, Route, Routes, useLocation } from "react-router-dom";
import { StoreProvider } from "./store.jsx";
import { Footer, Header } from "./components/Layout.jsx";
import { AppTopBar, InstallBanner, TabBar, registerServiceWorker } from "./components/AppShell.jsx";
import { useIsPhone } from "./hooks.js";
import Home from "./pages/Home.jsx";
import Search from "./pages/Search.jsx";
import Product from "./pages/Product.jsx";
import { SupplierDirectory, SupplierProfile } from "./pages/Suppliers.jsx";
import Rfq from "./pages/Rfq.jsx";
import Account from "./pages/Account.jsx";
import NotFound from "./pages/NotFound.jsx";
import Container from "./pages/Container.jsx";
import Shared from "./pages/Shared.jsx";
import Login from "./pages/Login.jsx";
import Seller from "./pages/Seller.jsx";
import Settings from "./pages/Settings.jsx";
import Pricing from "./pages/Pricing.jsx";
import "@fontsource/source-sans-3/latin-300.css";
import "@fontsource/source-sans-3/latin-400.css";
import "@fontsource/source-sans-3/latin-600.css";
import "@fontsource/source-sans-3/latin-700.css";
import "./fonts.css";
import "./styles.css";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  const phone = useIsPhone();
  return (
    <HashRouter>
      <StoreProvider>
        <ScrollToTop />
        {phone ? <AppTopBar /> : <Header />}
        <main className={phone ? "app-main" : ""}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<Search />} />
            <Route path="/product/:id" element={<Product />} />
            <Route path="/suppliers" element={<SupplierDirectory />} />
            <Route path="/supplier/:id" element={<SupplierProfile />} />
            <Route path="/rfq" element={<Rfq />} />
            <Route path="/account" element={<Account />} />
            <Route path="/container" element={<Container />} />
            <Route path="/shared" element={<Shared />} />
            <Route path="/login" element={<Login />} />
            <Route path="/seller" element={<Seller />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        {!phone && <Footer />}
        <InstallBanner />
        <TabBar />
      </StoreProvider>
    </HashRouter>
  );
}

registerServiceWorker();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
