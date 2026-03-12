import { Invoice } from '../models/invoice';

export const invoiceData: Invoice = {
  id: 1,
  name: 'PC Gama Alta',
  company: {
    name: 'TyTech',
    fiscalNumber: '123456789',
  },
  items: [
    {
      name: 'Gabinete',
      id: 1,
      price: 20000,
      quantity: 1,
    },
  ],
  client: {
    name: 'Juan',
    lastname: 'Perez',
    address: {
      country: 'Chile',
      city: 'Santiago',
      number: '1234',
    },
  },
  total: 0,
};
