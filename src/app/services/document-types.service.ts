import { httpRequest } from '../http/http-request';
import type { DocumentType } from '../models/person.model';

async function getDocumentTypeList(): Promise<DocumentType[]> {
  const endpoint = '/document-types/list';
  return new Promise((resolve, reject) => {
    httpRequest
      .get<DocumentType[]>(endpoint)
      .then((response) => {
        resolve(response.data);
      })
      .catch((error) => {
        reject(error);
      });
  });
}

export const documentTypesService = {
  getDocumentTypeList,
};
