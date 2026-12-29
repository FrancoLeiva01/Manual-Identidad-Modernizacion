import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import { Sidebar } from "./components/Sidebar";
import { Navbar } from "./components/Navbar";
import { Home } from "./pages/home";
import { Footers } from "./pages/FootersPage";
import { Navbars } from "./pages/NavbarsPage";
import { Layouts } from "./pages/LayoutsPage";
import { Sidebars } from "./pages/SidebarsPage";
import { ScrollToTop } from "./components/ScrollToTop";
import { Buscador } from "./components/Buscador";
import { KitUI } from "./pages/KitUIPage";
import { CrearPage } from "./pages/CrearPage";
import { PaletasPage } from "./pages/PaletasPage";
import { RecursosPage } from "./pages/RecursosPage";
import { EfectosPage } from "./pages/EfectosPage";
import { PedidoProvider } from "./context/PedidoProvider";

function App() {
  return (
    <BrowserRouter>
      <PedidoProvider>
        <ScrollToTop />
        <div className="flex min-h-screen bg-fondo">
          <Sidebar />
          <main className="flex-1 min-w-0">
            <Buscador />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/crear" element={<CrearPage />} />
              <Route path="/paletas" element={<PaletasPage />} />
              <Route path="/recursos" element={<RecursosPage />} />
              <Route path="/componentes" element={<Navigate to="/recursos" replace />} />
              <Route path="/layouts" element={<Layouts />} />
              <Route path="/efectos" element={<EfectosPage />} />
              <Route path="/footers" element={<Footers />} />
              <Route path="/navbars" element={<Navbars />} />
              <Route path="/sidebars" element={<Sidebars />} />
              <Route path="/ui" element={<KitUI />} />
              {/* Ruta vieja que se movió */}
              <Route path="/homes" element={<Navigate to="/layouts" replace />} />
              {/* Cualquier ruta que no existe vuelve al Home */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Navbar />
        </div>
      </PedidoProvider>
    </BrowserRouter>
  );
}

export default App;
