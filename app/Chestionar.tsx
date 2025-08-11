import React from 'react';
import { DataType } from './logica';
interface Props {
  data: DataType;
  error: Record<string, string>;
  setError: React.Dispatch<React.SetStateAction<Record<string, string | undefined>>>;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handlePrint: (e: React.FormEvent) => void;
  handleCheckboxChange: (value: string) => void;
  handleCheckboxChangeOcupatie: (value: string) => void;
  handleCheckboxChangeMijloace: (value: string) => void;
  isValidated: boolean;
  scopuriRelatie: string[];
}

export default function Chestionar(props: Props) {
    const { data, error, setError,
      handleChange, handlePrint,
      handleCheckboxChange, handleCheckboxChangeOcupatie,handleCheckboxChangeMijloace,
      isValidated, scopuriRelatie } = props;

  return (
     <div id="Chestionar" className='font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 '>
          

          <form  onSubmit={handlePrint} className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
            <label htmlFor="Chestionar" className="mb-2 block text-sm font-medium">
              CHESTIONAR PRIVIND CUNOASTEREA CLIENTULUI
            </label>
            <ol className="font-mono list-inside list-decimal text-sm/6 text-center sm:text-left">


              <li className="mb-4">
                <label htmlFor="Nume" className="mb-2 block text-sm font-medium">
                Numele si prenumele clientului:
                </label>
                <div className="relative mt-2 rounded-md">
                  <div className="relative">
                    <input
                    id="Nume"
                    name="nume"
                    type="string"
                    placeholder="Nume Prenume"
                    value={data.nume}
                    onChange={handleChange}
                    className={`peer block w-full rounded-md border py-2 pl-2 text-sm outline-2 placeholder:text-gray-500 ${
                      error.nume ? 'border-red-500' : 'border-gray-200'
                    }`}
                    
                    />
                    {error.nume && <p className="text-red-500 text-xs">{error.nume}</p>}
                  </div>
                </div>
              </li>


              <li className="mb-4">
                <label htmlFor="dataNasterii" className="mb-2 block text-sm font-medium">
                  Data nasterii:
                </label>
                <div className="relative mt-2 rounded-md">
                  <div className="relative">
                    <input
                        id="dataNasterii"
                        name="dataNasterii"
                        type="date"
                        placeholder=""
                        value={data.dataNasterii}
                        onChange={handleChange}
                        className={`peer block w-full rounded-md border py-2 pl-2 text-sm outline-2 placeholder:text-gray-500 ${
                          error.nume ? 'border-red-500' : 'border-gray-200'
                        }`}
                        
                    />
                    {error?.dataNasterii && (
                      <p className="text-red-600 text-xs mt-1">{error.dataNasterii}</p>
                    )}
                  </div>
                </div>
              </li>


              <li className="mb-4">
                <label htmlFor="Cetatenie" className="mb-2 block text-sm font-medium">
                  Cetatenia:
                </label>
                <div className="relative mt-2 rounded-md">
                  <div className="relative">
                    <input
                        id="Cetatenie"
                        name="Cetatenie"
                        type="string"
                        placeholder="Cetatenie"
                        value={data.Cetatenie}
                        onChange={handleChange}
                        className={`peer block w-full rounded-md border py-2 pl-2 text-sm outline-2 placeholder:text-gray-500 ${
                          error.nume ? 'border-red-500' : 'border-gray-200'
                        }`}
                        
                    />
                    {error?.Cetatenie && 
                    (<p className="text-red-600 text-xs mt-1">{error.Cetatenie}</p>
                    )}
                  </div>
                </div>
              </li>


              <li>
                <fieldset>
                  <legend className="mb-2 block text-sm font-medium">
                    Datele actului de indentitate
                  </legend>
                  <div className="rounded-md border border-gray-200 bg-white px-[14px] py-3">

                      <div className="flex items-center">
                        <input
                            id="pasaport"
                            name="actid"
                            type="radio"
                            value={"pasaport"}
                            checked={data.actid === 'pasaport'}
                            onChange={handleChange}
                            className="h-4 w-4 cursor-pointer border-gray-300 bg-gray-100 text-gray-600 focus:ring-2"
                            
                        />
                        <label
                            htmlFor="pasaport"
                            className="ml-2 mb-1 flex cursor-pointer items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600"
                            >
                          Pasaport
                        </label>
                      </div>
                      <div className="flex items-center">
                        <input
                            id="CI"
                            name="actid"
                            type="radio"
                            value="CI"
                            checked={data.actid === 'CI'}
                            onChange={handleChange}
                            className="h-4 w-4 cursor-pointer border-gray-300 bg-gray-100 text-gray-600 focus:ring-2"
                            
                        />
                        <label
                            htmlFor="CI"
                            className="ml-2 mb-1 flex cursor-pointer items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600"
                            >
                          Buletin de identitate/Carte de identitate
                        </label>
                      </div>
                      <div className="flex items-center">
                        <input
                            id="Sedere"
                            name="actid"
                            type="radio"
                            value="Sedere"
                            checked={data.actid === 'Sedere'}
                            onChange={handleChange}
                            className="h-4 w-4 cursor-pointer border-gray-300 bg-gray-100 text-gray-600 focus:ring-2"
                            
                        />
                        <br/>
                        <label
                            htmlFor="Sedere"
                            className="ml-2 mb-1 flex cursor-pointer items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600"
                        >
                          Permis de sedere
                        </label>
                      </div>{error?.actid && 
                    (<p className="text-red-600 text-xs mt-1">{error.actid}</p>
                    )}

                      <ol className="font-mono list-inside list-decimal text-sm/6 text-center sm:text-left">
                        <li className="mb-4">
                          <label htmlFor="SerieNr" className="mb-2 block text-sm font-medium">
                            Seria si numarul actului:
                          </label>
                          <div className="relative mt-2 rounded-md">
                            <div className="relative">
                              <input
                                  id="SerieNr"
                                  name="SerieNr"
                                  type="string"
                                  placeholder="AB123456"
                                  value={data.SerieNr}
                                  onChange={handleChange}
                                  className="peer block w-full rounded-md border border-gray-200 py-2 pl-2 text-sm outline-2 placeholder:text-gray-500"
                                  
                              />

                            </div>
                            {error?.SerieNr && 
                    (<p className="text-red-600 text-xs mt-1">{error.SerieNr}</p>
                    )}
                          </div>
                        </li>

                        <li className="mb-4">
                          <label htmlFor="IDNP" className="mb-2 block text-sm font-medium">
                            IDNP:
                          </label>
                          <div className="relative mt-2 rounded-md">
                            <div className="relative">
                              <input
                                  id="IDNP"
                                  name="IDNP"
                                  type="number"
                                  placeholder="0123456789123"
                                  value={data.IDNP}
                                  onChange={handleChange}
                                  className="peer block w-full rounded-md border border-gray-200 py-2 pl-2 text-sm outline-2 placeholder:text-gray-500"
                                  
                              />

                            </div>
                          </div>{error?.IDNP && 
                    (<p className="text-red-600 text-xs mt-1">{error.IDNP}</p>
                    )}
                        </li>

                        <li className="mb-4">
                          <label htmlFor="organizatie" className="mb-2 block text-sm font-medium">
                            Organizatia emitenta a actului:
                          </label>
                          <div className="relative mt-2 rounded-md">
                            <div className="relative">
                              <input
                                  id="organizatie"
                                  name="organizatie"
                                  type="string"
                                  placeholder="ASP"
                                  value={data.organizatie}
                                  onChange={handleChange}
                                  className="peer block w-full rounded-md border border-gray-200 py-2 pl-2 text-sm outline-2 placeholder:text-gray-500"
                                  
                              />

                            </div>
                          </div>{error?.organizatie && 
                    (<p className="text-red-600 text-xs mt-1">{error.organizatie}</p>
                    )}
                        </li>

                        <li className="mb-4">
                          <label htmlFor="dataEliberare" className="mb-2 block text-sm font-medium">
                            Data eliberării a actului:
                          </label>
                          <div className="relative mt-2 rounded-md">
                            <div className="relative">
                              <input
                                  id="dataEliberare"
                                  name="dataEliberare"
                                  type="date"
                                  placeholder=""
                                  value={data.dataEliberare}
                                  onChange={handleChange}
                                  className="peer block w-full rounded-md border border-gray-200 py-2 pl-2 text-sm outline-2 placeholder:text-gray-500"
                                  
                              />

                            </div>
                          </div>{error?.dataEliberare && 
                    (<p className="text-red-600 text-xs mt-1">{error.dataEliberare}</p>
                    )}
                        </li>

                        <li className="mb-4">
                          <label htmlFor="adresa" className="mb-2 block text-sm font-medium">
                            Adresa de domiciuliu/reședință:
                          </label>
                          <div className="relative mt-2 rounded-md">
                            <div className="relative">
                              <input
                                  id="adresa"
                                  name="adresa"
                                  type="string"
                                  placeholder="Str..."
                                  value={data.adresa}
                                  onChange={handleChange}
                                  className="peer block w-full rounded-md border border-gray-200 py-2 pl-2 text-sm outline-2 placeholder:text-gray-500"
                                  
                              />

                            </div>
                          </div>{error?.adresa && 
                    (<p className="text-red-600 text-xs mt-1">{error.adresa}</p>
                    )}
                        </li>
                        </ol>
                  </div>
                </fieldset>
              </li>

              <li>
              <fieldset>
                    <legend className="mb-2 block text-sm font-medium">
                      Datele de contact:
                    </legend>

                <div className="rounded-md border border-gray-200 bg-white px-[14px] py-3">
                  <ol className="font-mono list-inside list-decimal text-sm/6 text-center sm:text-left">
                    <li className="mb-4">
                      <label htmlFor="mobil" className="mb-2 block text-sm font-medium">
                        Telefon mobil:
                      </label>
                      <div className="relative mt-2 rounded-md">
                        <div className="relative">
                          <input
                              id="mobil"
                              name="mobil"
                              type="number"
                              placeholder="0712345678"
                              value={data.mobil}
                              onChange={handleChange}
                              className="peer block w-full rounded-md border border-gray-200 py-2 pl-2 text-sm outline-2 placeholder:text-gray-500"
                              
                          />

                        </div>
                      </div>{error?.mobil && 
                    (<p className="text-red-600 text-xs mt-1">{error.mobil}</p>
                    )}
                    </li>

                    <li className="mb-4">
                      <label htmlFor="email" className="mb-2 block text-sm font-medium">
                        Email:
                      </label>
                      <div className="relative mt-2 rounded-md">
                        <div className="relative">
                          <input
                              id="email"
                              name="email"
                              type="email"
                              placeholder="abc@123.com"
                              value={data.email}
                              onChange={handleChange}
                              className="peer block w-full rounded-md border border-gray-200 py-2 pl-2 text-sm outline-2 placeholder:text-gray-500"
                              
                          />

                        </div>
                      </div>{error?.email && 
                    (<p className="text-red-600 text-xs mt-1">{error.email}</p>
                    )}
                    </li>
                  </ol>
                </div>
              </fieldset>
              </li>

              <li className="mb-4">
                <fieldset>
                  <legend className="mb-2 block text-sm font-medium">
                    Ocupatia:
                  </legend>
                  <div className="relative mt-2 rounded-md">
                    {['Angajat','Student', 'Antreprenor', 'Somer','Pensionar', 'Alta(indicati):'].map((option) => (
                        <div key={option} className="flex items-center">
                          <input
                              id={option}
                              type="checkbox"
                              name="ocupatia"
                              value={option}
                              checked={data.ocupatia.includes(option)}
                              onChange={(e) => {
                                handleCheckboxChangeOcupatie(option);        
                                }
                              }                             
                              className="h-4 w-4 cursor-pointer border-gray-300 bg-gray-100 text-gray-600 focus:ring-2"
                              
                              />
                          <label
                              htmlFor={option}
                              className="ml-2 mb-1 flex cursor-pointer items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600"
                              >
                            {option}
                          </label>
                          {
                            option === 'Angajat' && (data.ocupatia.includes(option)) &&
                            <div className="relative mt-2 rounded-md">
                                <div className="relative">

                                  Denumirea institutiei:
                                  <input
                                      id="institutie"
                                      name="institutie"
                                      type="text"
                                      placeholder=""
                                      onChange={handleChange}
                                      className="peer block w-full rounded-md border border-gray-200 py-1 pl-0 text-sm outline-2 placeholder:text-gray-500"
                                      
                                      />

                                </div>{error?.institutie && 
                    (<p className="text-red-600 text-xs mt-1">{error.institutie}</p>
                    )}
                                <div className="relative">

                                  Functia detinuta:
                                  <input
                                      id="functie"
                                      name="functie"
                                      type="text"
                                      placeholder=""
                                      onChange={handleChange}
                                      className="peer block w-full rounded-md border border-gray-200 py-1 pl-0 text-sm outline-2 placeholder:text-gray-500"
                                      
                                  />

                                </div>{error?.functie && 
                    (<p className="text-red-600 text-xs mt-1">{error.functie}</p>
                    )}
                              </div>
                          }
                          {
                            option ==='Alta(indicati):' && (data.ocupatia.includes(option)) &&
                            <div>
                              <div className="flex items-center">
                                <div className="relative">
                                  <input
                                      id="altaocupatie"
                                      name="altaocupatie"
                                      type="text"
                                      placeholder=""
                                      onChange={handleChange}
                                      className="peer block w-full rounded-md border border-gray-200 py-0 pl-0 text-sm outline-2 placeholder:text-gray-500"
                                      
                                      />
                                </div>
                              </div>
                              {error?.altaocupatie && 
                    (<p className="text-red-600 text-xs mt-1">{error.altaocupatie}</p>
                    )}
                              </div>
                          }
                        </div>
                    ))}
                  </div>
                  {error?.ocupatia && 
                    (<p className="text-red-600 text-xs mt-1">{error.ocupatia}</p>
                    )}
                </fieldset>
              </li>

              <li className="mb-4">
                <fieldset>
                  <legend className="mb-2 block text-sm font-medium">
                    Provenienta mijloacelor financiare utilizare:
                  </legend>
                  <div className="relative mt-2 rounded-md">
                    {['Salariu','Donatie', 'Imprumut', 'Alte surse (indicati):'].map((option2) => (
                        <div key={option2} className="flex items-center">
                          <input
                              id={option2}
                              type="checkbox"
                              name="mijloace"
                              value={option2}
                              checked={data.mijloace.includes(option2)}
                              onChange={(e) => {
                                handleCheckboxChangeMijloace(option2);        
                                if (error['mijloace']) {            
                                  setError(prev => ({ ...prev, mijloace: undefined }));
                                }
                              }}    
                              className="h-4 w-4 cursor-pointer border-gray-300 bg-gray-100 text-gray-600 focus:ring-2"
                              
                              />
                          <label
                              htmlFor={option2}
                              className="ml-2 mb-1 flex cursor-pointer items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600"
                              >
                            {option2}
                          </label>
                          
                          {
                            option2 ==='Alte surse (indicati):' && (data.mijloace.includes(option2)) &&
                            <div>
                              <div className="flex items-center">
                                <div className="relative">
                                  <input
                                      id="surse"
                                      name="surse"
                                      type="text"
                                      placeholder=""
                                      onChange={handleChange}
                                      className="peer block w-full rounded-md border border-gray-200 py-0 pl-0 text-sm outline-2 placeholder:text-gray-500"
                                      
                                      />
                                </div>
                                
                              </div> 
                              {error.surse && (
                                <p className="text-red-600 text-xs mt-1">{error.surse}</p>
                              )}
                            </div>

}
                    </div>
                    ))}
                  </div>
                        {error.mijloace && (
                          <p className="text-red-600 text-xs mt-1">{error.mijloace}</p>
                        )}
                </fieldset>
              </li>

              <li>
                <fieldset>
                  <label htmlFor="Subsemnat" className="mb-2 block text-sm font-medium">
                    Subsemnatul, declar sub propria raspundere ca actionez:
                  </label>
                  <div className="flex items-center">
                    <input
                        id="proprie"
                        name="persoana"
                        type="radio"
                        value="proprie"
                        checked={data.persoana === 'proprie'}
                        onChange={handleChange}
                        className="h-4 w-4 cursor-pointer border-gray-300 bg-gray-100 text-gray-600 focus:ring-2"
                        
                    />
                    <label
                        htmlFor="proprie"
                        className="ml-2 flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600"
                    >
                      In numele propriu
                    </label>
                  </div>
                    
                  <div className="flex items-center">
                    <input
                        id="terta"
                        name="persoana"
                        type="radio"
                        value="terta"
                        checked={data.persoana === 'terta'}
                        onChange={handleChange}
                        className="h-4 w-4 cursor-pointer border-gray-300 bg-gray-100 text-gray-600 focus:ring-2"
                        
                    />
                    <label
                        htmlFor="terta"
                        className="ml-2 flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600"
                        >
                      In numele persoanei terte:
                    </label>
                  </div>{error.persoana && (
                    <p className="text-red-600 text-xs mt-1">{error.persoana}</p>
                  )}{data.persoana === 'terta' && (
                    <div className="mt-4 flex flex-col gap-4">
                    <div>
                      <label htmlFor="numeTerta" className="block text-sm font-medium mb-1">
                        Numele persoanei terțe:
                      </label>
                      <input
                        type="text"
                        id="numeTerta"
                        name="numeTerta"
                        value={data.numeTerta}
                        onChange={handleChange}
                        className={`block w-full rounded-md border py-2 pl-2 text-sm outline-2 placeholder:text-gray-500 ${
                          error.numeTerta ? 'border-red-500' : 'border-gray-200'
                        }`}
                        />
                      {error.numeTerta && (
                        <p className="text-red-600 text-xs mt-1">{error.numeTerta}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="idnpTerta" className="block text-sm font-medium mb-1">
                        IDNP persoanei terțe:
                      </label>
                      <input
                        type="number"
                        id="idnpTerta"
                        name="idnpTerta"
                        value={data.idnpTerta}
                        onChange={handleChange}
                        className={`block w-full rounded-md border py-2 pl-2 text-sm outline-2 placeholder:text-gray-500 ${
                          error.idnpTerta ? 'border-red-500' : 'border-gray-200'
                        }`}
                        />
                      {error.idnpTerta && (
                        <p className="text-red-600 text-xs mt-1">{error.idnpTerta}</p>
                      )}
                    </div>
                  </div>
                )}
                </fieldset>
              </li>

              <li>
              <fieldset>
                  <label htmlFor="Subsemnat" className="mb-2 block text-sm font-medium">
                    Declaratie privind statutul de persoana expusa politic:
                  </label>
                  <div className="flex items-center">
                    <input
                        id="faraFunctie"
                        name="declaratie"
                        type="radio"
                        value="faraFunctie"
                        checked={data.declaratie === 'faraFunctie'}
                        onChange={handleChange}
                        className="h-4 w-4 cursor-pointer my23 border-gray-300 bg-gray-100 text-gray-600 focus:ring-2"
                        
                        />
                    <label
                        htmlFor="faraFunctie"
                        className="ml-2 flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600"
                        >
                      Nu detin functie publica si nu sunt membru de familie a unei persoane expuse public.
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input
                        id="Functie"
                        name="declaratie"
                        type="radio"
                        value="Functie"
                        checked={data.declaratie === 'Functie'}
                        onChange={handleChange}
                        className="h-4 w-4 cursor-pointer my-3 border-gray-300 bg-gray-100 text-gray-600 focus:ring-2"
                        
                    />
                    <label
                        htmlFor="Functie"
                        className="ml-2 flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600"
                        >
                      Subsemnatul declar pe propria raspundere, sub sactiunea legii,ca exercit sau am exercitat in ultimele 12 luni functii publice importante.
                    </label>
                  </div>{data.declaratie === 'Functie' && (
                    <div className="mb-4 flex flex-col gap-4">
        <div>
          <label htmlFor="denFunctie" className="block text-sm font-medium my-2">
            Denumirea functiei:
          </label>
          <input
            type="text"
            id="denFunctie"
            name="denFunctie"
            value={data.denFunctie}
            onChange={handleChange}
            className={`block w-full rounded-md mb-3 border py-2 pl-2 text-sm outline-2 placeholder:text-gray-500 ${
              error.numeTerta ? 'border-red-500' : 'border-gray-200'
            }`}
            />
          {error.denFunctie && (
            <p className="text-red-600 text-xs mt-1">{error.denFunctie}</p>
          )}
        </div>
      </div>
    )}
                  <div className="flex items-center">
                    <input
                        id="Ruda"
                        name="declaratie"
                        type="radio"
                        value="Ruda"
                        checked={data.declaratie === 'Ruda'}
                        onChange={handleChange}
                        className="h-4 w-4 cursor-pointer border-gray-300 bg-gray-100 text-gray-600 focus:ring-2"
                        
                        />
                    <label
                        htmlFor="Ruda"
                        className="ml-2 flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600"
                        >
                      Subsemnatul declar pe propria raspundere, sub sanctiunea legii, ca sunt membru de familie(de gradul I) ai persoanei expuse politic
                    </label>
                  </div>{error.declaratie && (
                          <p className="text-red-600 text-xs mt-1">{error.declaratie}</p>
                          )}{data.declaratie === 'Ruda' && (
      <div className="mt-4 flex flex-col gap-4">
        <div>
          <label htmlFor="numeRuda" className="block text-sm font-medium mb-1">
            Rudenia:
          </label>
          <input
            type="text"
            id="numeRuda"
            name="numeRuda"
            value={data.numeRuda}
            onChange={handleChange}
            className={`block w-full rounded-md border py-2 pl-2 text-sm outline-2 placeholder:text-gray-500 ${
              error.numeTerta ? 'border-red-500' : 'border-gray-200'
            }`}
            />
          {error.numeRuda && (
            <p className="text-red-600 text-xs mt-1">{error.numeRuda}</p>
          )}
        </div>
      </div>
    )}
              </fieldset>
              </li>
             <div className="flex items-center mt-5">

            <input
                id="agreement"
                type="checkbox"
                name="agreement"
                value='agreement'
                checked={scopuriRelatie.includes('agreement')}
                onChange={(e) => {
                  handleCheckboxChange('agreement');        
                  if (error['agreement']) {            
                    setError(prev => ({ ...prev, agreement: undefined }));
                  }
                }}                          
                className="h-4 w-4 cursor-pointer border-gray-300 bg-gray-100 text-gray-600 focus:ring-2"
                />
                <label htmlFor="agreement">Confirm, că informația indicate mai sus e veridică și actuală. Sunt informat, că date expuse în formular sunt necesare pentru executarea cerințelor stabilite de lege. </label>
                </div>
                {error.agreement && (
                  <p className="text-red-600 text-xs mt-0">{error.agreement}</p>
                )}
                <div className="flex items-center mt-5">

            <input
                id="agreement2"
                type="checkbox"
                name="agreement2"
                value='agreement2'
                checked={scopuriRelatie.includes('agreement2')}
                onChange={(e) => {
                  handleCheckboxChange('agreement2');        
                  if (error['agreement2']) {            
                    setError(prev => ({ ...prev, agreement2: undefined }));
                  }
                }}                          
                className="h-4 w-4 cursor-pointer border-gray-300 bg-gray-100 text-gray-600 focus:ring-2"
                />
                <label htmlFor="agreement2">Confirm proveniența legală a mijloacelor bănești </label>
                </div>
                {error.agreement2 && (
                  <p className="text-red-600 text-xs mt-1">{error.agreement2}</p>
                )}

                </ol>
            <div className="mt-6 flex justify-end gap-4">

              <button type="submit" className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200">
                Print page
              </button>
            </div>
          </form>
        </div>
  );
}
