'use client';

import React, { useState } from "react";
import { checkValidation} from "./logica";
import Chestionar from './Chestionar'
import { pdf } from '@react-pdf/renderer';
import PDFChestionar from './PrintPDF';
import { DataType } from "./logica";

export default function App() {
  const [data, setData] =  React.useState<DataType>({
    nume: "",
    dataNasterii: "",
    Cetatenie: "",
    actid: "",
    SerieNr: "",
    IDNP: "",
    organizatie: "",
    dataEliberare: "",
    adresa: "",
    mobil: "",
    email: "",
    ocupatia: [],
    institutie: "",
    functie: "",
    altaocupatie: "",
    mijloace: [],
    surse: "",
    persoana: "",
    numeTerta: "",
    idnpTerta: "",
    declaratie: "",
    numeRuda: "",
    denFunctie: "",
    agreement: "",
    agreement2: ""
  });
  const [isValidated, setIsValidated] = useState(false);
  const [error, setError] = useState<Record<string, any>>({});
  const [scopuriRelatie, setScopuriRelatie] = useState<string[]>([]);

  const handlePrint = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const dataform = new FormData(form);

    const _errors = checkValidation(dataform);
    console.log(isValidated)
    if (Object.keys(_errors).length > 0) {
      setError(_errors);
      setIsValidated(false);
      return;
    }
    setIsValidated(true);

     try {
    const blob = await pdf(
      <PDFChestionar data={data} scopuriRelatie={scopuriRelatie}/>
    ).toBlob();

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "chestionar.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (error) {
    console.error("Error generating PDF:", error);
  }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));
    
    if (error[name]) {
      setError(prev => ({ ...prev, [name]: undefined }));
    }
  };
  
 const handleCheckboxChange = (value: string) => {
  setScopuriRelatie(prev => {
    let newArray;
    if (prev.includes(value)) {
      newArray = prev.filter(v => v !== value);
    } else {
      newArray = [...prev, value];
    }

    // NU atinge data.ocupatia aici!
    return newArray;
  });
};

  
  
  const handleCheckboxChangeOcupatie = (value: string) => {
    setData(prevData => {
      const newArray = prevData.ocupatia.includes(value)
      ? prevData.ocupatia.filter(v => v !== value)
      : [...prevData.ocupatia, value];
      
      return { ...prevData, ocupatia: newArray };
    });
  };
  
  
  const handleCheckboxChangeMijloace = (value: string) => {
    setData(prevData => {
      let newArray = prevData.mijloace.includes(value) 
      ? prevData.mijloace.filter(v => v !== value) 
      : [...prevData.mijloace, value];
      
      return { ...prevData, mijloace: newArray };
    });
    
    
  };


return (
  <>
    <Chestionar
      data={data}
      error={error}
      setError={setError}
      handleChange={handleChange}
      handlePrint={handlePrint}
      handleCheckboxChange={handleCheckboxChange}
      handleCheckboxChangeOcupatie={handleCheckboxChangeOcupatie}
      handleCheckboxChangeMijloace={handleCheckboxChangeMijloace}
      isValidated={isValidated}
      scopuriRelatie={scopuriRelatie}
    />
</>
  );
}