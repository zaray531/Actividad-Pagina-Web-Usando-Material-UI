import React from 'react';
import {
  Box, Container, Grid, Typography, Card, CardContent,
  Avatar, Chip, Divider,
} from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TimerIcon from '@mui/icons-material/Timer';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import LoopIcon from '@mui/icons-material/Loop';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import SchoolIcon from '@mui/icons-material/School';
import HomeIcon from '@mui/icons-material/Home';

const testimonios = [
  { name: 'Carolina Vargas',  empresa: 'Directora, RetailMax Colombia',   icon: <ShoppingCartIcon />,   color: '#38BDF8', texto: 'NexoDigital transformó nuestra tienda en línea por completo. Las ventas digitales crecieron un 340% en seis meses. El equipo es increíblemente profesional y siempre va más allá de lo prometido.' },
  { name: 'Rodrigo Palacios', empresa: 'CEO, FinTech Andes',              icon: <AccountBalanceIcon />, color: '#7C3AED', texto: 'Implementaron nuestra plataforma de pagos en tiempo récord con todos los estándares de seguridad. La arquitectura diseñada ha soportado picos de más de 50.000 transacciones por hora sin un solo fallo.' },
  { name: 'Mariana Ospina',   empresa: 'Head of Digital, GrupoSalud',     icon: <LocalHospitalIcon />,  color: '#F472B6', texto: 'El sistema de telemedicina que desarrollaron cambió la operación de nuestras 40 clínicas. La UX es intuitiva y los médicos la adoptaron de inmediato. Atención al cliente impecable.' },
  { name: 'Diego Arbeláez',   empresa: 'CTO, LogísticaExpress',           icon: <LocalShippingIcon />,  color: '#34D399', texto: 'La integración de nuestro ERP con la app de conductores fue un reto complejo. NexoDigital lo resolvió con una solución elegante. Redujimos errores operativos en un 78%.' },
  { name: 'Tatiana Mejía',    empresa: 'Fundadora, EduCrea',              icon: <SchoolIcon />,         color: '#FBBF24', texto: 'Nuestra plataforma educativa tiene ahora 15.000 estudiantes activos gracias al trabajo de NexoDigital. El LMS que construyeron es rápido, bonito y escalable. Muy recomendados.' },
  { name: 'Andrés Castaño',   empresa: 'VP Tecnología, Inmobiliaria Plus', icon: <HomeIcon />,           color: '#FB923C', texto: 'El portal de propiedades con realidad virtual que desarrollaron nos diferenció totalmente del mercado. En 3 meses ya habíamos recuperado toda la inversión.' },
];

const logos = ['RetailMax', 'FinTech Andes', 'GrupoSalud', 'LogísticaExpress', 'EduCrea', 'Inmobiliaria Plus', 'TechnoBank', 'AgriData', 'MediCare+'];

const metricas = [
  { icon: <TrendingUpIcon />, n: '+340%', label: 'Incremento promedio en ventas digitales', color: '#34D399' },
  { icon: <TimerIcon />,     n: '4 sem',  label: 'Tiempo promedio de entrega de MVP',       color: '#38BDF8' },
  { icon: <ThumbUpIcon />,   n: '4.9/5',  label: 'Puntuación promedio de satisfacción',     color: '#FBBF24' },
  { icon: <LoopIcon />,      n: '92%',    label: 'Clientes que renuevan su contrato',        color: '#F472B6' },
];

