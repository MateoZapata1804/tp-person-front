import { Box, TextField, Checkbox, FormControlLabel, Grid, Button } from '@mui/material';
import type { SubmitHandler, UseFormReturn } from 'react-hook-form';
import type { PersonDto } from '../models/person.model';
import { primaryColor, secondaryColor } from '../shared/theme';

type Props = {
  form: UseFormReturn<PersonDto>;
  onSubmitClick: SubmitHandler<PersonDto>;
  onReturnClick: () => void;
};

function PersonDataForm({ form, onSubmitClick, onReturnClick }: Props) {
  const { register, handleSubmit } = form;
  return (
    <Box marginTop={4}>
      <Box component="form">
        <Grid container spacing={1} margin={1}>
          <Grid size={4}>
            <TextField
              {...register('idType')}
              size="small"
              label="Tipo de documento"
              fullWidth
              disabled
            />
          </Grid>
          <Grid size={4}>
            <TextField
              {...register('idNumber')}
              size="small"
              label="Número de documento"
              fullWidth
              disabled
            />
          </Grid>
          <Grid size={4}>
            <TextField
              {...register('companyName')}
              size="small"
              label="Nombre de la empresa (si aplica)"
              fullWidth
            />
          </Grid>
        </Grid>
        <Grid container spacing={1} margin={1}>
          <Grid size={6}>
            <TextField
              {...register('firstName')}
              size="small"
              label="Primer nombre (si aplica)"
              fullWidth
            />
          </Grid>
          <Grid size={6}>
            <TextField {...register('secondName')} size="small" label="Segundo nombre" fullWidth />
          </Grid>
        </Grid>
        <Grid container spacing={1} margin={1}>
          <Grid size={6}>
            <TextField
              {...register('firstLastName')}
              size="small"
              label="Primer apellido"
              fullWidth
            />
          </Grid>
          <Grid size={6}>
            <TextField
              {...register('secondLastName')}
              size="small"
              label="Segundo apellido"
              fullWidth
            />
          </Grid>
        </Grid>
        <Grid container spacing={1} margin={1}>
          <Grid size={12}>
            <TextField
              {...register('email', { required: true })}
              size="small"
              label="Email"
              type="email"
              fullWidth
            />
          </Grid>
          <Grid size={6}>
            <FormControlLabel
              control={<Checkbox {...register('authorizeCellPhoneMessages')} />}
              label="Autorizar mensajes al teléfono"
            />
          </Grid>
          <Grid size={6}>
            <FormControlLabel
              control={<Checkbox {...register('authorizeEmailMessages')} />}
              label="Autorizar mensajes al correo"
            />
          </Grid>
        </Grid>
        <Grid container spacing={1}>
          <Grid size={6}>
            <Button
              variant="contained"
              sx={{ backgroundColor: secondaryColor, textTransform: 'none' }}
              onClick={onReturnClick}
              fullWidth
            >
              Volver
            </Button>
          </Grid>
          <Grid size={6}>
            <Button
              variant="contained"
              sx={{ backgroundColor: primaryColor, textTransform: 'none' }}
              onClick={handleSubmit(onSubmitClick)}
              fullWidth
            >
              Guardar
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

export default PersonDataForm;
