import {
  Box,
  Button,
  Container,
  Grid,
  MenuItem,
  Select,
  TextField,
  Typography,
} from '@mui/material';
import { primaryColor, secondaryColor } from '../shared/theme';
import { documentTypesService } from '../services/document-types.service';
import { useEffect, useState } from 'react';
import type { DocumentType } from '../models/person.model';
import AppSpinner from '../shared/spinner/AppSpinner';
import { personService } from '../services/person.service';
import PersonSearchResultsPopup from '../components/PersonSearchResultsPopup';
import { useNavigate } from 'react-router';

function PersonSearchPage() {
  const [documentTypes, setDocumentTypes] = useState<DocumentType[]>([]);
  const [selectedDoctype, setSelectedDoctype] = useState<string>('');
  const [personIdNumber, setPersonIdNumber] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const [openPopup, setOpenPopup] = useState<boolean>(false);
  const [popupText, setPopupText] = useState<string>('');
  const [isBlacklisted, setIsBlacklisted] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleContinueButtonClick = () => {
    navigate('/persons/create', {
      state: {
        idType: selectedDoctype,
        idNumber: personIdNumber,
      },
    });
  };

  const popupActionButtonsNonBlacklistedPerson = isBlacklisted ? (
    <>
      <Button onClick={() => setOpenPopup(false)}>Confirmar</Button>
    </>
  ) : (
    <>
      <Button onClick={() => setOpenPopup(false)}>Cerrar</Button>
      <Button onClick={handleContinueButtonClick}>Continuar &gt;</Button>
    </>
  );

  const handleSubmit = () => {
    setIsLoading(true);
    const documentData = {
      idType: selectedDoctype,
      idNumber: parseInt(personIdNumber),
    };

    personService
      .validatePersonForBlacklist(documentData)
      .then(async (response) => {
        setIsBlacklisted(response.isBlacklisted);
        let outputMessage = '';
        if (response.isBlacklisted) {
          outputMessage = `La persona no puede realizar el registro por el siguiente motivo: ${response.reason}`;
        } else {
          await personService.getPersonByDocumentId(documentData).then((personData) => {
            outputMessage = personData
              ? `La persona con ${documentData.idType} ${documentData.idNumber} ya se encuentra 
              registrada en el sistema, ¿desea actualizar sus datos?`
              : 'La persona no se encuentra registrada en el sistema, ¿desea continuar con el registro?';
          });
        }

        setPopupText(outputMessage);
        setOpenPopup(true);
      })
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    documentTypesService
      .getDocumentTypeList()
      .then((types) => {
        setDocumentTypes(types);
        setSelectedDoctype(types[0]?.id ?? '');
      })
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <>
      {isLoading && <AppSpinner isLoading={isLoading} />}
      {
        <PersonSearchResultsPopup
          open={openPopup}
          onClose={() => setOpenPopup(false)}
          contextText={popupText}
          actionButtons={popupActionButtonsNonBlacklistedPerson}
        />
      }
      <Container maxWidth="md">
        <Typography variant="h4" textAlign="center" fontWeight="bold">
          ¡Bienvenido!
        </Typography>
        <Box
          position="relative"
          display="flex"
          justifyContent="center"
          alignItems="center"
          top="20vh"
        >
          <Box>
            <Typography fontSize="0.85em" margin={2}>
              Por favor ingrese el NIT y el tipo de documento de la persona natural o jurídica para
              la que se realizará el trámite, sin incluir el dígito de verificación. Luego
              seleccione <b>Continuar</b> para completar su solicitud
            </Typography>
            <Box>
              <Grid container spacing={2}>
                <Grid size={4}>
                  <Select
                    value={selectedDoctype}
                    onChange={(e) => setSelectedDoctype(e.target.value)}
                    fullWidth
                  >
                    {documentTypes.map((personDoc) => (
                      <MenuItem key={personDoc.id} value={personDoc.id}>
                        {personDoc.description}
                      </MenuItem>
                    ))}
                  </Select>
                </Grid>
                <Grid size={8}>
                  <TextField
                    type="number"
                    label="NIT de la Persona natural o jurídica"
                    onChange={(e) => setPersonIdNumber(e.target.value)}
                    fullWidth
                  />
                </Grid>
              </Grid>
            </Box>
            <Box display="flex" justifyContent="space-between" marginTop={2}>
              <Box padding={1} width="100%">
                <Button
                  onClick={handleSubmit}
                  variant="contained"
                  fullWidth
                  sx={{ backgroundColor: primaryColor, margin: 0, textTransform: 'none' }}
                  disabled={!personIdNumber}
                >
                  Continuar &gt;
                </Button>
              </Box>
              <Box padding={1} width="100%">
                <Button
                  variant="contained"
                  fullWidth
                  sx={{ backgroundColor: secondaryColor, margin: 0, textTransform: 'none' }}
                >
                  &lt; Regresar
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </>
  );
}

export default PersonSearchPage;
