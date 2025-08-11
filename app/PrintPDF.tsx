import { Page, Text, View, Document, Font, StyleSheet,PDFDownloadLink,Image  } from '@react-pdf/renderer';
import { DataType } from './logica';
const RadioChecked = './assets/radio-checked.png';
const RadioUnchecked = './assets/radio-unchecked.png';
const CheckboxChecked = './assets/checkbox-checked.png';
const CheckboxUnchecked = './assets/checkbox-unchecked.png';

type CustomCheckProps = {
  checked: boolean;
};

const CustomRadio = ({ checked }: CustomCheckProps) => (
  <Image
    src={checked ? RadioChecked : RadioUnchecked}
    style={{ width: 12, height: 12, marginRight: 6 }}
  />
);

const CustomCheckbox = ({ checked }: CustomCheckProps) => (
  <Image
    src={checked ? CheckboxChecked : CheckboxUnchecked}
    style={{ width: 12, height: 12, marginRight: 6 }}
  />
);


const underline = {
  borderBottom: '1px solid #000',
  minHeight: 12,
  marginBottom: 6,
};


Font.register({
  family: 'Roboto',
  src: '/fonts/Roboto-Regular.ttf',
});

// Create styles
const styles = StyleSheet.create({
  page: {
    fontFamily: 'Roboto',
    fontSize: 12,
    padding: 30,
    lineHeight: 1.5,
  },
  title: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 11,
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  text: {
    marginBottom: 6,
    borderBottom: '1px solid black',
    minHeight: 12,
  },
  fieldGroup: {
    marginLeft: 20,
    marginTop: 6,
  },
  fieldGroupSub: {
    marginLeft: 40,
    marginTop: 20,
  },
  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  redText: {
    color: 'red',
  },
});


interface Props {
  data: DataType;
  scopuriRelatie: string[];
}



