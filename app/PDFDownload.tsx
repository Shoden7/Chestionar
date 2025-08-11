'use client';

import React from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import PDFChestionar from './PrintPDF';
import { DataType } from './logica';
interface Props {
  data: DataType;
  scopuriRelatie: string[];
}

export default function PDFDownload({ data, scopuriRelatie }: Props) {
  return (
    <div className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200">
      <PDFDownloadLink document={<PDFChestionar data={data} scopuriRelatie={scopuriRelatie} />} fileName="chestionar.pdf">
        Download here!
      </PDFDownloadLink>
    </div>
  );
}
