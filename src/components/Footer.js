import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Container, Grid, Typography, Divider, Chip } from '@mui/material';
import BoltIcon from '@mui/icons-material/Bolt';

const cols = [
  { title: 'Empresa',   links: ['Sobre Nosotros', 'Nuestro Equipo', 'Blog', 'Trabaja con Nosotros'] },
  { title: 'Servicios', links: ['Desarrollo Web', 'Apps Móviles', 'Cloud & DevOps', 'Data & Analytics'] },
  { title: 'Soporte',   links: ['Centro de Ayuda', 'Documentación', 'Estado del Sistema', 'Contacto'] },
];

export default function Footer() {
  const navigate = useNavigate();

  return (
    <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.06)', background: 'rgba(15,23,42,0.9)', py: 8, mt: 4 }}>
      <Container maxWidth="lg">
        <Grid container spacing={5}>
          {/* Brand */}
          <Grid item xs={12} md={4}>
            <Box
              sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3, cursor: 'pointer' }}
              onClick={() => navigate('/')}
            >
              <Box sx={{ width: 36, height: 36, borderRadius: '10px', background: 'linear-gradient(135deg,#38BDF8,#7C3AED)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <BoltIcon sx={{ color: '#fff', fontSize: 20 }} />
              </Box>
              <Typography variant="h6">
                Nexo<span style={{ color: '#38BDF8' }}>Digital</span>
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: '#64748B', lineHeight: 1.8, mb: 3 }}>
              Transformamos ideas en soluciones digitales que generan impacto real para empresas en Latinoamérica.
            </Typography>
            <Chip label="🌎 Medellín, Colombia" size="small"
              sx={{ color: '#94A3B8', border: '1px solid rgba(255,255,255,0.08)', background: 'transparent' }} />
          </Grid>

          {/* Link columns */}
          {cols.map((c) => (
            <Grid item xs={6} sm={4} md={2.6} key={c.title}>
              <Typography variant="body2" sx={{ color: '#F8FAFC', fontWeight: 700, mb: 2.5, textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '1px' }}>
                {c.title}
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.2 }}>
                {c.links.map((l) => (
                  <Typography key={l} variant="body2" sx={{ color: '#64748B', cursor: 'pointer', '&:hover': { color: '#38BDF8' }, transition: 'color 0.2s' }}>
                    {l}
                  </Typography>
                ))}
              </Box>
            </Grid>
          ))}
        </Grid>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.06)', my: 5 }} />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
          <Typography variant="body2" sx={{ color: '#334155' }}>© 2025 NexoDigital. Todos los derechos reservados.</Typography>
          <Typography variant="body2" sx={{ color: '#334155' }}>Política de privacidad · Términos y condiciones</Typography>
        </Box>
      </Container>
    </Box>
  );
}
