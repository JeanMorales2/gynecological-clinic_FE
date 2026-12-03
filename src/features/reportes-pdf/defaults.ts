import type {
  ColposcopiaData,
  EstructuralSegundoTrimestreData,
  ReportBundleState,
  ReportTemplateMeta,
  StudyHeaderData,
  TwinFetusData,
  UsgGemelarData,
  UsgObstetricoData,
  UsgObstetricoTempranoData,
  UsgPelvicoData,
  UsPrimerTrimestreData,
} from "./types";

export const REPORT_TEMPLATES: ReportTemplateMeta[] = [
  {
    id: "usg-pelvico",
    title: "USG Pélvico",
    pdfTitle: "ULTRASONIDO PÉLVICO",
    category: "Ultrasonido",
    description: "Evaluación de útero, endometrio, ovarios y cavidad pélvica en modo B.",
  },
  {
    id: "usg-obstetrico-temprano",
    title: "USG Obstétrico Temprano",
    pdfTitle: "ULTRASONIDO OBSTÉTRICO TEMPRANO",
    category: "Ultrasonido",
    description: "Saco gestacional, embrión, LCC, actividad cardíaca y saco vitelino.",
  },
  {
    id: "usg-obstetrico",
    title: "USG Obstétrico",
    pdfTitle: "ULTRASONIDO OBSTÉTRICO",
    category: "Ultrasonido",
    description: "Biometría fetal, perfil fetal, placenta, líquido amniótico y Doppler.",
  },
  {
    id: "us-primer-trimestre",
    title: "US Primer Trimestre",
    pdfTitle: "ULTRASONIDO DE PRIMER TRIMESTRE",
    category: "Ultrasonido",
    description: "Tamizaje genético 11-14 SG, Doppler, anatomía temprana y cálculo de riesgos.",
  },
  {
    id: "estructural-segundo-trimestre",
    title: "Estructural Segundo Trimestre",
    pdfTitle: "ULTRASONIDO ESTRUCTURAL DEL SEGUNDO TRIMESTRE",
    category: "Ultrasonido",
    description: "Evaluación anatómica detallada, biometría ósea, ecocardiografía y Doppler.",
  },
  {
    id: "usg-gemelar",
    title: "USG Gemelar",
    pdfTitle: "ULTRASONIDO OBSTÉTRICO GEMELAR",
    category: "Ultrasonido",
    description: "Biometría comparativa Feto A / Feto B, discordancia de peso y cérvix.",
  },
  {
    id: "colposcopia",
    title: "Colposcopia",
    pdfTitle: "INFORME DE COLPOSCOPIA",
    category: "Procedimiento",
    description: "Evaluación cervical con SSN 0.9%, ácido acético (IVAA) y prueba de Lugol.",
  },
];

function todayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function createEmptyHeader(): StudyHeaderData {
  return {
    pacienteNombre: "",
    pacienteEdad: "",
    fechaEstudio: todayIso(),
    expediente: "",
    medicoRealiza: "Dra. María Isabela Pavón",
    medicoRefiere: "",
    fum: "",
    observacionesGenerales: "",
  };
}

export function createDefaultUsgPelvico(): UsgPelvicoData {
  return {
    via: "transvaginal",
    tecnicaIntro:
      "Se realiza ultrasonido pélvico en modo B y tiempo real con transductor de 5 MHz, por vía",
    uteroPosicion: "anteversión",
    uteroDescripcion:
      "de morfología, tamaño y ecogenicidad normal. No hay alteraciones miometriales.",
    uteroLongitudinalMm: "",
    uteroAnteroposteriorMm: "",
    uteroTransversoMm: "",
    endometrioCaracteristicas: "central, lineal, ecogénico",
    endometrioMm: "",
    ovariosNotaGeneral:
      "Ambos ovarios son de morfología y tamaño normal. No se observaron masas sólidas ni quísticas.",
    ovarioDerechoMm: "",
    ovarioDerechoVolMl: "",
    ovarioIzquierdoMm: "",
    ovarioIzquierdoVolMl: "",
    liquidoLibre: "No hay líquido libre en la cavidad pélvica.",
    conclusion: "",
  };
}

