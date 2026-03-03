import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Navbar } from './components/Navbar/Navbar';

import { DashboardPage }           from './pages/Dashboard/DashboardPage';
import { PessoasPage }             from './pages/Pessoas/PessoasPage';
import { CategoriasPage }          from './pages/Categorias/CategoriasPage';
import { TransacoesPage }          from './pages/Transacoes/TransacoesPage';
import { RelatorioPessoasPage }    from './pages/Relatorios/RelatorioPessoasPage';
import { RelatorioCategoriasPage } from './pages/Relatorios/RelatorioCategoriasPage';

function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            fontFamily: 'Inter, sans-serif',
            fontSize: 14,
            borderRadius: 10,
          },
        }}
      />

      <Navbar />

      <div className="app-body">
        <Routes>
          <Route index element={<DashboardPage />} />
          <Route path="pessoas"                 element={<PessoasPage />} />
          <Route path="categorias"              element={<CategoriasPage />} />
          <Route path="transacoes"              element={<TransacoesPage />} />
          <Route path="relatorios/pessoas"      element={<RelatorioPessoasPage />} />
          <Route path="relatorios/categorias"   element={<RelatorioCategoriasPage />} />
          <Route path="*"                       element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