export default function Clientes() {
  return (
    <Box sx={{ pt: 12 }}>
      {/* Header */}
      <Box sx={{ py: { xs: 8, md: 10 }, textAlign: 'center', background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(56,189,248,0.1), transparent 70%)' }}>
        <Container maxWidth="md">
          <Chip label="Clientes" size="small" sx={{ mb: 3, background: 'rgba(56,189,248,0.1)', color: '#38BDF8', border: '1px solid rgba(56,189,248,0.25)', fontWeight: 600 }} />
          <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' }, mb: 3 }}>
            Empresas que confían en nosotros
          </Typography>
          <Typography sx={{ color: '#94A3B8', fontSize: '1.1rem' }}>
            Más de 150 empresas en 8 países nos han elegido como su aliado tecnológico.
          </Typography>
        </Container>
      </Box>

      {/* Logos */}
      <Box sx={{ py: 6, borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(30,41,59,0.3)' }}>
        <Container maxWidth="lg">
          <Grid container spacing={3} justifyContent="center" alignItems="center">
            {logos.map((l, i) => (
              <Grid item xs={6} sm={4} md={3} key={i} sx={{ textAlign: 'center' }}>
                <Box sx={{ py: 1.5, px: 2, borderRadius: 2, border: '1px solid rgba(255,255,255,0.06)', background: 'rgba(30,41,59,0.6)', transition: 'all 0.2s', '&:hover': { borderColor: 'rgba(56,189,248,0.25)', background: 'rgba(56,189,248,0.04)' } }}>
                  <Typography variant="body2" sx={{ color: '#64748B', fontWeight: 600, letterSpacing: '0.5px' }}>{l}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Testimonios */}
      <Box sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <Typography variant="h4" sx={{ textAlign: 'center', mb: 8 }}>Lo que dicen nuestros clientes</Typography>
          <Grid container spacing={4}>
            {testimonios.map((t, i) => (
              <Grid item xs={12} md={6} key={i}>
                <Card sx={{
                  p: 1, height: '100%', position: 'relative', overflow: 'visible',
                  transition: 'all 0.3s ease',
                  '&:hover': { boxShadow: '0 0 32px rgba(56,189,248,0.18)', transform: 'translateY(-4px)' },
                }}>
                  {/* Quote icon */}
                  <Box sx={{ position: 'absolute', top: -16, left: 24, width: 36, height: 36, borderRadius: '50%', background: `linear-gradient(135deg, ${t.color}40, ${t.color}20)`, border: `2px solid ${t.color}50`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <FormatQuoteIcon sx={{ fontSize: 18, color: t.color }} />
                  </Box>
                  <CardContent sx={{ pt: 4 }}>
                    {/* Stars */}
                    <Box sx={{ display: 'flex', mb: 2 }}>
                      {[...Array(5)].map((_, j) => <StarIcon key={j} sx={{ color: '#FBBF24', fontSize: 18 }} />)}
                    </Box>
                    <Typography variant="body1" sx={{ color: '#CBD5E1', lineHeight: 1.8, mb: 3, fontStyle: 'italic' }}>
                      "{t.texto}"
                    </Typography>
                    <Divider sx={{ borderColor: 'rgba(255,255,255,0.06)', mb: 3 }} />
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar sx={{ background: `linear-gradient(135deg, ${t.color}30, ${t.color}60)`, border: `1px solid ${t.color}40`, color: t.color, '& svg': { fontSize: 22 } }}>
                        {t.icon}
                      </Avatar>
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{t.name}</Typography>
                        <Typography variant="body2" sx={{ color: '#64748B', fontSize: '0.8rem' }}>{t.empresa}</Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Métricas */}
      <Box sx={{ py: { xs: 8, md: 10 }, background: 'linear-gradient(135deg, rgba(56,189,248,0.06), rgba(124,58,237,0.08))', borderTop: '1px solid rgba(56,189,248,0.08)' }}>
        <Container maxWidth="lg">
          <Typography variant="h4" sx={{ textAlign: 'center', mb: 7 }}>Nuestro impacto en números</Typography>
          <Grid container spacing={4}>
            {metricas.map((m, i) => (
              <Grid item xs={12} sm={6} md={3} key={i} sx={{ textAlign: 'center' }}>
                <Box sx={{ width: 68, height: 68, borderRadius: '50%', mx: 'auto', mb: 2, background: `${m.color}15`, border: `1px solid ${m.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: m.color, '& svg': { fontSize: 32 } }}>
                  {m.icon}
                </Box>
                <Typography variant="h3" sx={{ color: m.color, fontWeight: 900, fontSize: '2.2rem', mb: 1 }}>{m.n}</Typography>
                <Typography variant="body2" sx={{ color: '#64748B', maxWidth: 180, mx: 'auto' }}>{m.label}</Typography>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