export function createDefaultUsgObstetricoTemprano(): UsgObstetricoTempranoData {
  return {
    tecnica: "Se realiza ultrasonido con transductor convexo.",
    uteroPosicion: "anteversión",
    uteroDescripcion:
      "aumentado de tamaño por la presencia de saco gestacional, de márgenes lisos, bien definidos, implantado en el fondo uterino, con buena reacción decidual",
    diametroMedioSacoMm: "",
    actividadCardiacaLpm: "",
    longitudCraneoColaMm: "",
    edadGestacionalSemanas: "",
    edadGestacionalDias: "",
    fpp: "",
    sacoVitelinoAspecto: "normal",
    sacoVitelinoMm: "",
    liquidoAmnioticoYCervix:
      "El líquido amniótico es de características normales. El cérvix está cerrado.",
    masasAnexiales: "No hay masas anexiales.",
    conclusion: "",
  };
}

export function createDefaultUsgObstetrico(): UsgObstetricoData {
  return {
    dbpMm: "",
    dbpSg: "",
    ccMm: "",
    ccSg: "",
    caMm: "",
    caSg: "",
    lfMm: "",
    lfSg: "",
    pesoFetalEstimadoGr: "",
    fetometriaPromedio: "",
    percentil: "",
    sexo: "No determinado",
    presentacion: "",
    situacion: "",
    posicion: "",
    movCorporalesRespiratorios: "adecuado",
    lateralidad: "levocardia",
    fcfLpm: "",
    camaraGastricaYVejiga: "presente insitu",
    rinones: "de aspecto normal",
    placenta: "",
    liquidoAmnioticoCualitativo: "",
    bolsilloUnico: "",
    ila: "",
    longitudCervical: "",
    doppler: [
      { estructura: "Aa. Uterinas (IP medio)", valorIp: "", resultado: "p 95" },
      { estructura: "ACM", valorIp: "", resultado: "p 5" },
      { estructura: "AU", valorIp: "", resultado: "p 95" },
      { estructura: "ICP", valorIp: "", resultado: "p 5" },
      { estructura: "Istmo Aórtico", valorIp: "", resultado: "p 5" },
      { estructura: "Ductus venoso", valorIp: "", resultado: "p 95" },
    ],
    conclusion: "",
  };
}

export function createDefaultUsPrimerTrimestre(): UsPrimerTrimestreData {
  return {
    ultrasonidosPrevios: [
      { id: "p1", fecha: "", sg: "", traspola: "", hallazgo: "" },
    ],
    presentacion: "",
    situacion: "",
    dorso: "",
    lcr: { medMm: "", sg: "" },
    dbp: { medMm: "", sg: "" },
    cc: { medMm: "", sg: "" },
    ca: { medMm: "", sg: "" },
    lf: { medMm: "", sg: "" },
    tn: { medMm: "", sg: "" },
    fetometriaPromedioLcr: "",
    fetometriaSg: "",
    fpp: "",
    promAUterinas: "",
    notchAUtDer: "",
    notchAUtIzq: "",
    ductusVenoso: "",
    cabeza: {
      integridadHuesosCraneo: "SI",
      formaNormal: "SI",
      astasFrontalesSimetricas: "SI",
      comunicacionAstasAnteriores: "SI",
      plexosCoroideosHomogeneos: "SI",
      huesoNasalPresente: "SI",
      huesoNasalMm: "",
    },
    columna: {
      cortesSagitalesPielIntegra: "SI",
      identificaConoMedular: "SI",
      integridadCuerposVertebrales: "SI",
      signosIntracranealesTuboNeural: "NO",
    },
    corazon: {
      fcf: "",
      corte4Camaras: "Normal",
      concordanciaSegmentos: "SI",
      regurgitacionTricuspidea: "NO",
    },
    abdomen: {
      paredAbdominalIntegra: "SI",
      insercionCordonNormal: "SI",
      camaraGastricaVisible: "SI",
      vejigaUrinariaVisible: "SI",
    },
    placenta: {
      liquidoAmniotico: "Normal",
      tamizajeVasaPrevia: "",
      longitudCervicalMm: "",
    },
    riesgoCromosomopatias: {
      basal: { t21: "", t18: "", t13: "" },
      basalTn: { t21: "", t18: "", t13: "" },
      basalTnEmergentes: { t21: "", t18: "", t13: "" },
      nivel: "",
      comentario: "",
    },
    riesgoPreeclampsia: {
      preeclampsiaAntes34Sg: "",
      restriccionCrecimiento: "",
      partoPretermino: "",
      nivel: "",
      comentario: "",
    },
  };
}