const PDFChestionar = ({ data, scopuriRelatie}: Props) => {

  return(
  
   <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>CHESTIONAR PRIVIND CUNOASTEREA CLIENTULUI</Text>

        {/* 1 */}
        <View style={styles.section}>
          <Text style={styles.label}>1) Numele și prenumele clientului:</Text>
          <Text style={styles.text}>{data.nume || ' '}</Text>
        </View>

        {/* 2 */}
        <View style={styles.section}>
          <Text style={styles.label}>2) Data nașterii (ZZ/LL/AAAA):</Text>
          <Text style={styles.text}>{data.dataNasterii || ' '}</Text>
        </View>

        {/* 3 */}
        <View style={styles.section}>
          <Text style={styles.label}>3) Cetățenia:</Text>
          <Text style={styles.text}>{data.Cetatenie || ' '}</Text>
        </View>

        {/* 4 */}
        <View style={styles.section}>
          <Text style={styles.label}>
            4) Datele actului de identitate:
          </Text>
          <View style={styles.fieldGroup}>
            <View style={styles.radioOption}>
              <CustomRadio checked={data.actid === 'pasaport'} />
              <Text>Pașaport</Text>
            </View>
            <View style={styles.radioOption}>
              <CustomRadio checked={data.actid === 'CI'}/>
              <Text>Buletin de identitate / Carte de identitate</Text>
            </View>
            <View style={styles.radioOption}>
              <CustomRadio checked={data.actid === 'Sedere'} />
              <Text>Permis de ședere</Text>
            </View>

            {/* Subcâmpuri 4.1 - 4.5 */}
            <View style={styles.fieldGroupSub}>
              <Text style={styles.label}>4.1) Seria și numărul actului:</Text>
              <Text style={styles.text}>{data.SerieNr || ' '}</Text>

              <Text style={styles.label}>4.2) IDNP:</Text>
              <Text style={styles.text}>{data.IDNP || ' '}</Text>

              <Text style={styles.label}>4.3) Organizația emitentă a actului:</Text>
              <Text style={styles.text}>{data.organizatie || ' '}</Text>

              <Text style={styles.label}>4.4) Data eliberării actului (ZZ/LL/AAAA):</Text>
              <Text style={styles.text}>{data.dataEliberare || ' '}</Text>

              <Text style={styles.label}>4.5) Adresa de domiciliu/reședință:</Text>
              <Text style={styles.text}>{data.adresa || ' '}</Text>
            </View>
          </View>
        </View>

        {/* 5 */}
        <View style={styles.section}>
          <Text style={styles.label}>5) Datele de contact:</Text>
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>5.1) Telefon mobil:</Text>
            <Text style={styles.text}>{data.mobil || ' '}</Text>

            <Text style={styles.label}>5.2) Email:</Text>
            <Text style={styles.text}>{data.email || ' '}</Text>
          </View>
        </View>
        {/* 6 */}
        <View style={styles.section}>
          <Text style={styles.label}>
            6) Ocupația:
          </Text>
          <View style={styles.fieldGroup}>
            {['Angajat', 'Student', 'Antreprenor', 'Somer', 'Pensionar', 'Alta(indicati):'].map((opt) => {

                    const isChecked = data.ocupatia?.includes(opt) ?? false;
                    return (
                      <View key={opt} style={styles.radioOption}>
                        <CustomCheckbox checked={isChecked} /> <Text>{opt}</Text>

                  {opt === 'Angajat' && isChecked==true && (
                    <View style={styles.fieldGroupSub}>
                      <Text style={styles.label}>Denumirea instituției:</Text>
                      <Text style={styles.text}>{data.institutie || '-'}</Text>

                      <Text style={styles.label}>Funcția deținută:</Text>
                      <Text style={styles.text}>{data.functie || '-'}</Text>
                    </View>
                  )}
                  
                  {opt === 'Alta(indicati):' && isChecked===true && (
                    <View style={styles.fieldGroupSub}>
                    <Text style={styles.label}>Altă ocupație indicată:</Text>
                    <Text style={styles.text}>{data.altaocupatie || '-'}</Text>
                    </View>
                  )}
                  </View>
                );
            })}
          </View>
        </View>

        {/* 7 */}
        <View style={styles.section}>
          <Text style={styles.label}>7) Proveniența mijloacelor financiare utilizate:</Text>
          <View style={styles.fieldGroup}>
            {['Salariu', 'Donatie', 'Imprumut', 'Alte surse (indicati):'].map((opt) => {
              const isChecked = data.mijloace?.includes(opt) ?? false;
              return (
                <View key={opt} style={styles.radioOption}>
                  <CustomCheckbox checked={isChecked} />
                  <Text>{opt}</Text>
                  {opt === 'Alte surse (indicati):' && isChecked==true &&(
                    <View style={styles.fieldGroupSub}>
                      <Text style={styles.label}>Detalii alte surse:</Text>
                      <Text style={styles.text}>{data.surse || '-'}</Text>
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        </View>

        {/* 8 */}
        <View style={styles.section}>
          <Text style={styles.label}>
            8) Subsemnatul declar sub propria răspundere că acționez:
          </Text>
          <View style={styles.fieldGroup}>
            {[
              { label: 'În numele propriu', value: 'proprie' },
              { label: 'În numele persoanei terțe', value: 'terta' }
            ].map((opt) => {
              const isChecked = data.persoana === opt.value;
              return (
                <View key={opt.value} style={styles.radioOption}>
                  <CustomRadio checked={isChecked} />
                  <Text>{opt.label}</Text>
                </View>
              );
            })}

            {data.persoana === 'terta' && (
              <View style={styles.fieldGroupSub}>
                <Text style={styles.label}>Numele persoanei terțe:</Text>
                <Text style={styles.text}>{data.numeTerta || ' '}</Text>
                <Text style={styles.label}>IDNP persoanei terțe:</Text>
                <Text style={styles.text}>{data.idnpTerta || ' '}</Text>
              </View>
            )}
          </View>
        </View>

        {/* 9 */}
        <View style={styles.section}>
          <Text style={styles.label}>
            9) Declarație privind statutul de persoană expusă politic:
          </Text>
          <View style={styles.fieldGroup}>
            {[
              {
                label: 'Nu dețin funcție publică...',
                value: 'faraFunctie'
              },
              {
                label: 'Am/exercit funcții publice importante în ultimele 12 luni',
                value: 'Functie'
              },
              {
                label: 'Sunt membru de familie (grad I) al persoanei expuse politic',
                value: 'Ruda'
              }
            ].map((opt) => {
              const isChecked = data.declaratie === opt.value;
              return (
                <View key={opt.value} style={styles.radioOption}>
                  <CustomRadio checked={isChecked} />
                  <Text>{opt.label}</Text>

                  {opt.value === 'Functie' && isChecked && (
                    <View style={styles.fieldGroupSub}>
                      <Text style={styles.label}>Denumirea funcției:</Text>
                      <Text style={styles.text}>{data.denFunctie || ' '}</Text>
                    </View>
                  )}

                  {opt.value === 'Ruda' && isChecked && (
                    <View style={styles.fieldGroupSub}>
                      <Text style={styles.label}>Rudenie:</Text>
                      <Text style={styles.text}>{data.numeRuda || ' '}</Text>
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        </View>


        {/* 10 */}
        <View style={styles.section}>
          <Text style={styles.label}>10) Acorduri:</Text>
          <View style={styles.fieldGroup}>
            {scopuriRelatie.includes('agreement') && (
              <>
            <CustomCheckbox checked={true} />
              <Text style={styles.text}>
                 Confirm, că informația indicate mai sus e veridică și actuală. Sunt informat, că date expuse în formular sunt necesare pentru executarea cerințelor stabilite de lege.
              </Text>
              </>
            )}
            {scopuriRelatie.includes('agreement2') && (<>
            <CustomCheckbox checked={true} />
              <Text style={styles.text}> Confirm proveniența legală a mijloacelor bănești</Text>
              </>
            )}
          </View>
        </View>
      </Page>
    </Document>
)
}
export default PDFChestionar;
