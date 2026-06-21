import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Container, Grid, Typography, Button, Card,
  CardContent, Chip,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import DevicesIcon from '@mui/icons-material/Devices';
import PhoneAndroidIcon from '@mui/icons-material/PhoneAndroid';
import CloudIcon from '@mui/icons-material/Cloud';
import SecurityIcon from '@mui/icons-material/Security';
import InsightsIcon from '@mui/icons-material/Insights';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';

const stats = [
  { n: '150+', label: 'Proyectos entregados' },
  { n: '98%',  label: 'Clientes satisfechos' },
  { n: '7',    label: 'Años de experiencia' },
  { n: '30+',  label: 'Expertos en equipo' },
];

const services = [
  { icon: <DevicesIcon />,      title: 'Desarrollo Web',   desc: 'Sitios y aplicaciones modernas que convierten visitantes en clientes.' },
  { icon: <PhoneAndroidIcon />, title: 'Apps Móviles',     desc: 'Experiencias nativas e híbridas para iOS y Android.' },
  { icon: <CloudIcon />,        title: 'Cloud & DevOps',   desc: 'Infraestructura escalable, CI/CD y monitoreo 24/7.' },
  { icon: <SecurityIcon />,     title: 'Ciberseguridad',   desc: 'Auditorías, pentesting y estrategias de protección de datos.' },
  { icon: <InsightsIcon />,     title: 'Data & Analytics', desc: 'Dashboards y modelos predictivos para decisiones inteligentes.' },
  { icon: <SupportAgentIcon />, title: 'Soporte Técnico',  desc: 'Atención dedicada para mantener tus sistemas operando sin freno.' },
];