export function createDefaultEstructuralSegundoTrimestre(): EstructuralSegundoTrimestreData {
  return {
    ultrasonidosPrevios: [
      { id: "e1", fecha: "", sg: "", traspola: "", hallazgo: "" },
    ],
    presentacion: "",
    situacion: "",
    dorso: "",
    dbp: { medMm: "", sg: "" },
    cc: { medMm: "", sg: "" },
    ca: { medMm: "", sg: "" },
    lf: { medMm: "", sg: "" },
    cerebeloMm: "",
    pNucalMm: "",
    cMagnaMm: "",
    humero: { medMm: "", sg: "" },
    radio: { medMm: "", sg: "" },
    cubito: { medMm: "", sg: "" },
    tibia: { medMm: "", sg: "" },
    perone: { medMm: "", sg: "" },
    fetometriaPromedio: "",
    percentil: "",
    pesoFetalEstimadoGr: "",
    fpp: "",
    doppler: {
      promAUterinas: "",
      notchAUtDer: "",
      notchAUtIzq: "",
      acm: "",
      aUmb: "",
      flujoDiastolicoAusente: "",
      icp: "",
      istmoAortico: "",
      estadioIII: "",
      estadioIV: "",
      ductusVenoso: "",
      venaUmbilical: "",
      laminar: "",
    },
    cabeza: {
      integridadHuesosCraneo: "SI",
      formaNormal: "SI",
      lineaInterhemisfericaIntegra: "SI",
      hemisferiosSimetricos: "SI",
      cavumSeptumPellucidum: "SI",
      comunicacionAstasAnteriores: "SI",
      astasFrontalesSimetricas: "SI",
      plexosCoroideosHomogeneos: "SI",
      atriosVentricularesSimetricos: "SI",
      atrioDerechoMm: "",
      atrioIzquierdoMm: "",
      presenciaCristalinos: "SI",
      huesoNasalPresente: "SI",
      huesoNasalMm: "",
      retrognatia: "NO",
      labioSuperior: "SI",
      paladarIntegro: "SI",
    },
    columna: {
      cortesSagitalesPielIntegra: "SI",
      identificaConoMedular: "SI",
      integridadCuerposVertebrales: "SI",
      signosIntracranealesTuboNeural: "NO",
      describir: "",
    },
    torax: {
      pulmonesTamanoNormal: "SI",
      lesionesOcupantesEspacio: "NO",
      masaQuisticaSolida: "NO",
      lhrOe: "",
    },
    corazon: {
      situs: "",
      apex: "",
      fcf: "",
      corte4Camaras: "Normal",
      concordanciaSegmentos: "SI",
      contractibilidadCardiaca: "",
      tractoSalidaVI: "Normal",
      tractoSalidaVD: "Normal",
      corte3Vasos: "",
      corte3VasosTraquea: "",
      doppler: "",
    },
    abdomen: {
      paredAbdominalIntegra: "SI",
      insercionCordonNormal: "SI",
      presencia3Vasos: "SI",
      arteriaUmbilicalUnica: "NO",
      camaraGastricaVisible: "SI",
      vejigaUrinariaVisible: "SI",
      rinonesTamanoNormal: "SI",
      presenciaHidronefrosis: "NO",
      pelvisRenalDerechaMm: "",
      pelvisRenalIzquierdaMm: "",
    },
    hallazgosMiembros: "",
    placenta: {
      anterior: false,
      posterior: false,
      alta: false,
      baja: false,
      gradoGrannum: "",
      calcificacionesPatologicas: "NO",
      areasInfartos: "NO",
      hematomas: "NO",
      liquidoAmniotico: "Normal",
      ilaCms: "",
      bolsonUnicoCms: "",
    },
    medicionCervical: {
      longitudCervicalMm: "",
      funneling: "NO",
      funnelingPorcentaje: "",
      forma: "",
      sludge: "NO",
    },
    riesgoParto: {
      probPartoEspontaneo7a10Dias: "",
      probCesareaPostLaborEspontanea: "",
      probCesareaPostInduccion: "",
    },
  };
}

