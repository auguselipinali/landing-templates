//    ESTUDIO CONTABLE
/*import LandingPage from './components/LandingPage.jsx';
import { landingConfigClienteContable } from './config/clienteContable.js';

function App() {
  return <LandingPage config={landingConfigClienteContable} />;
}

export default App;*/

//    PELUQUERÍA

/*import LandingPage from './components/LandingPage.jsx';
import { landingConfigPeluqueria } from './config/clientePeluqueria.js';

function App() {
  return <LandingPage config={landingConfigPeluqueria} />;
}

export default App; */

//    GIMNASIO

/* import LandingPage from './components/LandingPage.jsx';
import { landingConfigGimnasio } from './config/clienteGimnasio.js';

function App() {
  return <LandingPage config={landingConfigGimnasio} />;
}

export default App; */

//    ESTÉTICA

/* import LandingPage from './components/LandingPage.jsx';
import { landingConfigEstetica } from './config/clienteEstetica.js';

function App() {
  return <LandingPage config={landingConfigEstetica} />;
}

export default App; */


import { Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage.jsx';
import PortfolioHome from './components/PortfolioHome.jsx';

import { landingConfigPeluqueria } from './config/clientePeluqueria.js';
import { landingConfigGimnasio } from './config/clienteGimnasio.js';
import { landingConfigEstetica } from './config/clienteEstetica.js';
import { landingConfigMolinero } from './config/clienteMolinero.js';

function App() {
  return (
    <Routes>
      {/* Portfolio personal */}
      <Route path="/" element={<PortfolioHome />} />

      {/* Demos de landings por rubro */}
      <Route path="/peluqueria" element={<LandingPage config={landingConfigPeluqueria} />} />
      <Route path="/gimnasio" element={<LandingPage config={landingConfigGimnasio} />} />
      <Route path="/estetica" element={<LandingPage config={landingConfigEstetica} />} />
      <Route path="/molinero" element={<LandingPage config={landingConfigMolinero} />} />
    </Routes>
  );
}

export default App;





