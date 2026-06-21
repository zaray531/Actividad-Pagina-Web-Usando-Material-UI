import React from 'react';
import {
  Box, Container, Grid, Typography, Card, CardContent,
  Avatar, Chip, Button, Divider,
} from '@mui/material';
import VerifiedIcon from '@mui/icons-material/Verified';
import HandshakeIcon from '@mui/icons-material/Handshake';
import SpeedIcon from '@mui/icons-material/Speed';
import LightbulbIcon from '@mui/icons-material/Lightbulb';
import StoreIcon from '@mui/icons-material/Store';
import BarChartIcon from '@mui/icons-material/BarChart';
import HubIcon from '@mui/icons-material/Hub';
import PersonIcon from '@mui/icons-material/Person';
import EngineeringIcon from '@mui/icons-material/Engineering';
import PaletteIcon from '@mui/icons-material/Palette';
import CodeIcon from '@mui/icons-material/Code';

const values = [
  { icon: <VerifiedIcon />, title: 'Calidad garantizada', desc: 'Cada entrega pasa por revisiones rigurosas antes de llegar al cliente.' },
  { icon: <HandshakeIcon />, title: 'Alianzas reales', desc: 'No somos proveedores, somos socios estratégicos de largo plazo.' },
  { icon: <SpeedIcon />, title: 'Agilidad ante todo', desc: 'Metodologías ágiles para iterar rápido y entregar valor continuo.' },
  { icon: <LightbulbIcon />, title: 'Innovación constante', desc: 'Adoptamos las tecnologías emergentes que mueven la industria.' },
];

const products = [
  { icon: <StoreIcon />, title: 'NexoCommerce', desc: 'Plataforma de e-commerce personalizable con pagos integrados para LATAM.' },
  { icon: <BarChartIcon />, title: 'NexoAnalytics', desc: 'Dashboard en tiempo real con IA para visualizar KPIs de tu negocio.' },
  { icon: <HubIcon />, title: 'NexoConnect', desc: 'Middleware de integraciones que conecta tus sistemas ERP, CRM y más.' },
];

const team = [
  { name: 'Andrea Montoya', role: 'CEO & Co-Fundadora', icon: <PersonIcon />, color: '#38BDF8' },
  { name: 'Luis Herrera',   role: 'CTO & Arquitecto',   icon: <EngineeringIcon />, color: '#7C3AED' },
  { name: 'Valentina Cruz', role: 'Diseño UX/UI',        icon: <PaletteIcon />, color: '#F472B6' },
  { name: 'Sebastián Ríos', role: 'Lead Developer',      icon: <CodeIcon />, color: '#34D399' },
];

export default function SobreNosotros() {
  return (
    <Box sx={{ pt: 12 }}>
      {/* Header */}
      <Box sx={{ py: { xs: 8, md: 10 }, textAlign: 'center', background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(124,58,237,0.12), transparent 70%)' }}>
        <Container maxWidth="md">
          <Chip label="Sobre Nosotros" size="small" sx={{ mb: 3, background: 'rgba(124,58,237,0.12)', color: '#A78BFA', border: '1px solid rgba(124,58,237,0.25)', fontWeight: 600 }} />
          <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' }, mb: 3 }}>
            Somos <span style={{ color: '#38BDF8' }}>NexoDigital</span>
          </Typography>
          <Typography sx={{ color: '#94A3B8', fontSize: '1.1rem', lineHeight: 1.8 }}>
            Fundada en 2017 en Medellín, nacimos con una misión clara: democratizar el acceso a tecnología de punta para empresas latinoamericanas. Hoy operamos en 8 países, con un equipo de 30+ especialistas apasionados por resolver problemas reales con soluciones digitales elegantes.
          </Typography>
        </Container>
      </Box>

      {/* Valores */}
      <Box sx={{ py: { xs: 8, md: 10 } }}>
        <Container maxWidth="lg">
          <Typography variant="h4" sx={{ textAlign: 'center', mb: 6 }}>Nuestros valores</Typography>
          <Grid container spacing={3}>
            {values.map((v, i) => (
              <Grid item xs={12} sm={6} md={3} key={i}>
                <Card sx={{
                  p: 1, height: '100%', textAlign: 'center', transition: 'all 0.3s ease',
                  '&:hover': { boxShadow: '0 0 32px rgba(56,189,248,0.18)', transform: 'translateY(-4px)' },
                }}>
                  <CardContent>
                    <Box sx={{ mb: 2, color: '#38BDF8', '& svg': { fontSize: 40 } }}>{v.icon}</Box>
                    <Typography variant="h6" sx={{ mb: 1, fontSize: '1rem' }}>{v.title}</Typography>
                    <Typography variant="body2" sx={{ color: '#64748B', lineHeight: 1.7 }}>{v.desc}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Productos */}
      <Box sx={{ py: { xs: 8, md: 10 }, background: 'rgba(30,41,59,0.4)' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 7 }}>
            <Chip label="Productos" size="small" sx={{ mb: 2, background: 'rgba(56,189,248,0.1)', color: '#38BDF8', border: '1px solid rgba(56,189,248,0.2)', fontWeight: 600 }} />
            <Typography variant="h4">Nuestros productos propios</Typography>
          </Box>
          <Grid container spacing={4}>
            {products.map((p, i) => (
              <Grid item xs={12} md={4} key={i}>
                <Card sx={{
                  p: 2, height: '100%', transition: 'all 0.3s ease',
                  '&:hover': { boxShadow: '0 0 32px rgba(56,189,248,0.18)', transform: 'translateY(-4px)' },
                }}>
                  <CardContent>
                    <Box sx={{ width: 60, height: 60, borderRadius: '18px', mb: 3, background: 'linear-gradient(135deg, rgba(56,189,248,0.2), rgba(124,58,237,0.2))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#38BDF8', '& svg': { fontSize: 30 } }}>
                      {p.icon}
                    </Box>
                    <Typography variant="h5" sx={{ mb: 2, fontSize: '1.2rem' }}>{p.title}</Typography>
                    <Typography variant="body2" sx={{ color: '#64748B', lineHeight: 1.8 }}>{p.desc}</Typography>
                    <Button size="small" color="primary" sx={{ mt: 3 }} endIcon={<Box component="span" sx={{ fontSize: 16 }}>→</Box>}>
                      Ver más
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Equipo */}
      <Box sx={{ py: { xs: 8, md: 10 } }}>
        <Container maxWidth="lg">
          <Typography variant="h4" sx={{ textAlign: 'center', mb: 7 }}>Nuestro equipo directivo</Typography>
          <Grid container spacing={4} justifyContent="center">
            {team.map((m, i) => (
              <Grid item xs={12} sm={6} md={3} key={i}>
                <Card sx={{
                  textAlign: 'center', p: 2, transition: 'all 0.3s ease',
                  '&:hover': { boxShadow: '0 0 32px rgba(56,189,248,0.18)', transform: 'translateY(-4px)' },
                }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
                      <Avatar sx={{ width: 80, height: 80, background: `linear-gradient(135deg, ${m.color}30, ${m.color}60)`, border: `2px solid ${m.color}40`, '& svg': { fontSize: 40 }, color: m.color }}>
                        {m.icon}
                      </Avatar>
                    </Box>
                    <Typography variant="h6" sx={{ fontSize: '1rem', mb: 0.5 }}>{m.name}</Typography>
                    <Typography variant="body2" sx={{ color: '#64748B' }}>{m.role}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