export function createEmptyTwinFetus(): TwinFetusData {
  return {
    dbpMm: "",
    dbpSg: "",
    ccMm: "",
    ccSg: "",
    caMm: "",
    caSg: "",
    lfMm: "",
    lfSg: "",
    pesoFetalEstimadoGr: "",
    fetometriaPromedio: "",
    percentil: "",
    movCorporalesRespiratorios: "adecuados",
    fcf: "",
    estomagoYVejiga: "presentes",
    ipArtUmbilical: "",
    presentacion: "",
    situacion: "",
    posicion: "",
    placenta: "",
    liquidoAmnioticoCualitativo: "normal",
    bolsilloUnico: "",
  };
}

export function createDefaultUsgGemelar(): UsgGemelarData {
  return {
    sgPorFur: "",
    sgPorUltrasonido: "",
    gestas: "",
    partos: "",
    cesareas: "",
    abortos: "",
    tecnica: "Se realiza ultrasonido en tiempo real, modo B",
    fetoA: createEmptyTwinFetus(),
    fetoB: createEmptyTwinFetus(),
    diferenciaPesoPorcentaje: "",
    longitudCervical: "",
    conclusion: "",
  };
}

export function createDefaultColposcopia(): ColposcopiaData {
  return {
    satisfactoria: "ZT1",
    idxColp: "LIE-BG",
    ssnResumen: "Sin lesiones endofíticas/exofíticas",
    ivaaResultado: "(+)",
    lugolResumen: "Yodonegativa",
    hallazgosSsn:
      "Se coloca espéculo, se limpia cérvix con SSN, no se evidencia lesiones endofíticas o exofíticas, con vasos atípicos, con luz normal y luz verde a las 6 y 12 horario.",
    hallazgosIvaa:
      "Se aplica ácido acético al 5% observando epitelio acetoblanco a las 12 y 6 horario.",
    hallazgosLugol:
      "Lesión yodonegativa en iguales horarios y dispersa hacia unión escamocolumnar original de donde se toma biopsia.",
    conclusion: "",
  };
}

export function createDefaultReportBundle(): ReportBundleState {
  return {
    header: createEmptyHeader(),
    "usg-pelvico": createDefaultUsgPelvico(),
    "usg-obstetrico-temprano": createDefaultUsgObstetricoTemprano(),
    "usg-obstetrico": createDefaultUsgObstetrico(),
    "us-primer-trimestre": createDefaultUsPrimerTrimestre(),
    "estructural-segundo-trimestre": createDefaultEstructuralSegundoTrimestre(),
    "usg-gemelar": createDefaultUsgGemelar(),
    colposcopia: createDefaultColposcopia(),
  };
}
