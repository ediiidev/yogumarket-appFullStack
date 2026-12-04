import { Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import RegisterPage from "./pages/RegisterPage";
import CatalogPage from "./pages/CatalogPage";
import AnnouncementsPage from "./pages/AnnouncementsPage";
import { ShopProvider } from "./features/shop/store";

import "./App.css";
import PublicLayout from "./components/layout/PublicLayout";

function App() {
  return (
    <ShopProvider>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/announcements" element={<AnnouncementsPage />} />
        </Route>
      </Routes>
    </ShopProvider>
  );
}

export default App;
