import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import theme from './theme';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import Inicio from './pages/Inicio';
import SobreNosotros from './pages/SobreNosotros';
import Clientes from './pages/Clientes';
import Contacto from './pages/Contacto';
import './App.css';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <NavBar />
        <Box sx={{ minHeight: '100vh' }}>
          <Routes>
            <Route path="/"          element={<Inicio />} />
            <Route path="/nosotros"  element={<SobreNosotros />} />
            <Route path="/clientes"  element={<Clientes />} />
            <Route path="/contacto"  element={<Contacto />} />
          </Routes>
        </Box>
        <Footer />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
