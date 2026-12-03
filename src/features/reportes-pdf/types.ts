export type UltrasoundReportType =
  | "usg-pelvico"
  | "usg-obstetrico-temprano"
  | "usg-obstetrico"
  | "us-primer-trimestre"
  | "estructural-segundo-trimestre"
  | "usg-gemelar";

export type ReportType = UltrasoundReportType | "colposcopia";

export type PdfPrintMode = "ultrasonido" | "colposcopia";

/** Qué informe individual imprimir (para `pdf-actions`). El PDF "General" se arma en `general-report-document.tsx`. */
export type ReportPrintConfig = {
  mode: PdfPrintMode;
  ultrasoundType: UltrasoundReportType;
};

export type PageSizeOption = "LETTER" | "A4";
export type YesNo = "SI" | "NO" | "";
export type NormalAbnormal = "Normal" | "Anormal" | "";
export type RiskLevel = "Alto" | "Bajo" | "Intermedio" | "";
export type NotchStatus = "Presente" | "Ausente" | "";
export type OutflowStatus = "Normal" | "Anormal" | "No valorable" | "";

export type StudyHeaderData = {
  pacienteNombre: string;
  pacienteEdad: string;
  fechaEstudio: string;
  expediente: string;
  medicoRealiza: string;
  medicoRefiere: string;
  fum: string;
  observacionesGenerales: string;
};

export type UsgPelvicoData = {
  via: "transvaginal" | "transabdominal";
  tecnicaIntro: string;
  uteroPosicion: string;
  uteroDescripcion: string;
  uteroLongitudinalMm: string;
  uteroAnteroposteriorMm: string;
  uteroTransversoMm: string;
  endometrioCaracteristicas: string;
  endometrioMm: string;
  ovariosNotaGeneral: string;
  ovarioDerechoMm: string;
  ovarioDerechoVolMl: string;
  ovarioIzquierdoMm: string;
  ovarioIzquierdoVolMl: string;
  liquidoLibre: string;
  conclusion: string;
};

export type UsgObstetricoTempranoData = {
  tecnica: string;
  uteroPosicion: string;
  uteroDescripcion: string;
  diametroMedioSacoMm: string;
  actividadCardiacaLpm: string;
  longitudCraneoColaMm: string;
  edadGestacionalSemanas: string;
  edadGestacionalDias: string;
  fpp: string;
  sacoVitelinoAspecto: string;
  sacoVitelinoMm: string;
  liquidoAmnioticoYCervix: string;
  masasAnexiales: string;
  conclusion: string;
};

export type DopplerRow = {
  estructura: string;
  valorIp: string;
  resultado: string;
};

export type UsgObstetricoData = {
  dbpMm: string;
  dbpSg: string;
  ccMm: string;
  ccSg: string;
  caMm: string;
  caSg: string;
  lfMm: string;
  lfSg: string;
  pesoFetalEstimadoGr: string;
  fetometriaPromedio: string;
  percentil: string;
  sexo: "Varón" | "Mujer" | "No determinado";
  presentacion: string;
  situacion: string;
  posicion: string;
  movCorporalesRespiratorios: string;
  lateralidad: string;
  fcfLpm: string;
  camaraGastricaYVejiga: string;
  rinones: string;
  placenta: string;
  liquidoAmnioticoCualitativo: string;
  bolsilloUnico: string;
  ila: string;
  longitudCervical: string;
  doppler: DopplerRow[];
  conclusion: string;
};

export type PriorUltrasoundRow = {
  id: string;
  fecha: string;
  sg: string;
  traspola: string;
  hallazgo: string;
};

export type BiometricMeasure = {
  medMm: string;
  sg: string;
};

export type TrisomyRiskRow = {
  t21: string;
  t18: string;
  t13: string;
};

