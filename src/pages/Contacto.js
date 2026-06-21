import React, { useState } from 'react';
import {
  Box, Container, Grid, Typography, Card, TextField,
  Button, Chip, Snackbar, Alert,
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import ChatIcon from '@mui/icons-material/Chat';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ScheduleIcon from '@mui/icons-material/Schedule';
import SendIcon from '@mui/icons-material/Send';
import SyncIcon from '@mui/icons-material/Sync';

const infoCards = [
  { icon: <LocationOnIcon />, title: 'Oficina',   value: 'Calle 10 # 43A-12, El Poblado\nMedellín, Colombia', color: '#38BDF8' },
  { icon: <EmailIcon />,      title: 'Correo',    value: 'hola@nexodigital.co',                               color: '#7C3AED' },
  { icon: <PhoneIcon />,      title: 'Teléfono',  value: '+57 (4) 601-2345',                                  color: '#34D399' },
  { icon: <ScheduleIcon />,   title: 'Horario',   value: 'Lun – Vie: 8 am – 6 pm\nSáb: 9 am – 1 pm',         color: '#FBBF24' },
];

const inputSx = {
  '& .MuiOutlinedInput-root': {
    background: 'rgba(15,23,42,0.6)',
    '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
    '&:hover fieldset': { borderColor: 'rgba(56,189,248,0.4)' },
    '&.Mui-focused fieldset': { borderColor: '#38BDF8' },
  },
  '& .MuiInputLabel-root.Mui-focused': { color: '#38BDF8' },
};

export default function Contacto() {
  const [form, setForm] = useState({ nombre: '', email: '', telefono: '', whatsapp: '', mensaje: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.nombre.trim())  e.nombre  = 'El nombre es requerido';
    if (!form.email.trim())   e.email   = 'El correo es requerido';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Correo inválido';
    if (!form.telefono.trim() && !form.whatsapp.trim())
      e.telefono = 'Ingresa al menos teléfono o WhatsApp';
    if (!form.mensaje.trim()) e.mensaje = 'El mensaje es requerido';
    return e;
  };

  const handle = (key) => (ev) => {
    setForm((f) => ({ ...f, [key]: ev.target.value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const submit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      setForm({ nombre: '', email: '', telefono: '', whatsapp: '', mensaje: '' });
    }, 1400);
  };

  return (
    <Box sx={{ pt: 12 }}>
      {/* Header */}
      <Box sx={{ py: { xs: 8, md: 10 }, textAlign: 'center', background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(56,189,248,0.1), transparent 70%)' }}>
        <Container maxWidth="md">
          <Chip label="Contáctenos" size="small" sx={{ mb: 3, background: 'rgba(56,189,248,0.1)', color: '#38BDF8', border: '1px solid rgba(56,189,248,0.25)', fontWeight: 600 }} />
          <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' }, mb: 3 }}>
            Hablemos de tu proyecto
          </Typography>
          <Typography sx={{ color: '#94A3B8', fontSize: '1.1rem' }}>
            Cuéntanos tu idea y un experto te responderá en menos de 24 horas.
          </Typography>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 6, md: 10 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={6}>
            {/* ── Formulario ── */}
            <Grid item xs={12} md={7}>
              <Card sx={{ p: { xs: 3, md: 4 }, border: '1px solid rgba(56,189,248,0.12)' }}>
                <Typography variant="h5" sx={{ mb: 4 }}>Envíanos un mensaje</Typography>
                <Grid container spacing={3}>
                  {/* Nombre */}
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth label="Nombre completo *"
                      value={form.nombre} onChange={handle('nombre')}
                      error={!!errors.nombre} helperText={errors.nombre}
                      sx={inputSx}
                      InputProps={{ startAdornment: <PersonIcon sx={{ color: '#38BDF8', mr: 1, fontSize: 20 }} /> }}
                    />
                  </Grid>
                  {/* Email */}
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth label="Correo electrónico *" type="email"
                      value={form.email} onChange={handle('email')}
                      error={!!errors.email} helperText={errors.email}
                      sx={inputSx}
                      InputProps={{ startAdornment: <EmailIcon sx={{ color: '#38BDF8', mr: 1, fontSize: 20 }} /> }}
                    />
                  </Grid>
                  {/* Teléfono */}
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth label="Teléfono" type="tel"
                      value={form.telefono} onChange={handle('telefono')}
                      error={!!errors.telefono}
                      helperText={errors.telefono || 'Incluye el código de país'}
                      sx={inputSx}
                      InputProps={{ startAdornment: <PhoneIcon sx={{ color: '#34D399', mr: 1, fontSize: 20 }} /> }}
                    />
                  </Grid>
                  {/* WhatsApp */}
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth label="WhatsApp" type="tel"
                      value={form.whatsapp} onChange={handle('whatsapp')}
                      helperText="Ej: +57 300 123 4567"
                      sx={inputSx}
                      InputProps={{ startAdornment: <ChatIcon sx={{ color: '#34D399', mr: 1, fontSize: 20 }} /> }}
                    />
                  </Grid>
                  {/* Mensaje */}
                  <Grid item xs={12}>
                    <TextField
                      fullWidth label="¿En qué podemos ayudarte? *" multiline rows={5}
                      value={form.mensaje} onChange={handle('mensaje')}
                      error={!!errors.mensaje} helperText={errors.mensaje}
                      sx={inputSx}
                    />
                  </Grid>
                  {/* Submit */}
                  <Grid item xs={12}>
                    <Button
                      fullWidth variant="contained" color="primary" size="large"
                      onClick={submit} disabled={loading}
                      sx={{ py: 1.8, boxShadow: '0 0 24px rgba(56,189,248,0.25)', fontSize: '1rem' }}
                      endIcon={loading
                        ? <SyncIcon sx={{ animation: 'spin 1s linear infinite' }} />
                        : <SendIcon />}
                    >
                      {loading ? 'Enviando...' : 'Enviar mensaje'}
                    </Button>
                  </Grid>
                </Grid>
              </Card>
            </Grid>

            {/* ── Info de contacto ── */}
            <Grid item xs={12} md={5}>
              <Typography variant="h5" sx={{ mb: 4 }}>Información de contacto</Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                {infoCards.map((c, i) => (
                  <Box key={i} sx={{
                    display: 'flex', alignItems: 'flex-start', gap: 2, p: 2.5,
                    borderRadius: 3, border: '1px solid rgba(255,255,255,0.06)',
                    background: 'rgba(30,41,59,0.6)',
                    transition: 'all 0.2s',
                    '&:hover': { borderColor: `${c.color}30`, background: `${c.color}06` },
                  }}>
                    <Box sx={{ width: 46, height: 46, borderRadius: '12px', flexShrink: 0, background: `${c.color}18`, border: `1px solid ${c.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: c.color, '& svg': { fontSize: 22 } }}>
                      {c.icon}
                    </Box>
                    <Box>
                      <Typography variant="body2" sx={{ color: '#64748B', mb: 0.5, fontWeight: 600, textTransform: 'uppercase', fontSize: '0.72rem', letterSpacing: '0.8px' }}>
                        {c.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#CBD5E1', lineHeight: 1.7, whiteSpace: 'pre-line' }}>
                        {c.value}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Snackbar de éxito */}
      <Snackbar open={sent} autoHideDuration={5000} onClose={() => setSent(false)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity="success" onClose={() => setSent(false)} sx={{ background: '#1E293B', color: '#F8FAFC', border: '1px solid rgba(52,211,153,0.3)' }}>
          ¡Mensaje enviado! Te contactaremos pronto. 🚀
        </Alert>
      </Snackbar>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </Box>
  );
}
