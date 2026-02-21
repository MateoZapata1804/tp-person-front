export type PersonDocument = {
  idType: string;
  idNumber: number;
};

export type DocumentType = {
  id: string;
  description: string;
};

export type PersonDto = {
  id?: number;
  idType: DocumentType;
  idNumber: number;
  companyName?: string;
  firstName?: string;
  secondName?: string;
  firstLastName?: string;
  secondLastName?: string;
  email: string;
  authorizeCellPhoneMessages: boolean;
  authorizeEmailMessages: boolean;
};
