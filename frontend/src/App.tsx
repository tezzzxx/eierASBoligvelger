import { BrowserRouter, Route, Routes } from "react-router-dom";
import FavoritesProvider from "./favorites/FavoritesProvider";
import Layout from "./components/Layout";
import Start from "./pages/Start";
import ApartmentDetail from "./pages/ApartmentDetail";
import WhyCheaper from "./pages/WhyCheaper";
import ComparePage from "./pages/ComparePage";
import Favorites from "./pages/Favorites";
import MyPage from "./pages/MyPage";
import Ranking from "./pages/Ranking";
import Confirm from "./pages/Confirm";
import Receipt from "./pages/Receipt";
import Building from "./pages/Building";

export default function App() {
  return (
    <FavoritesProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Start />} />
            <Route path="/bygget" element={<Building />} />
            <Route path="/boliger" element={<Building />} />
            <Route path="/leilighet/:id" element={<ApartmentDetail />} />
            <Route path="/leilighet/:id/hvorfor" element={<WhyCheaper />} />
            <Route path="/sammenlign" element={<ComparePage />} />
            <Route path="/favoritter" element={<Favorites />} />
            <Route path="/rangering" element={<Ranking />} />
            <Route path="/bekreft" element={<Confirm />} />
            <Route path="/kvittering" element={<Receipt />} />
            <Route path="/min-side" element={<MyPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </FavoritesProvider>
  );
}
