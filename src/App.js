import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import DashboardMenu from './components/DashboardMenu'; // AQUI ESTA EL DASHBOARD
import Home from './components/Home';
import Register from './components/Register';
import Reports from './components/Reports';
import Buzon from './components/Buzon';
import Help from './components/Help';
import ChatSimulado from './components/ChatSimulado';
import NotFound from './components/NotFound';
import Login from './components/Login';
import Productos from './components/Productos';
import ProductoDetalle from './components/ProductoDetalle';
import ReportDetail from './components/ReportDetail';
import '@fortawesome/fontawesome-free/css/all.min.css';
import PerfilEditor from './components/PerfilEditor';
import Verificar2FA from './components/Verificar2FA';
import RecuperarContraseña from './components/RecuperarContraseña';
import RestablecerContraseña from './components/RestablecerContraseña';
import ReportesAdmin from './components/ReportesAdmin';
import ProductosAdmin from './components/ProductosAdmin/ProductosAdmin';
import VerificarCodigo from './components/VerificarCodigo/VerificarCodigo';
import { CarritoProvider } from './components/CarritoContext';
import Carrito from './components/Carrito';
import CatalogoDashboard from './components/CatalogoDashboard';
import CompraExitosa from './components/CompraExitosa';









function App() {
  const [menuVisible, setMenuVisible] = useState(false);
  console.log('menuVisible:', menuVisible);

  return (
    <CarritoProvider>
      <Router>
        <div className={`layout ${menuVisible ? 'shifted' : ''}`}>
          <Navbar setMenuVisible={setMenuVisible} />
          <DashboardMenu visible={menuVisible} onClose={() => setMenuVisible(false)} />

          <main className="contenido-principal">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/admin/reportes" element={<ReportesAdmin />} />
              <Route path="/admin/productos" element={<ProductosAdmin />} />
              <Route path="/admin/catalogo" element={<CatalogoDashboard />} />
              <Route path="/login" element={<Login />} />
              <Route path="/verificar-2fa" element={<Verificar2FA />} />
              <Route path="/verificar" element={<VerificarCodigo />} />
              <Route path="/recuperar" element={<RecuperarContraseña />} />
              <Route path="/restablecer/:token" element={<RestablecerContraseña />} />
              <Route path="/registro" element={<Register />} />
              <Route path="/reportes" element={<Reports />} />
              <Route path="/carrito" element={<Carrito />} />
              <Route path="/compra-exitosa" element={<CompraExitosa />} />
              <Route path="/buzon" element={<Buzon />} />
              <Route path="/ayuda" element={<Help />} />
              <Route path="/chat" element={<ChatSimulado />} />
              <Route path="/productos" element={<Productos />} />
              <Route path="/producto/:id" element={<ProductoDetalle />} />
              <Route path="/report/:tipo" element={<ReportDetail />} />
              <Route path="/perfil" element={<PerfilEditor />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
      </Router>
    </CarritoProvider>
  );
}

export default App;



