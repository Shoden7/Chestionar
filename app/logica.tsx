export interface DataType {
  nume: string;
  dataNasterii: string;
  Cetatenie: string,
  actid: string,
  SerieNr: string,
  IDNP: string,
  organizatie: string,
  dataEliberare: string,
  adresa: string,
  mobil: string,
  email: string,
  ocupatia: string[],
  institutie: string,
  functie: string,
  altaocupatie: string,
  mijloace: string[],
  surse: string,
  persoana: string,
  numeTerta: string,
  idnpTerta: string,
  declaratie: string,
  numeRuda: string,
  denFunctie: string,
  agreement: string,
  agreement2: string
}


export const isEmpty = (value: any) => !value || String(value).trim() === '';

export const checkValidation = (dataform: FormData) => {
  const _errors: Record<string, string> = {};

  const Fields = [
    'nume', 'dataNasterii',
     'Cetatenie', 'actid', 'SerieNr', 'IDNP',
    'organizatie', 'dataEliberare', 'adresa', 'mobil', 'email',
    'persoana', 'declaratie', 'agreement', 'agreement2'
  ];

  for (const field of Fields) {
    const value = dataform.get(field);
    if (isEmpty(value)) {
      _errors[field] = 'Acest câmp este obligatoriu';
    }
  }

  const ocupatia = dataform.getAll('ocupatia');
  if (!ocupatia || ocupatia.length === 0) {
    _errors['ocupatia'] = 'Selectează cel puțin o ocupație';
  }

  const mijloace = dataform.getAll('mijloace');
  if (!mijloace || mijloace.length === 0) {
    _errors['mijloace'] = 'Selectează cel puțin o sursă de mijloace';
  }

  if (ocupatia.includes('Angajat')) {
    if (isEmpty(dataform.get('institutie'))) {
      _errors['institutie'] = 'Introduceți denumirea instituției';
    }
    if (isEmpty(dataform.get('functie'))) {
      _errors['functie'] = 'Introduceți funcția deținută';
    }
  }

  if (ocupatia.includes('Alta(indicati):')) {
    if (isEmpty(dataform.get('altaocupatie'))) {
      _errors['altaocupatie'] = 'Introduceți ocupația';
    }
  }

  if (mijloace.includes('Alte surse (indicati):')) {
    if (isEmpty(dataform.get('surse'))) {
      _errors['surse'] = 'Introduceți sursa mijloacelor';
    }
  }

  if (dataform.get('persoana') === 'terta') {
    if (isEmpty(dataform.get('numeTerta'))) {
      _errors.numeTerta = 'Introduceți numele persoanei terțe';
    }

    if (isEmpty(dataform.get('idnpTerta'))) {
      _errors.idnpTerta = 'Introduceți IDNP-ul persoanei terțe';
    } else if (!/^\d{13}$/.test(dataform.get('idnpTerta') as string)) {
      _errors.idnpTerta = 'IDNP-ul trebuie să conțină exact 13 cifre';
    }
  }

  if (dataform.get('declaratie') === 'Functie') {
    if (isEmpty(dataform.get('denFunctie'))) {
      _errors.denFunctie = 'Introduceți denumirea funcției publice';
    }
  }

  if (dataform.get('declaratie') === 'Ruda') {
    if (isEmpty(dataform.get('numeRuda'))) {
      _errors.numeRuda = 'Introduceți rudenia expusă politic';
    }
  }

  return _errors;
};
