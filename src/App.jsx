import { Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage.jsx';
import PortfolioHome from './components/PortfolioHome.jsx';
import PeluqueriaPage from './components/PeluqueriaPage.jsx';

import { landingConfigGimnasio } from './config/clienteGimnasio.js';
import { landingConfigEstetica } from './config/clienteEstetica.js';
import { landingConfigMolinero } from './config/clienteMolinero.js';

function App() {
  return (
    <Routes>
      {/* Portfolio personal */}
      <Route path="/" element={<PortfolioHome />} />

      {/* Demos de landings por rubro */}
      <Route path="/peluqueria" element={<PeluqueriaPage />} />
      <Route
        path="/gimnasio"
        element={<LandingPage config={landingConfigGimnasio} />}
      />
      <Route
        path="/estetica"
        element={<LandingPage config={landingConfigEstetica} />}
      />
      <Route
        path="/molinero"
        element={<LandingPage config={landingConfigMolinero} />}
      />
    </Routes>
  );
}

export default App;
