import { useLocation, useNavigate } from 'react-router';
import {
  Box,
  Button,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Typography,
} from '@mui/material';
import PersonDataForm from '../components/PersonDataForm';
import { useForm } from 'react-hook-form';
import type { PersonDto } from '../models/person.model';
import AppSpinner from '../shared/spinner/AppSpinner';
import { useEffect, useState } from 'react';
import { personService } from '../services/person.service';

function PersonCreateOrUpdatePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { idType, idNumber } = location.state;
  const form = useForm<PersonDto>();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [openPopup, setOpenPopup] = useState<boolean>(false);
  const [isUpdate, setIsUpdate] = useState<boolean>(false);
  const [succesfulCreation, setSuccesfulCreation] = useState<boolean>(false);
  const [outputMessage, setOutputMessage] = useState<string>('');
  form.setValue('idType', idType);
  form.setValue('idNumber', idNumber);

  const onSubmit = (data: PersonDto) => {
    setIsLoading(true);
    personService
      .createPerson(data)
      .then(() => {
        setOutputMessage(
          `¡La persona ha sido ${isUpdate ? 'actualizada' : 'creada'} exitosamente!`
        );
        setOpenPopup(true);
        setSuccesfulCreation(true);
      })
      .catch((error) => {
        setOutputMessage(
          `Error al ${isUpdate ? 'actualizar' : 'crear'} persona: ${error.message || 'Error, favor validar los datos ingresados'}`
        );
        setOpenPopup(true);
      })
      .finally(() => setIsLoading(false));
  };

  const handleConfirmAndReturn = () => {
    setOpenPopup(false);

    if (succesfulCreation) {
      navigate('/persons/search');
    }
  };

  useEffect(() => {
    personService.getPersonByDocumentId({ idType, idNumber }).then((response) => {
      if (response) {
        form.reset(response);
        setIsUpdate(true);
      }
    });
  }, []);

  return (
    <Box marginTop={4}>
      <Dialog
        open={openPopup}
        onClose={() => setOpenPopup(false)}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">Aviso</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">{outputMessage}</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleConfirmAndReturn}>Confirmar</Button>
        </DialogActions>
      </Dialog>
      <Container maxWidth="md">
        <Typography variant="h5" textAlign="center" gutterBottom>
          Ingresar Persona
        </Typography>
        {isLoading && <AppSpinner isLoading={isLoading} />}
        <PersonDataForm
          form={form}
          onSubmitClick={onSubmit}
          onReturnClick={() => navigate('/persons/search')}
        />
        <Box display="flex" justifyContent="space-between" marginTop={2}></Box>
      </Container>
    </Box>
  );
}

export default PersonCreateOrUpdatePage;
