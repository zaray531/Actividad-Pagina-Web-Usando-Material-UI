import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar, Toolbar, Typography, Button, Box,
  IconButton, Drawer, List, ListItem, ListItemText,
  Divider, useMediaQuery, useScrollTrigger,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import BoltIcon from '@mui/icons-material/Bolt';
import MenuIcon from '@mui/icons-material/Menu';

const links = [
  { path: '/',          label: 'Inicio' },
  { path: '/nosotros',  label: 'Sobre Nosotros' },
  { path: '/clientes',  label: 'Clientes' },
  { path: '/contacto',  label: 'Contáctenos' },
];

export default function NavBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [drawer, setDrawer] = useState(false);

  const trigger = useScrollTrigger({ disableHysteresis: true, threshold: 20 });

  const navStyle = {
    background: trigger ? 'rgba(15,23,42,0.96)' : 'transparent',
    backdropFilter: trigger ? 'blur(16px)' : 'none',
    boxShadow: trigger ? '0 1px 0 rgba(56,189,248,0.12)' : 'none',
    transition: 'all 0.3s ease',
  };

  const go = (path) => { navigate(path); setDrawer(false); window.scrollTo({ top: 0 }); };

  return (
    <>
      <AppBar position="fixed" elevation={0} sx={navStyle}>
        <Toolbar sx={{ py: 1 }}>
          {/* Logo */}
          <Box
            sx={{ display: 'flex', alignItems: 'center', gap: 1, flexGrow: 1, cursor: 'pointer' }}
            onClick={() => go('/')}
          >
            <Box sx={{
              width: 36, height: 36, borderRadius: '10px',
              background: 'linear-gradient(135deg, #38BDF8, #7C3AED)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <BoltIcon sx={{ color: '#fff', fontSize: 20 }} />
            </Box>
            <Typography variant="h6" sx={{ color: '#F8FAFC', letterSpacing: '-0.5px' }}>
              Nexo<span style={{ color: '#38BDF8' }}>Digital</span>
            </Typography>
          </Box>

          {/* Desktop links */}
          {!isMobile ? (
            <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
              {links.map((l) => {
                const active = location.pathname === l.path;
                return (
                  <Button key={l.path} onClick={() => go(l.path)} sx={{
                    color: active ? '#38BDF8' : '#94A3B8',
                    fontWeight: active ? 700 : 500,
                    position: 'relative',
                    '&:hover': { color: '#38BDF8', background: 'rgba(56,189,248,0.06)' },
                    '&::after': active ? {
                      content: '""', position: 'absolute', bottom: 4, left: '50%',
                      transform: 'translateX(-50%)', width: 20, height: 2,
                      background: '#38BDF8', borderRadius: 1,
                    } : {},
                  }}>
                    {l.label}
                  </Button>
                );
              })}
              <Button variant="contained" color="primary" sx={{ ml: 1 }} onClick={() => go('/contacto')}>
                Hablar con nosotros
              </Button>
            </Box>
          ) : (
            <IconButton onClick={() => setDrawer(true)} sx={{ color: '#F8FAFC' }}>
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer anchor="right" open={drawer} onClose={() => setDrawer(false)}
        PaperProps={{ sx: { background: '#1E293B', width: 260, p: 2 } }}>
        <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box sx={{ width: 32, height: 32, borderRadius: '8px', background: 'linear-gradient(135deg,#38BDF8,#7C3AED)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <BoltIcon sx={{ color: '#fff', fontSize: 18 }} />
          </Box>
          <Typography variant="h6">NexoDigital</Typography>
        </Box>
        <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)', mb: 2 }} />
        <List>
          {links.map((l) => (
            <ListItem button key={l.path} onClick={() => go(l.path)} sx={{
              borderRadius: 2, mb: 0.5,
              background: location.pathname === l.path ? 'rgba(56,189,248,0.1)' : 'transparent',
              color: location.pathname === l.path ? '#38BDF8' : '#94A3B8',
            }}>
              <ListItemText primary={l.label} />
            </ListItem>
          ))}
        </List>
        <Box sx={{ mt: 'auto', pt: 3 }}>
          <Button fullWidth variant="contained" color="primary" onClick={() => go('/contacto')}>
            Contáctenos
          </Button>
        </Box>
      </Drawer>
    </>
  );
}
