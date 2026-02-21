import { httpRequest } from '../http/http-request';
import type { PersonDocument, PersonDto } from '../models/person.model';
import type { PersonBlacklistResponse } from './dto/person.dto';

async function validatePersonForBlacklist(
  personDocumentData: PersonDocument
): Promise<PersonBlacklistResponse> {
  const endpoint = `/persons/blacklist/${personDocumentData.idType}/${personDocumentData.idNumber}`;
  return new Promise((resolve, reject) => {
    httpRequest
      .get<PersonBlacklistResponse>(endpoint)
      .then((response) => {
        resolve(response.data);
      })
      .catch((error) => {
        reject(error);
      });
  });
}

async function getPersonByDocumentId(
  personDocumentData: PersonDocument
): Promise<PersonDto | null> {
  const endpoint = `/persons/${personDocumentData.idType}/${personDocumentData.idNumber}`;
  return new Promise((resolve, reject) => {
    httpRequest
      .get<PersonDto>(endpoint)
      .then((response) => {
        resolve(response.data);
      })
      .catch((error) => {
        if (error.response?.status == 404) {
          resolve(null);
        } else {
          reject(error);
        }
      });
  });
}

async function createPerson(personData: PersonDto): Promise<PersonDto> {
  const endpoint = '/persons';
  return new Promise((resolve, reject) => {
    httpRequest
      .post<PersonDto>(endpoint, personData)
      .then((response) => {
        resolve(response.data);
      })
      .catch((error) => {
        console.log({ error });
        reject(error.response?.data);
      });
  });
}

export const personService = {
  validatePersonForBlacklist,
  getPersonByDocumentId,
  createPerson,
};