export type UsPrimerTrimestreData = {
  ultrasonidosPrevios: PriorUltrasoundRow[];
  presentacion: string;
  situacion: string;
  dorso: string;
  lcr: BiometricMeasure;
  dbp: BiometricMeasure;
  cc: BiometricMeasure;
  ca: BiometricMeasure;
  lf: BiometricMeasure;
  tn: BiometricMeasure;
  fetometriaPromedioLcr: string;
  fetometriaSg: string;
  fpp: string;
  promAUterinas: string;
  notchAUtDer: NotchStatus;
  notchAUtIzq: NotchStatus;
  ductusVenoso: string;
  cabeza: {
    integridadHuesosCraneo: YesNo;
    formaNormal: YesNo;
    astasFrontalesSimetricas: YesNo;
    comunicacionAstasAnteriores: YesNo;
    plexosCoroideosHomogeneos: YesNo;
    huesoNasalPresente: YesNo;
    huesoNasalMm: string;
  };
  columna: {
    cortesSagitalesPielIntegra: YesNo;
    identificaConoMedular: YesNo;
    integridadCuerposVertebrales: YesNo;
    signosIntracranealesTuboNeural: YesNo;
  };
  corazon: {
    fcf: string;
    corte4Camaras: NormalAbnormal;
    concordanciaSegmentos: YesNo;
    regurgitacionTricuspidea: YesNo;
  };
  abdomen: {
    paredAbdominalIntegra: YesNo;
    insercionCordonNormal: YesNo;
    camaraGastricaVisible: YesNo;
    vejigaUrinariaVisible: YesNo;
  };
  placenta: {
    liquidoAmniotico: NormalAbnormal;
    tamizajeVasaPrevia: string;
    longitudCervicalMm: string;
  };
  riesgoCromosomopatias: {
    basal: TrisomyRiskRow;
    basalTn: TrisomyRiskRow;
    basalTnEmergentes: TrisomyRiskRow;
    nivel: RiskLevel;
    comentario: string;
  };
  riesgoPreeclampsia: {
    preeclampsiaAntes34Sg: string;
    restriccionCrecimiento: string;
    partoPretermino: string;
    nivel: RiskLevel;
    comentario: string;
  };
};

export type EstructuralSegundoTrimestreData = {
  ultrasonidosPrevios: PriorUltrasoundRow[];
  presentacion: string;
  situacion: string;
  dorso: string;
  dbp: BiometricMeasure;
  cc: BiometricMeasure;
  ca: BiometricMeasure;
  lf: BiometricMeasure;
  cerebeloMm: string;
  pNucalMm: string;
  cMagnaMm: string;
  humero: BiometricMeasure;
  radio: BiometricMeasure;
  cubito: BiometricMeasure;
  tibia: BiometricMeasure;
  perone: BiometricMeasure;
  fetometriaPromedio: string;
  percentil: string;
  pesoFetalEstimadoGr: string;
  fpp: string;
  doppler: {
    promAUterinas: string;
    notchAUtDer: NotchStatus;
    notchAUtIzq: NotchStatus;
    acm: string;
    aUmb: string;
    flujoDiastolicoAusente: string;
    icp: string;
    istmoAortico: string;
    estadioIII: string;
    estadioIV: string;
    ductusVenoso: string;
    venaUmbilical: string;
    laminar: string;
  };
  cabeza: {
    integridadHuesosCraneo: YesNo;
    formaNormal: YesNo;
    lineaInterhemisfericaIntegra: YesNo;
    hemisferiosSimetricos: YesNo;
    cavumSeptumPellucidum: YesNo;
    comunicacionAstasAnteriores: YesNo;
    astasFrontalesSimetricas: YesNo;
    plexosCoroideosHomogeneos: YesNo;
    atriosVentricularesSimetricos: YesNo;
    atrioDerechoMm: string;
    atrioIzquierdoMm: string;
    presenciaCristalinos: YesNo;
    huesoNasalPresente: YesNo;
    huesoNasalMm: string;
    retrognatia: YesNo;
    labioSuperior: YesNo;
    paladarIntegro: YesNo;
  };
  columna: {
    cortesSagitalesPielIntegra: YesNo;
    identificaConoMedular: YesNo;
    integridadCuerposVertebrales: YesNo;
    signosIntracranealesTuboNeural: YesNo;
    describir: string;
  };
  torax: {
    pulmonesTamanoNormal: YesNo;
    lesionesOcupantesEspacio: YesNo;
    masaQuisticaSolida: YesNo;
    lhrOe: string;
  };
  corazon: {
    situs: string;
    apex: string;
    fcf: string;
    corte4Camaras: NormalAbnormal;
    concordanciaSegmentos: YesNo;
    contractibilidadCardiaca: string;
    tractoSalidaVI: OutflowStatus;
    tractoSalidaVD: OutflowStatus;
    corte3Vasos: string;
    corte3VasosTraquea: string;
    doppler: string;
  };
  abdomen: {
    paredAbdominalIntegra: YesNo;
    insercionCordonNormal: YesNo;
    presencia3Vasos: YesNo;
    arteriaUmbilicalUnica: YesNo;
    camaraGastricaVisible: YesNo;
    vejigaUrinariaVisible: YesNo;
    rinonesTamanoNormal: YesNo;
    presenciaHidronefrosis: YesNo;
    pelvisRenalDerechaMm: string;
    pelvisRenalIzquierdaMm: string;
  };
  hallazgosMiembros: string;
  placenta: {
    anterior: boolean;
    posterior: boolean;
    alta: boolean;
    baja: boolean;
    gradoGrannum: string;
    calcificacionesPatologicas: YesNo;
    areasInfartos: YesNo;
    hematomas: YesNo;
    liquidoAmniotico: NormalAbnormal;
    ilaCms: string;
    bolsonUnicoCms: string;
  };
  medicionCervical: {
    longitudCervicalMm: string;
    funneling: YesNo;
    funnelingPorcentaje: "<25%" | "25-50%" | ">50%" | "";
    forma: string;
    sludge: YesNo;
  };
  riesgoParto: {
    probPartoEspontaneo7a10Dias: string;
    probCesareaPostLaborEspontanea: string;
    probCesareaPostInduccion: string;
  };
};