export default function Inicio() {
  const navigate = useNavigate();

  return (
    <Box>
      {/* ── Hero ── */}
      <Box sx={{
        minHeight: '100vh', display: 'flex', alignItems: 'center', pt: 10,
        background: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(56,189,248,0.13) 0%, transparent 70%)',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Blobs decorativos */}
        <Box sx={{ position: 'absolute', top: '15%', right: '-5%', width: 420, height: 420, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.12), transparent 70%)', pointerEvents: 'none' }} />
        <Box sx={{ position: 'absolute', bottom: '10%', left: '-8%', width: 350, height: 350, borderRadius: '50%', background: 'radial-gradient(circle, rgba(56,189,248,0.1), transparent 70%)', pointerEvents: 'none' }} />

        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            {/* Texto */}
            <Grid item xs={12} md={6}>
              <Chip label="✦ Innovación tecnológica" size="small" sx={{ mb: 3, background: 'rgba(56,189,248,0.1)', color: '#38BDF8', border: '1px solid rgba(56,189,248,0.25)', fontWeight: 600 }} />
              <Typography variant="h1" sx={{ fontSize: { xs: '2.6rem', md: '4rem' }, lineHeight: 1.08, mb: 3 }}>
                Llevamos tu<br />
                <span className="hero-gradient">negocio al siguiente</span><br />
                nivel digital
              </Typography>
              <Typography variant="body1" sx={{ color: '#94A3B8', fontSize: '1.1rem', lineHeight: 1.8, mb: 5, maxWidth: 480 }}>
                Desarrollamos soluciones tecnológicas a medida que impulsan el crecimiento de empresas en Latinoamérica y el mundo.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button variant="contained" color="primary" size="large"
                  endIcon={<ArrowForwardIcon />}
                  sx={{ boxShadow: '0 0 24px rgba(56,189,248,0.35)' }}
                  onClick={() => navigate('/nosotros')}>
                  Conoce nuestros servicios
                </Button>
                <Button variant="outlined" color="primary" size="large" onClick={() => navigate('/contacto')}>
                  Habla con un experto
                </Button>
              </Box>
            </Grid>

            {/* Ícono flotante */}
            <Grid item xs={12} md={6} sx={{ display: 'flex', justifyContent: 'center' }}>
              <Box className="floating" sx={{ position: 'relative', width: { xs: 260, md: 360 }, height: { xs: 260, md: 360 } }}>
                {[1, 2, 3].map((i) => (
                  <Box key={i} sx={{
                    position: 'absolute', inset: -(i * 28), borderRadius: '50%',
                    border: '1px solid rgba(56,189,248,0.15)',
                    animation: `pulse-ring ${2 + i * 0.6}s ease-out infinite`,
                    animationDelay: `${i * 0.4}s`,
                  }} />
                ))}
                <Box sx={{
                  width: '100%', height: '100%', borderRadius: '50%',
                  background: 'linear-gradient(135deg, rgba(56,189,248,0.18), rgba(124,58,237,0.22))',
                  border: '1px solid rgba(56,189,248,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  backdropFilter: 'blur(12px)',
                }}>
                  <RocketLaunchIcon sx={{ fontSize: 110, color: '#38BDF8', opacity: 0.85 }} />
                </Box>
              </Box>
            </Grid>
          </Grid>

          {/* Stats */}
          <Grid container spacing={3} sx={{ mt: { xs: 6, md: 8 } }}>
            {stats.map((s, i) => (
              <Grid item xs={6} md={3} key={i} sx={{ textAlign: 'center' }}>
                <Typography variant="h3" sx={{ color: '#38BDF8', fontWeight: 900, fontSize: '2.4rem' }}>{s.n}</Typography>
                <Typography variant="body2" sx={{ color: '#64748B', mt: 0.5 }}>{s.label}</Typography>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── Servicios ── */}
      <Box sx={{ py: { xs: 8, md: 12 }, background: 'rgba(30,41,59,0.4)' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Chip label="Servicios" size="small" sx={{ mb: 2, background: 'rgba(124,58,237,0.12)', color: '#A78BFA', border: '1px solid rgba(124,58,237,0.25)', fontWeight: 600 }} />
            <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.8rem' }, mb: 2 }}>¿En qué podemos ayudarte?</Typography>
            <Typography sx={{ color: '#64748B', maxWidth: 500, mx: 'auto' }}>
              Ofrecemos un ecosistema completo de servicios digitales para que tu empresa crezca sin límites.
            </Typography>
          </Box>
          <Grid container spacing={3}>
            {services.map((s, i) => (
              <Grid item xs={12} sm={6} md={4} key={i}>
                <Card sx={{
                  p: 1, height: '100%', transition: 'all 0.3s ease',
                  '&:hover': { boxShadow: '0 0 32px rgba(56,189,248,0.18), 0 8px 32px rgba(0,0,0,0.4)', transform: 'translateY(-4px)' },
                }}>
                  <CardContent>
                    <Box sx={{ width: 52, height: 52, borderRadius: '14px', mb: 2, background: 'linear-gradient(135deg, rgba(56,189,248,0.15), rgba(124,58,237,0.15))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Box sx={{ color: '#38BDF8' }}>{s.icon}</Box>
                    </Box>
                    <Typography variant="h6" sx={{ mb: 1 }}>{s.title}</Typography>
                    <Typography variant="body2" sx={{ color: '#64748B', lineHeight: 1.7 }}>{s.desc}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── CTA ── */}
      <Box sx={{ py: { xs: 8, md: 10 }, background: 'linear-gradient(135deg, rgba(56,189,248,0.08), rgba(124,58,237,0.12))', borderTop: '1px solid rgba(56,189,248,0.1)', borderBottom: '1px solid rgba(56,189,248,0.1)' }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Typography variant="h3" sx={{ mb: 2, fontSize: { xs: '1.8rem', md: '2.4rem' } }}>Listo para transformar tu empresa</Typography>
          <Typography sx={{ color: '#64748B', mb: 4, fontSize: '1.05rem' }}>
            Agenda una consulta gratuita y descubre cómo NexoDigital puede acelerar tu crecimiento.
          </Typography>
          <Button variant="contained" color="primary" size="large"
            sx={{ boxShadow: '0 0 28px rgba(56,189,248,0.3)', px: 5 }}
            onClick={() => navigate('/contacto')}>
            Agendar consulta gratuita
          </Button>
        </Container>
      </Box>
    </Box>
  );
}
