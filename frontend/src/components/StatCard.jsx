import { Box, Card, CardContent, Typography } from '@mui/material'

const StatCard = ({ icon, label, value, color = 'primary.main' }) => (
  <Card sx={{ flex: 1, minWidth: 130 }}>
    <CardContent sx={{
      display: 'flex', alignItems: 'center', gap: 2,
      p: 2.5, '&:last-child': { pb: 2.5 },
    }}>
      <Box sx={{
        width: 48, height: 48, borderRadius: 3, flexShrink: 0,
        bgcolor: `${color}18`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color,
      }}>
        {icon}
      </Box>
      <Box>
        <Typography variant="h5" fontWeight={800} lineHeight={1}>{value}</Typography>
        <Typography variant="caption" color="text.secondary" fontWeight={500}>{label}</Typography>
      </Box>
    </CardContent>
  </Card>
)

export default StatCard