export type TwinFetusData = {
  dbpMm: string;
  dbpSg: string;
  ccMm: string;
  ccSg: string;
  caMm: string;
  caSg: string;
  lfMm: string;
  lfSg: string;
  pesoFetalEstimadoGr: string;
  fetometriaPromedio: string;
  percentil: string;
  movCorporalesRespiratorios: string;
  fcf: string;
  estomagoYVejiga: string;
  ipArtUmbilical: string;
  presentacion: string;
  situacion: string;
  posicion: string;
  placenta: string;
  liquidoAmnioticoCualitativo: string;
  bolsilloUnico: string;
};

export type UsgGemelarData = {
  sgPorFur: string;
  sgPorUltrasonido: string;
  gestas: string;
  partos: string;
  cesareas: string;
  abortos: string;
  tecnica: string;
  fetoA: TwinFetusData;
  fetoB: TwinFetusData;
  diferenciaPesoPorcentaje: string;
  longitudCervical: string;
  conclusion: string;
};

export type ColposcopiaData = {
  satisfactoria: string;
  idxColp: string;
  ssnResumen: string;
  ivaaResultado: string;
  lugolResumen: string;
  hallazgosSsn: string;
  hallazgosIvaa: string;
  hallazgosLugol: string;
  conclusion: string;
};

export type ReportBundleState = {
  header: StudyHeaderData;
  "usg-pelvico": UsgPelvicoData;
  "usg-obstetrico-temprano": UsgObstetricoTempranoData;
  "usg-obstetrico": UsgObstetricoData;
  "us-primer-trimestre": UsPrimerTrimestreData;
  "estructural-segundo-trimestre": EstructuralSegundoTrimestreData;
  "usg-gemelar": UsgGemelarData;
  colposcopia: ColposcopiaData;
};

export type ReportTemplateMeta = {
  id: ReportType;
  title: string;
  pdfTitle: string;
  category: "Ultrasonido" | "Procedimiento";
  description: string;
};

export type ConsultaResumenMedicamento = {
  medicamento: string;
  dosis: string;
  via: string;
  frecuencia: string;
  duracionTexto: string;
};

/** Datos de la consulta médica que se imprimen en la portada del PDF "General". */
export type ConsultaResumenData = {
  fecha: string;
  presionSistolica: number | null;
  presionDiastolica: number | null;
  pesoKg: number | null;
  tallaCm: number | null;
  imc: number | null;
  motivoConsulta: string;
  padecimientoActual: string | null;
  hallazgosMamas: string | null;
  hallazgosCervixGenitales: string | null;
  hallazgosTactoBimanual: string | null;
  ultrasonidoEndometrioMm: number | null;
  ultrasonidoOvarioDerecho: string | null;
  ultrasonidoOvarioIzquierdo: string | null;
  ultrasonidoSacoGestacionalEmbrion: string | null;
  diagnosticoCie: string | null;
  diagnosticoDescripcion: string | null;
  estudiosSolicitados: string | null;
  indicacionesProximaCita: string | null;
  medicamentos: ConsultaResumenMedicamento[];
};
