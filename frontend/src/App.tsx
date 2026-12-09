import { BrowserRouter, Route, Routes } from "react-router-dom";
import FavoritesProvider from "./favorites/FavoritesProvider";
import SiteHeader from "./components/SiteHeader";
import Start from "./pages/Start";
import ApartmentList from "./pages/ApartmentList";
import ApartmentDetail from "./pages/ApartmentDetail";
import WhyCheaper from "./pages/WhyCheaper";
import ComparePage from "./pages/ComparePage";
import Favorites from "./pages/Favorites";

export default function App() {
  return (
    <FavoritesProvider>
      <BrowserRouter>
        <SiteHeader />
        <Routes>
          <Route path="/" element={<Start />} />
          <Route path="/boliger" element={<ApartmentList />} />
          <Route path="/leilighet/:id" element={<ApartmentDetail />} />
          <Route path="/leilighet/:id/hvorfor" element={<WhyCheaper />} />
          <Route path="/sammenlign" element={<ComparePage />} />
          <Route path="/favoritter" element={<Favorites />} />
        </Routes>
      </BrowserRouter>
    </FavoritesProvider>
  );
}