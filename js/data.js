/* ==========================================================================
   CAPA DE DATOS (mock) - persistida en localStorage
   En producción esto se reemplaza por llamadas al backend (Node/Express).
   ========================================================================== */
(function () {
  const KEY = 'tw_db_v3';

  const TIPOS = ['Constancia', 'Certificado', 'Carné', 'Solicitud'];
  const MODELOS = ['constancia', 'certificado', 'carne', 'oficio'];
  const ESTADOS = ['Pendiente de pago', 'En revisión', 'Observado', 'Aprobado', 'Rechazado', 'Emitido'];

  // Generador de padrón ampliado de estudiantes aptos (36 alumnos adicionales distribuidos en 5 programas)
  function buildExtraCertStudents() {
    const CURSOS_MOD = {
      'CP-ISI-01': ['IG7062', 'IS6032', 'IS6051', 'IS6053', 'IS6066'],
      'CP-ISI-02': ['IS6041', 'IS6074', 'IS6081', 'IS6065', 'IS6071'],
      'CP-ISI-03': ['IS6052', 'IS6063', 'IS6064', 'IS6077', 'IS6082'],
      'CP-ISI-04': ['IS6054', 'IS6061', 'IS6073', 'IS6085', 'IS6093'],
      'CP-IND-01': ['IN5011', 'IN5024', 'IN5032', 'IN5040'],
      'CP-IND-02': ['IN6012', 'IN6025', 'IN6038', 'IN6044'],
      'CP-ADNI-01': ['AN4011', 'AN5022', 'AN6031', 'AN6039'],
      'CP-ADNI-02': ['AN7014', 'AN7026', 'AN8033', 'AN8042'],
      'CP-CON-01': ['CO4011', 'CO5022', 'CO6031', 'CO6040'],
      'CP-CON-02': ['CO7012', 'CO7024', 'CO8035', 'CO8046'],
      'CP-DER-01': ['DE4015', 'DE5024', 'DE6032', 'DE6041'],
      'CP-DER-02': ['DE7011', 'DE7028', 'DE8034', 'DE8045']
    };

    const PROG_META = {
      'PROG-ISI': { nombre: 'Ingeniería de Sistemas e Informática', cp: '59', cs: '2120' },
      'PROG-IND': { nombre: 'Ingeniería Industrial y de Gestión Empresarial', cp: '68', cs: '2121' },
      'PROG-ADNI': { nombre: 'Administración y Negocios Internacionales', cp: '1', cs: '2118' },
      'PROG-CON': { nombre: 'Contabilidad y Auditoría', cp: '44', cs: '2119' },
      'PROG-DER': { nombre: 'Derecho y Ciencia Política', cp: '65', cs: '2115' }
    };

    const roster = [
      // Ingeniería de Sistemas e Informática (12 alumnos adicionales)
      ['2021105011', 'ALVARADO CHÁVEZ, Luis Miguel', 'PROG-ISI', 'Presencial', 8, ['CP-ISI-01', 'CP-ISI-02', 'CP-ISI-03']],
      ['2021105024', 'BENITES QUISPE, Fiorella Sofía', 'PROG-ISI', 'Presencial', 7, ['CP-ISI-01', 'CP-ISI-02']],
      ['2021205038', 'CÁCERES LOZANO, Martín Alonso', 'PROG-ISI', 'Semipresencial', 9, ['CP-ISI-01', 'CP-ISI-02', 'CP-ISI-04']],
      ['2022105045', 'DÍAZ PALOMINO, Carla Xiomara', 'PROG-ISI', 'Presencial', 6, ['CP-ISI-01']],
      ['2021105059', 'ESPINOZA HUERTA, Renato Gabriel', 'PROG-ISI', 'Presencial', 8, ['CP-ISI-02', 'CP-ISI-03']],
      ['2022105062', 'FLORES SAAVEDRA, Gianella Milagros', 'PROG-ISI', 'Semipresencial', 7, ['CP-ISI-01', 'CP-ISI-02']],
      ['2020205074', 'GUTIÉRREZ MORALES, Piero Alejandro', 'PROG-ISI', 'Presencial', 9, ['CP-ISI-03', 'CP-ISI-04']],
      ['2022105081', 'HERRERA CÁRDENAS, Valeria Nicole', 'PROG-ISI', 'Presencial', 6, ['CP-ISI-01']],
      ['2021105093', 'JIMÉNEZ VARGAS, Daniel Eduardo', 'PROG-ISI', 'Semipresencial', 8, ['CP-ISI-01', 'CP-ISI-03']],
      ['2021205107', 'LUNA SALAZAR, Estefanía Belén', 'PROG-ISI', 'Presencial', 7, ['CP-ISI-02']],
      ['2020105118', 'MEDINA TORRES, Christian Jesús', 'PROG-ISI', 'Presencial', 9, ['CP-ISI-01', 'CP-ISI-04']],
      ['2022105129', 'NAVARRO PEÑA, Ariana Lucero', 'PROG-ISI', 'Semipresencial', 6, ['CP-ISI-01']],
      // Ingeniería Industrial y de Gestión Empresarial (8 alumnos adicionales)
      ['2021106012', 'OLIVARES RAMOS, César Augusto', 'PROG-IND', 'Presencial', 8, ['CP-IND-01', 'CP-IND-02']],
      ['2021206025', 'PERALTA GÓMEZ, Daniela Carolina', 'PROG-IND', 'Semipresencial', 8, ['CP-IND-01', 'CP-IND-02']],
      ['2022106033', 'QUINTANA REYES, Jorge Andrés', 'PROG-IND', 'Presencial', 7, ['CP-IND-01']],
      ['2021106047', 'RODRÍGUEZ CAMPOS, Kiara Alejandra', 'PROG-IND', 'Presencial', 8, ['CP-IND-01', 'CP-IND-02']],
      ['2022106054', 'SÁNCHEZ GUERRERO, Bruno Matías', 'PROG-IND', 'Semipresencial', 6, ['CP-IND-01']],
      ['2021206068', 'TAPIA MENDOZA, Brenda Lucía', 'PROG-IND', 'Presencial', 8, ['CP-IND-02']],
      ['2022106071', 'URIBE CASTRO, Gonzalo Fabrizio', 'PROG-IND', 'Presencial', 7, ['CP-IND-01']],
      ['2021106086', 'VEGA ZAMBRANO, Romina Isabel', 'PROG-IND', 'Semipresencial', 8, ['CP-IND-01', 'CP-IND-02']],
      // Administración y Negocios Internacionales (6 alumnos adicionales)
      ['2021107015', 'AGUILAR CÓRDOVA, Nathaly Beatriz', 'PROG-ADNI', 'Presencial', 8, ['CP-ADNI-01', 'CP-ADNI-02']],
      ['2022107028', 'BRAVO PACHECO, Sebastián Enrique', 'PROG-ADNI', 'Semipresencial', 7, ['CP-ADNI-01']],
      ['2021207034', 'CARRILLO MONTES, Claudia Patricia', 'PROG-ADNI', 'Presencial', 8, ['CP-ADNI-01', 'CP-ADNI-02']],
      ['2022107049', 'DELGADO RÍOS, Joaquín Fernando', 'PROG-ADNI', 'Presencial', 6, ['CP-ADNI-01']],
      ['2021107053', 'ESTEBAN VÁSQUEZ, Melissa Fernanda', 'PROG-ADNI', 'Semipresencial', 8, ['CP-ADNI-01', 'CP-ADNI-02']],
      ['2022107067', 'FUENTES SOTO, Mauricio Adrián', 'PROG-ADNI', 'Presencial', 7, ['CP-ADNI-01']],
      // Contabilidad y Auditoría (5 alumnos)
      ['2021108014', 'GALINDO PAREDES, Leslie Marisol', 'PROG-CON', 'Presencial', 8, ['CP-CON-01', 'CP-CON-02']],
      ['2022108027', 'HUAMANI ROJAS, Kevin Alexander', 'PROG-CON', 'Semipresencial', 7, ['CP-CON-01']],
      ['2021208039', 'IBÁÑEZ CRUZ, Ximena Gabriela', 'PROG-CON', 'Presencial', 8, ['CP-CON-01', 'CP-CON-02']],
      ['2022108042', 'LEÓN ARROYO, Franco Antonio', 'PROG-CON', 'Presencial', 6, ['CP-CON-01']],
      ['2021108056', 'MORENO VILLANUEVA, Gabriela Estefanía', 'PROG-CON', 'Semipresencial', 8, ['CP-CON-02']],
      // Derecho y Ciencia Política (5 alumnos)
      ['2021109018', 'NÚÑEZ SALINAS, Álvaro Sebastián', 'PROG-DER', 'Presencial', 8, ['CP-DER-01', 'CP-DER-02']],
      ['2022109023', 'ORTIZ CABRERA, Camila Victoria', 'PROG-DER', 'Semipresencial', 7, ['CP-DER-01']],
      ['2021209035', 'PAZ HURTADO, Mariana Alejandra', 'PROG-DER', 'Presencial', 8, ['CP-DER-01', 'CP-DER-02']],
      ['2022109041', 'QUISPEALAYA MIRANDA, Sergio Rodrigo', 'PROG-DER', 'Presencial', 6, ['CP-DER-01']],
      ['2021109052', 'RIVAS ALARCÓN, Sofía Alessandra', 'PROG-DER', 'Semipresencial', 8, ['CP-DER-01', 'CP-DER-02']]
    ];

    return roster.map((row, idx) => {
      const [codigo, nombre, progId, modalidad, ciclo, mods] = row;
      const meta = PROG_META[progId];
      const historialCursos = {};
      let sumNotas = 0;
      let countNotas = 0;
      mods.forEach((mId, mIdx) => {
        (CURSOS_MOD[mId] || []).forEach((codCur, cIdx) => {
          const nota = 15 + ((idx + mIdx + cIdx) % 4);
          historialCursos[codCur] = {
            codigo: codCur,
            nombre: codCur,
            ciclo: Math.max(3, ciclo - 1),
            creditaje: 4,
            tipo: 'O',
            nota,
            estado: 'Aprobado'
          };
          sumNotas += nota;
          countNotas += 1;
        });
      });
      const promedio = countNotas ? Number((sumNotas / countNotas).toFixed(1)) : 16.0;
      return {
        id: 'U-ALU-MAS-' + String(idx + 1).padStart(2, '0'),
        rol: 'alumno',
        nombre,
        codigo,
        email: `a${codigo}@uwiener.edu.pe`,
        dni: String(72100000 + idx * 1371),
        telefono: '9' + String(40000000 + idx * 123456).slice(0, 8),
        celular: '519' + String(40000000 + idx * 123456).slice(0, 8),
        institucion: 'Universidad Privada Norbert Wiener',
        carreras: [meta.nombre],
        estado: 'activo',
        perfil: {
          nivel: 'pregrado',
          programa: meta.nombre,
          modalidad,
          codigoPresencial: meta.cp,
          codigoSemipresencial: meta.cs,
          ciclo,
          creditos: ciclo * 21,
          tercioSuperior: promedio >= 16.5,
          quintoSuperior: promedio >= 17.2,
          promedio,
          deuda: 0.00,
          detalleDeuda: null
        },
        historialCursos
      };
    });
  }

  function seed() {
    return {
      // ---- Catálogo de trámites configurables ----
      tramites: [
        {
          id: 'T-001', nombre: 'BECA IMPULSA 30%', tipo: 'Solicitud', modelo: 'oficio',
          descripcion: 'DESCRIPCIÓN:\n\nAplica a estudiantes de pregrado regular que acrediten excelencia académica y solvencia según las bases del programa institucional Impulsa.',
          costo: 0.00, conceptoCodigo: '00000000', conceptoServicio: 'BECA IMPULSA 30% / COSTO CERO',
          tiempoVigenciaHrs: 48, plazoRecojoDias: 3, observacion: '', tipoActivacion: 'Permanente',
          envioCorreo: true, activo: true, fechaRegistro: '2026-07-19',
          pagoMomento: 'despues', requiereAprobacion: true, diasEntrega: 3, area: 'Retención y Fidelización',
          intenciones: ["beca"],
          requiereAdjunto: true,
          requisitos: [
            { id: 'REQ-001', titulo: 'Certificado de voluntariado', adjuntarArchivo: true, activo: true, orden: 1 },
            { id: 'REQ-002', titulo: 'DNI del paciente / solicitante', adjuntarArchivo: true, activo: true, orden: 2 }
          ],
          proceso: [
            { id: 'P-1', orden: 1, area: 'Registros Académicos', descripcion: 'revisa las notas', observacion: '', duracionDias: 2, activo: true },
            { id: 'P-2', orden: 2, area: 'Retención y Fidelización', descripcion: 'evaluación de condiciones socioeconómicas', observacion: '', duracionDias: 3, activo: true },
            { id: 'P-3', orden: 3, area: 'Soluciones Financieras', descripcion: 'aplicar descuento en el sistema', observacion: '', duracionDias: 1, activo: true }
          ],
          cronogramas: [
            { id: 'CR-01', grado: 'Pregrado', modalidad: 'Modalidad Ordinaria', facultad: 'Todas', carrera: 'Todas', periodo: '2026-1', fechaInicio: '2026-10-01', fechaFin: '2026-11-01', activo: true }
          ],
          audiencia: { niveles: ['pregrado'], ciclos: [], minCreditos: 0, tercioSuperior: false, quintoSuperior: false, promedioMin: 0 }
        },
        {
          id: 'T-002', nombre: 'BECA IMPULSA 35%', tipo: 'Solicitud', modelo: 'oficio',
          descripcion: 'DESCRIPCIÓN:\n\nAplica a estudiantes con rendimiento destacado en situación de vulnerabilidad evaluada por Bienestar y Retención.',
          costo: 0.00, conceptoCodigo: '00000000', conceptoServicio: 'BECA IMPULSA 35% / COSTO CERO',
          tiempoVigenciaHrs: 48, plazoRecojoDias: 3, observacion: '', tipoActivacion: 'Permanente',
          envioCorreo: true, activo: true, fechaRegistro: '2026-07-19',
          pagoMomento: 'despues', requiereAprobacion: true, diasEntrega: 3, area: 'Retención y Fidelización',
          intenciones: ["beca"],
          requiereAdjunto: true,
          requisitos: [
            { id: 'REQ-002', titulo: 'DNI del paciente / solicitante', adjuntarArchivo: true, activo: true, orden: 1 }
          ],
          proceso: [
            { id: 'P-1', orden: 1, area: 'Registros Académicos', descripcion: 'Validación de récord de notas', observacion: '', duracionDias: 2, activo: true },
            { id: 'P-2', orden: 2, area: 'Retención y Fidelización', descripcion: 'Evaluación de informe social', observacion: '', duracionDias: 2, activo: true }
          ],
          cronogramas: [
            { id: 'CR-02', grado: 'Pregrado', modalidad: 'Modalidad Ordinaria', facultad: 'Todas', carrera: 'Todas', periodo: '2026-1', fechaInicio: '2026-10-01', fechaFin: '2026-11-01', activo: true }
          ],
          audiencia: { niveles: ['pregrado'], ciclos: [], minCreditos: 0, tercioSuperior: false, quintoSuperior: false, promedioMin: 0 }
        },
        {
          id: 'T-003', nombre: 'CAMBIO DE MODALIDAD DE ESTUDIOS A DISTANCIA - POSGRADO', tipo: 'Solicitud', modelo: 'oficio',
          descripcion: 'Procedimiento para traslado interno de modalidad presencial/semipresencial a modalidad a distancia en programas de maestría y posgrado.',
          costo: 0.00, conceptoCodigo: '51040402', conceptoServicio: 'ADECUACIÓN POSGRADO',
          tiempoVigenciaHrs: 72, plazoRecojoDias: 5, observacion: '', tipoActivacion: 'Cronograma',
          envioCorreo: true, activo: true, fechaRegistro: '2023-03-19',
          pagoMomento: 'despues', requiereAprobacion: true, diasEntrega: 5, area: 'Registros Académicos',
          intenciones: ["otros","matricula"],
          requiereAdjunto: false,
          proceso: [
            { id: 'P-1', orden: 1, area: 'Registros Académicos', descripcion: 'Validación de plan curricular posgrado', observacion: '', duracionDias: 2, activo: true }
          ],
          cronogramas: [
            { id: 'CR-03', grado: 'Posgrado', modalidad: 'Maestría A Distancia', facultad: 'Todas', carrera: 'Todas', periodo: '2026-2', fechaInicio: '2026-08-01', fechaFin: '2026-09-15', activo: true }
          ],
          audiencia: { niveles: ['postgrado'], ciclos: [], minCreditos: 0, tercioSuperior: false, quintoSuperior: false, promedioMin: 0 }
        },
        {
          id: 'T-004', nombre: 'Cambio de modalidad Presencial a Semi-presencial', tipo: 'Solicitud', modelo: 'oficio',
          descripcion: 'Procedimiento de traslado interno a programas en modalidad semipresencial de pregrado según disponibilidad de vacantes curriculares.',
          costo: 0.00, conceptoCodigo: '03030104', conceptoServicio: 'ADECUACION CURRICULAR - PREGRADO',
          tiempoVigenciaHrs: 72, plazoRecojoDias: 0, observacion: '', tipoActivacion: 'Permanente',
          envioCorreo: true, activo: true, fechaRegistro: '2023-07-18',
          pagoMomento: 'despues', requiereAprobacion: false, diasEntrega: 0, area: 'Registros Académicos',
          intenciones: ["otros","matricula"],
          requiereAdjunto: false,
          proceso: [
            { id: 'P-1', orden: 1, area: 'Registros Académicos', descripcion: 'Consentimiento digital y aprobación automática', observacion: '', duracionDias: 0, activo: true }
          ],
          cronogramas: [
            { id: 'CR-04', grado: 'Pregrado', modalidad: 'Modalidad Semipresencial', facultad: 'Todas', carrera: 'Todas', periodo: '2026-2', fechaInicio: '2026-08-01', fechaFin: '2026-09-15', activo: true }
          ],
          audiencia: { niveles: ['pregrado'], ciclos: [], minCreditos: 0, tercioSuperior: false, quintoSuperior: false, promedioMin: 0 }
        },
        {
          id: 'T-005', nombre: 'CAMBIO DE MODALIDAD DE ESTUDIOS A PRESENCIAL - SEGUNDA ESPECIALIDAD', tipo: 'Solicitud', modelo: 'oficio',
          descripcion: 'Trámite de adecuación y cambio de modalidad para estudiantes de programas de segunda especialidad profesional.',
          costo: 0.00, conceptoCodigo: '03070322', conceptoServicio: 'ADECUACION CURRICULAR - SEGUNDA ESPECIALIDAD',
          tiempoVigenciaHrs: 72, plazoRecojoDias: 5, observacion: '', tipoActivacion: 'Cronograma',
          envioCorreo: true, activo: true, fechaRegistro: '2023-09-20',
          pagoMomento: 'despues', requiereAprobacion: true, diasEntrega: 5, area: 'Registros Académicos',
          intenciones: ["otros","matricula"],
          requiereAdjunto: false,
          proceso: [
            { id: 'P-1', orden: 1, area: 'Registros Académicos', descripcion: 'Validación académica', observacion: '', duracionDias: 2, activo: true }
          ],
          cronogramas: [
            { id: 'CR-05', grado: 'Segunda Especialidad', modalidad: 'Presencial', facultad: 'Todas', carrera: 'Todas', periodo: '2026-2', fechaInicio: '2026-08-01', fechaFin: '2026-09-20', activo: true }
          ],
          audiencia: { niveles: ['postgrado'], ciclos: [], minCreditos: 0, tercioSuperior: false, quintoSuperior: false, promedioMin: 0 }
        },
        {
          id: 'T-006', nombre: 'Constancia de Matrícula', tipo: 'Constancia', modelo: 'constancia',
          descripcion: 'Acredita tu condición de matrícula vigente en el periodo académico regular actual.',
          costo: 25.00, conceptoCodigo: '01010025', conceptoServicio: 'CONSTANCIA DE MATRÍCULA',
          tiempoVigenciaHrs: 48, plazoRecojoDias: 2, observacion: 'Emisión con firma digital.', tipoActivacion: 'Permanente',
          envioCorreo: true, activo: true, fechaRegistro: '2022-06-10',
          pagoMomento: 'antes', requiereAprobacion: true, diasEntrega: 2, area: 'Registros Académicos',
          intenciones: ["otros","matricula","practicas"],
          requiereAdjunto: false,
          proceso: [
            { id: 'P-1', orden: 1, area: 'Registros Académicos', descripcion: 'Validación de matrícula y asignaturas registradas', observacion: '', duracionDias: 1, activo: true },
            { id: 'P-2', orden: 2, area: 'Soluciones Financieras', descripcion: 'Validación de pago en caja Niubiz', observacion: '', duracionDias: 1, activo: true }
          ],
          cronogramas: [],
          audiencia: { niveles: ['pregrado'], ciclos: [], minCreditos: 0, tercioSuperior: false, quintoSuperior: false, promedioMin: 0 }
        },
        {
          id: 'T-007', nombre: 'Constancia de Tercio Superior', tipo: 'Constancia', modelo: 'constancia',
          descripcion: 'Acredita tu pertenencia al tercio superior de tu promoción o carrera académica.',
          costo: 40.00, conceptoCodigo: '01010040', conceptoServicio: 'CONSTANCIA DE TERCIO SUPERIOR',
          tiempoVigenciaHrs: 72, plazoRecojoDias: 3, observacion: '', tipoActivacion: 'Permanente',
          envioCorreo: true, activo: true, fechaRegistro: '2022-06-10',
          pagoMomento: 'antes', requiereAprobacion: true, diasEntrega: 3, area: 'Registros Académicos',
          intenciones: ["beca","practicas","otros"],
          requiereAdjunto: false,
          cronogramas: [],
          audiencia: { niveles: ['pregrado'], ciclos: [], minCreditos: 0, tercioSuperior: true, quintoSuperior: false, promedioMin: 0 }
        },
        {
          id: 'T-008', nombre: 'Certificado de Estudios', tipo: 'Certificado', modelo: 'certificado',
          descripcion: 'Certificado oficial con el detalle de asignaturas, calificaciones y créditos cursados.',
          costo: 120.00, conceptoCodigo: '01010120', conceptoServicio: 'CERTIFICADO DE ESTUDIOS',
          tiempoVigenciaHrs: 120, plazoRecojoDias: 7, observacion: 'Requiere DNI legible escaneado.', tipoActivacion: 'Permanente',
          envioCorreo: true, activo: true, fechaRegistro: '2022-05-15',
          pagoMomento: 'antes', requiereAprobacion: true, diasEntrega: 7, area: 'Grados y Títulos',
          intenciones: ["grado","certificaciones","otros"],
          requiereAdjunto: true,
          requisitos: [
            { id: 'REQ-002', titulo: 'Documento de Identidad Vigente (DNI / CE)', condiciones: 'Copia nítida y legible por ambas caras del DNI o Carné de Extranjería vigente en un solo archivo PDF o JPG. Peso máximo: 5 MB.', adjuntarArchivo: true, activo: true, orden: 1 },
            { id: 'REQ-005', titulo: 'Constancia de no adeudo institucional', condiciones: 'Constancia expedida por Soluciones Financieras o declaración jurada de no adeudo administrativo ni arancelario. Formato PDF, máx. 5 MB.', adjuntarArchivo: true, activo: true, orden: 2 }
          ],
          proceso: [
            { id: 'P-1', orden: 1, area: 'Registros Académicos', descripcion: 'Cierre y consolidación de actas oficiales', observacion: '', duracionDias: 3, activo: true },
            { id: 'P-2', orden: 2, area: 'Grados y Títulos', descripcion: 'Emisión e impresión en papel membretado', observacion: '', duracionDias: 4, activo: true }
          ],
          cronogramas: [],
          audiencia: { niveles: ['pregrado'], ciclos: [], minCreditos: 100, tercioSuperior: false, quintoSuperior: false, promedioMin: 0 }
        },
        {
          id: 'T-009', nombre: 'Carné Universitario (Duplicado)', tipo: 'Carné', modelo: 'carne',
          descripcion: 'Reposición oficial del carné universitario por extravío, robo o deterioro.',
          costo: 35.00, conceptoCodigo: '01010035', conceptoServicio: 'CARNÉ UNIVERSITARIO (DUPLICADO)',
          tiempoVigenciaHrs: 240, plazoRecojoDias: 10, observacion: 'Trámite SUNEDU', tipoActivacion: 'Permanente',
          envioCorreo: true, activo: true, fechaRegistro: '2022-07-01',
          pagoMomento: 'antes', requiereAprobacion: false, diasEntrega: 10, area: 'Dirección de Bienestar Universitario',
          intenciones: ["carne"],
          requiereAdjunto: true,
          requisitos: [
            { id: 'REQ-003', titulo: 'Fotografía formal tamaño pasaporte', condiciones: 'Fotografía a color, tamaño pasaporte (35 x 45 mm), fondo blanco liso e iluminación uniforme, vestimenta formal (camisa/blusa), sin lentes oscuros o monturas gruesas, sin gorra ni piercings, ángulo frontal y nítido, tomada en los últimos 3 meses. Formato JPG o PNG (máx. 2 MB).', adjuntarArchivo: true, activo: true, orden: 1 },
            { id: 'REQ-002', titulo: 'Documento Nacional de Identidad (DNI)', condiciones: 'Copia legible y vigente de ambas caras del DNI o documento de identidad en un solo archivo PDF o JPG. Peso máximo 5 MB.', adjuntarArchivo: true, activo: true, orden: 2 }
          ],
          cronogramas: [],
          audiencia: { niveles: ['pregrado', 'postgrado'], ciclos: [], minCreditos: 0, tercioSuperior: false, quintoSuperior: false, promedioMin: 0 }
        },
        {
          id: 'T-010', nombre: 'Certificación Progresiva', tipo: 'Certificado', modelo: 'certificado',
          descripcion: 'Acredita competencias y módulos formativos aprobados durante el avance curricular de tu carrera profesional con notas destacadas (Tutor STEM, Algorítmica, Ofimática, Soporte TI).',
          costo: 120.00, conceptoCodigo: '01020120', conceptoServicio: 'CERTIFICACIÓN PROGRESIVA - MODULAR',
          tiempoVigenciaHrs: 48, plazoRecojoDias: 1, observacion: 'Emisión electrónica inmediata tras confirmación de pago y validación de requisitos académicos.',
          tipoActivacion: 'Permanente',
          envioCorreo: true, activo: true, fechaRegistro: '2026-08-01',
          pagoMomento: 'antes', requiereAprobacion: false, diasEntrega: 0, area: 'Registros Académicos',
          permiteEmisionMasiva: true,
          intenciones: ["certificaciones","grado","practicas","otros"],
          requiereAdjunto: false,
          intenciones: ['grado', 'otros'],
          requisitos: [],
          proceso: [
            { id: 'P-1', orden: 1, area: 'Registros Académicos', descripcion: 'Validación de cursos aprobados con nota mínima de 14 y verificación de estado financiero sin deuda', observacion: '', duracionDias: 1, activo: true },
            { id: 'P-2', orden: 2, area: 'Soluciones Financieras', descripcion: 'Confirmación de pago en pasarela Niubiz', observacion: '', duracionDias: 1, activo: true }
          ],
          cronogramas: [],
          audiencia: { niveles: ['pregrado'], ciclos: [], minCreditos: 0, tercioSuperior: false, quintoSuperior: false, promedioMin: 14.0 },
          plantilla: {
            generaDocumento: true,
            emisor: 'Dirección de Registros y Asuntos Académicos',
            firmante: 'Dr. Augusto Salcedo Vílchez',
            cargo: 'Secretario General',
            titulo: 'CERTIFICADO DE COMPETENCIA MODULAR',
            cuerpo: 'Que, {nombre}, identificado(a) con DNI N° {dni} y código de matrícula {codigo}, estudiante regular del programa de {programa} ({nivel}), ha culminado y aprobado la totalidad de las asignaturas formativas correspondientes a la certificación «{certificacion}» con una calificación mínima aprobatoria de 14.00 y encontrándose al día en sus obligaciones económicas. Se expide la presente CERTIFICACIÓN PROGRESIVA con firma digital para los fines laborales y académicos pertinentes.'
          }
        }
      ],

      // ---- Catálogo de Certificaciones Progresivas (Propuesta Institucional) ----
      certificacionesProgresivas: [
        // ---- INGENIERÍA DE SISTEMAS E INFORMÁTICA (Presencial: 59 / Semipresencial: 2120) ----
        {
          id: 'CP-ISI-01',
          codigo: 'CP-ISI-01',
          programaId: 'PROG-ISI',
          programa: 'Ingeniería de Sistemas e Informática',
          carrera: 'Ingeniería de Sistemas e Informática',
          codigoPresencial: '59',
          codigoSemipresencial: '2120',
          competencia: 'Gestión de Procesos, Datos y Recursos Informáticos',
          nombreCompetencial: 'Gestión de Procesos, Datos y Recursos Informáticos',
          titulo: 'Certificación en "Gestión de Procesos y Datos Digitales"',
          nombreFinal: 'Certificación en "Gestión de Procesos y Datos Digitales"',
          nombreConocimientos: 'Certificación en "Gestión de Procesos y Datos Digitales"',
          cicloOtorgamiento: 'Ciclo VI',
          ciclo: 6,
          area: 'Gestión de Procesos y Datos Digitales',
          descripcion: 'Acredita competencias en optimización de procesos de negocio, modelado y administración de bases de datos, arquitectura de computadoras y redes de comunicación de datos.',
          promedioMinimoRequerido: 14.0,
          costo: 0.00,
          gratuito: true,
          cursos: [
            { codigo: 'IG7062', nombre: 'GESTIÓN DE PROCESOS DE NEGOCIO', ciclo: 3, tipo: 'O', creditaje: 4, nota: 16, cumple: true },
            { codigo: 'IS6032', nombre: 'BASE DE DATOS', ciclo: 4, tipo: 'O', creditaje: 4, nota: 17, cumple: true },
            { codigo: 'IS6051', nombre: 'SISTEMAS OPERATIVOS Y PROGRAMACIÓN', ciclo: 5, tipo: 'O', creditaje: 4, nota: 15, cumple: true },
            { codigo: 'IS6053', nombre: 'ARQUITECTURA DE COMPUTADORAS', ciclo: 5, tipo: 'O', creditaje: 4, nota: 16, cumple: true },
            { codigo: 'IS6066', nombre: 'REDES DE COMUNICACIÓN DE DATOS', ciclo: 6, tipo: 'O', creditaje: 4, nota: 18, cumple: true }
          ],
          promedio: 16.4
        },
        {
          id: 'CP-ISI-02',
          codigo: 'CP-ISI-02',
          programaId: 'PROG-ISI',
          programa: 'Ingeniería de Sistemas e Informática',
          carrera: 'Ingeniería de Sistemas e Informática',
          codigoPresencial: '59',
          codigoSemipresencial: '2120',
          competencia: 'Desarrollo de Aplicaciones Multiplataforma',
          nombreCompetencial: 'Desarrollo de Aplicaciones Multiplataforma',
          titulo: 'Certificación en "Tecnologías para Aplicaciones"',
          nombreFinal: 'Certificación en "Tecnologías para Aplicaciones"',
          nombreConocimientos: 'Certificación en "Tecnologías para Aplicaciones"',
          cicloOtorgamiento: 'Ciclo VII',
          ciclo: 7,
          area: 'Desarrollo de Software Multiplataforma',
          descripcion: 'Acredita capacidades sólidas en programación moderna, desarrollo web fullstack, aplicaciones móviles multiplataforma, circuitos electrónicos e integración con dispositivos IoT.',
          promedioMinimoRequerido: 14.0,
          costo: 0.00,
          gratuito: true,
          cursos: [
            { codigo: 'IS6041', nombre: 'INTRODUCCIÓN A LOS LENGUAJES DE PROGRAMACIÓN', ciclo: 5, tipo: 'O', creditaje: 4, nota: 17, cumple: true },
            { codigo: 'IS6074', nombre: 'DESARROLLO DE APLICACIONES WEB', ciclo: 6, tipo: 'O', creditaje: 4, nota: 16, cumple: true },
            { codigo: 'IS6081', nombre: 'DESARROLLO DE APLICACIONES MÓVILES', ciclo: 7, tipo: 'O', creditaje: 4, nota: 17, cumple: true },
            { codigo: 'IS6065', nombre: 'CIRCUITOS DIGITALES Y ELECTRÓNICOS', ciclo: 6, tipo: 'O', creditaje: 4, nota: 15, cumple: true },
            { codigo: 'IS6071', nombre: 'INTERNET DE LAS COSAS', ciclo: 7, tipo: 'O', creditaje: 4, nota: 16, cumple: true }
          ],
          promedio: 16.2
        },
        {
          id: 'CP-ISI-03',
          codigo: 'CP-ISI-03',
          programaId: 'PROG-ISI',
          programa: 'Ingeniería de Sistemas e Informática',
          carrera: 'Ingeniería de Sistemas e Informática',
          codigoPresencial: '59',
          codigoSemipresencial: '2120',
          competencia: 'Ingeniería de Software',
          nombreCompetencial: 'Ingeniería de Software',
          titulo: 'Certificación en "Dirección de Proyectos Tecnológicos"',
          nombreFinal: 'Certificación en "Dirección de Proyectos Tecnológicos"',
          nombreConocimientos: 'Certificación en "Dirección de Proyectos Tecnológicos"',
          cicloOtorgamiento: 'Ciclo VIII',
          ciclo: 8,
          area: 'Ingeniería y Dirección de Proyectos TI',
          descripcion: 'Acredita competencias integrales en el ciclo de vida del software, calidad y procesos personales, diseño y construcción ágil, y liderazgo de proyectos tecnológicos integradores.',
          promedioMinimoRequerido: 14.0,
          costo: 0.00,
          gratuito: true,
          cursos: [
            { codigo: 'IS6052', nombre: 'SOFTWARE I: PROCESO PERSONAL Y CALIDAD', ciclo: 4, tipo: 'O', creditaje: 4, nota: 16, cumple: true },
            { codigo: 'IS6063', nombre: 'SOFTWARE II: DISEÑO Y PROCESO', ciclo: 5, tipo: 'O', creditaje: 4, nota: 17, cumple: true },
            { codigo: 'IS6064', nombre: 'SOFTWARE III: CONSTRUCCIÓN Y TRANSICIÓN', ciclo: 6, tipo: 'O', creditaje: 4, nota: 16, cumple: true },
            { codigo: 'IS6077', nombre: 'SOFTWARE IV: PROYECTO INTEGRADOR', ciclo: 7, tipo: 'O', creditaje: 4, nota: 18, cumple: true },
            { codigo: 'IS6082', nombre: 'SOFTWARE V: PROCESOS Y GESTIÓN DE PROYECTOS', ciclo: 8, tipo: 'O', creditaje: 4, nota: 17, cumple: true }
          ],
          promedio: 16.8
        },
        {
          id: 'CP-ISI-04',
          codigo: 'CP-ISI-04',
          programaId: 'PROG-ISI',
          programa: 'Ingeniería de Sistemas e Informática',
          carrera: 'Ingeniería de Sistemas e Informática',
          codigoPresencial: '59',
          codigoSemipresencial: '2120',
          competencia: 'Arquitectura Cloud y Sistemas Distribuidos',
          nombreCompetencial: 'Arquitectura Cloud y Sistemas Distribuidos',
          titulo: 'Certificación en "Cloud Computing y Arquitectura Digital"',
          nombreFinal: 'Certificación en "Cloud Computing y Arquitectura Digital"',
          nombreConocimientos: 'Certificación en "Cloud Computing y Arquitectura Digital"',
          cicloOtorgamiento: 'Ciclo IX',
          ciclo: 9,
          area: 'Cloud Computing y Arquitectura Digital',
          descripcion: 'Acredita dominio en despliegue y arquitectura tecnológica sobre la nube, servicios cognitivos e inteligencia artificial distribuida, y diseño de ingeniería de software seguro.',
          promedioMinimoRequerido: 14.0,
          costo: 0.00,
          gratuito: true,
          cursos: [
            { codigo: 'IS6054', nombre: 'ARQUITECTURA TECNOLÓGICA EN LA NUBE', ciclo: 7, tipo: 'O', creditaje: 4, nota: 16, cumple: true },
            { codigo: 'IS6061', nombre: 'SERVICIOS COGNITIVOS IN CLOUD', ciclo: 8, tipo: 'O', creditaje: 4, nota: 16, cumple: true },
            { codigo: 'IS6073', nombre: 'INGENIERÍA DE SOFTWARE SEGURO', ciclo: 9, tipo: 'O', creditaje: 4, nota: 17, cumple: true },
            { codigo: 'IS6085', nombre: 'PRINCIPIOS DE LOS SISTEMAS DISTRIBUIDOS', ciclo: 8, tipo: 'O', creditaje: 4, nota: 15, cumple: true },
            { codigo: 'IS6093', nombre: 'COMPUTACIÓN DISTRIBUIDA', ciclo: 9, tipo: 'O', creditaje: 4, nota: 16, cumple: true }
          ],
          promedio: 16.0
        },
        {
          id: 'CP-ISI-05',
          codigo: 'CP-ISI-05',
          programaId: 'PROG-ISI',
          programa: 'Ingeniería de Sistemas e Informática',
          carrera: 'Ingeniería de Sistemas e Informática',
          codigoPresencial: '59',
          codigoSemipresencial: '2120',
          competencia: 'Sistemas Inteligentes y Ciencia de Datos',
          nombreCompetencial: 'Sistemas Inteligentes y Ciencia de Datos',
          titulo: 'Certificación en "Analítica e Inteligencia Artificial"',
          nombreFinal: 'Certificación en "Analítica e Inteligencia Artificial"',
          nombreConocimientos: 'Certificación en "Analítica e Inteligencia Artificial"',
          cicloOtorgamiento: 'Ciclo X',
          ciclo: 10,
          area: 'Analítica e Inteligencia Artificial',
          descripcion: 'Acredita competencias avanzadas en visualización masiva de datos, gestión y pipelines de ciencia de datos in cloud, computación distribuida e IA generativa orientada a negocios.',
          promedioMinimoRequerido: 14.0,
          costo: 0.00,
          gratuito: true,
          cursos: [
            { codigo: 'IS6086', nombre: 'ANÁLISIS Y VISUALIZACIÓN DE DATOS', ciclo: 8, tipo: 'O', creditaje: 4, nota: 17, cumple: true },
            { codigo: 'IS6072', nombre: 'GESTIÓN DE CIENCIA Y DATOS IN CLOUD', ciclo: 9, tipo: 'O', creditaje: 4, nota: 16, cumple: true },
            { codigo: 'IS6093', nombre: 'COMPUTACIÓN DISTRIBUIDA', ciclo: 9, tipo: 'O', creditaje: 4, nota: 16, cumple: true },
            { codigo: 'IS6104', nombre: 'IA GENERATIVA PARA LOS NEGOCIOS', ciclo: 10, tipo: 'O', creditaje: 4, nota: 18, cumple: true }
          ],
          promedio: 16.75
        },
        // ---- INGENIERÍA INDUSTRIAL Y DE GESTIÓN EMPRESARIAL ----
        {
          id: 'CP-IND-01',
          codigo: 'CP-IND-01',
          programaId: 'PROG-IND',
          programa: 'Ingeniería Industrial y de Gestión Empresarial',
          carrera: 'Ingeniería Industrial y de Gestión Empresarial',
          codigoPresencial: '68',
          codigoSemipresencial: '2121',
          competencia: 'Optimización de Operaciones y Procesos Productivos',
          nombreCompetencial: 'Optimización de Operaciones y Procesos Productivos',
          titulo: 'Certificación en "Gestión de Operaciones y Procesos Industriales"',
          nombreFinal: 'Certificación en "Gestión de Operaciones y Procesos Industriales"',
          nombreConocimientos: 'Certificación en "Gestión de Operaciones y Procesos Industriales"',
          cicloOtorgamiento: 'Ciclo VI',
          ciclo: 6,
          area: 'Operaciones y Calidad Industrial',
          descripcion: 'Acredita competencias en ingeniería de métodos, control estadístico de calidad, planeamiento de la producción y mejora continua.',
          promedioMinimoRequerido: 14.0,
          costo: 0.00,
          gratuito: true,
          cursos: [
            { codigo: 'IN5011', nombre: 'INGENIERÍA DE MÉTODOS Y TIEMPOS', ciclo: 4, tipo: 'O', creditaje: 4, nota: 16, cumple: true },
            { codigo: 'IN5024', nombre: 'CONTROL ESTADÍSTICO DE LA CALIDAD', ciclo: 5, tipo: 'O', creditaje: 4, nota: 17, cumple: true },
            { codigo: 'IN5032', nombre: 'GESTIÓN DE OPERACIONES INDUSTRIALES', ciclo: 6, tipo: 'O', creditaje: 4, nota: 16, cumple: true },
            { codigo: 'IN5040', nombre: 'SEGURIDAD Y SALUD OCUPACIONAL', ciclo: 6, tipo: 'O', creditaje: 3, nota: 15, cumple: true }
          ],
          promedio: 16.0
        },
        {
          id: 'CP-IND-02',
          codigo: 'CP-IND-02',
          programaId: 'PROG-IND',
          programa: 'Ingeniería Industrial y de Gestión Empresarial',
          carrera: 'Ingeniería Industrial y de Gestión Empresarial',
          codigoPresencial: '68',
          codigoSemipresencial: '2121',
          competencia: 'Cadena de Suministro y Logística Estratégica',
          nombreCompetencial: 'Cadena de Suministro y Logística Estratégica',
          titulo: 'Certificación en "Logística Integral y Cadena de Suministro"',
          nombreFinal: 'Certificación en "Logística Integral y Cadena de Suministro"',
          nombreConocimientos: 'Certificación en "Logística Integral y Cadena de Suministro"',
          cicloOtorgamiento: 'Ciclo VIII',
          ciclo: 8,
          area: 'Logística y Supply Chain',
          descripcion: 'Acredita competencias en gestión de inventarios, compras estratégicas, distribución física internacional y modelamiento logístico.',
          promedioMinimoRequerido: 14.0,
          costo: 0.00,
          gratuito: true,
          cursos: [
            { codigo: 'IN6012', nombre: 'GESTIÓN DE LA CADENA DE SUMINISTRO', ciclo: 7, tipo: 'O', creditaje: 4, nota: 17, cumple: true },
            { codigo: 'IN6025', nombre: 'PLANEAMIENTO Y CONTROL DE INVENTARIOS', ciclo: 7, tipo: 'O', creditaje: 4, nota: 16, cumple: true },
            { codigo: 'IN6038', nombre: 'LOGÍSTICA Y DISTRIBUCIÓN INTERNACIONAL', ciclo: 8, tipo: 'O', creditaje: 4, nota: 16, cumple: true },
            { codigo: 'IN6044', nombre: 'SIMULACIÓN DE PROCESOS INDUSTRIALES', ciclo: 8, tipo: 'O', creditaje: 4, nota: 17, cumple: true }
          ],
          promedio: 16.5
        },
        // ---- ADMINISTRACIÓN Y NEGOCIOS INTERNACIONALES ----
        {
          id: 'CP-ADNI-01',
          codigo: 'CP-ADNI-01',
          programaId: 'PROG-ADNI',
          programa: 'Administración y Negocios Internacionales',
          carrera: 'Administración y Negocios Internacionales',
          codigoPresencial: '1',
          codigoSemipresencial: '2118',
          competencia: 'Operativa de Comercio Exterior y Aduanas',
          nombreCompetencial: 'Operativa de Comercio Exterior y Aduanas',
          titulo: 'Certificación en "Gestión Comercial y Comercio Exterior"',
          nombreFinal: 'Certificación en "Gestión Comercial y Comercio Exterior"',
          nombreConocimientos: 'Certificación en "Gestión Comercial y Comercio Exterior"',
          cicloOtorgamiento: 'Ciclo VI',
          ciclo: 6,
          area: 'Comercio Exterior',
          descripcion: 'Acredita capacidades en legislación aduanera, costeo de exportaciones e importaciones, contratos internacionales y gestión comercial.',
          promedioMinimoRequerido: 14.0,
          costo: 0.00,
          gratuito: true,
          cursos: [
            { codigo: 'AN4011', nombre: 'FUNDAMENTOS DE COMERCIO EXTERIOR', ciclo: 4, tipo: 'O', creditaje: 4, nota: 16, cumple: true },
            { codigo: 'AN5022', nombre: 'GESTIÓN ADUANERA Y ARANCELARIA', ciclo: 5, tipo: 'O', creditaje: 4, nota: 17, cumple: true },
            { codigo: 'AN6031', nombre: 'COSTOS Y COTIZACIONES INTERNACIONALES', ciclo: 6, tipo: 'O', creditaje: 4, nota: 16, cumple: true },
            { codigo: 'AN6039', nombre: 'CONTRATOS Y MEDIOS DE PAGO GLOBALES', ciclo: 6, tipo: 'O', creditaje: 3, nota: 15, cumple: true }
          ],
          promedio: 16.0
        },
        {
          id: 'CP-ADNI-02',
          codigo: 'CP-ADNI-02',
          programaId: 'PROG-ADNI',
          programa: 'Administración y Negocios Internacionales',
          carrera: 'Administración y Negocios Internacionales',
          codigoPresencial: '1',
          codigoSemipresencial: '2118',
          competencia: 'Inteligencia Comercial y Finanzas Internacionales',
          nombreCompetencial: 'Inteligencia Comercial y Finanzas Internacionales',
          titulo: 'Certificación en "Inteligencia de Mercados y Finanzas Globales"',
          nombreFinal: 'Certificación en "Inteligencia de Mercados y Finanzas Globales"',
          nombreConocimientos: 'Certificación en "Inteligencia de Mercados y Finanzas Globales"',
          cicloOtorgamiento: 'Ciclo VIII',
          ciclo: 8,
          area: 'Mercados y Finanzas Internacionales',
          descripcion: 'Acredita dominio en inteligencia de mercados globales, evaluación financiera internacional, estrategia exportadora y negociación multicultural.',
          promedioMinimoRequerido: 14.0,
          costo: 0.00,
          gratuito: true,
          cursos: [
            { codigo: 'AN7014', nombre: 'INTELIGENCIA COMERCIAL INTERNACIONAL', ciclo: 7, tipo: 'O', creditaje: 4, nota: 17, cumple: true },
            { codigo: 'AN7026', nombre: 'FINANZAS INTERNACIONALES', ciclo: 7, tipo: 'O', creditaje: 4, nota: 16, cumple: true },
            { codigo: 'AN8033', nombre: 'MARKETING INTERNACIONAL', ciclo: 8, tipo: 'O', creditaje: 4, nota: 18, cumple: true },
            { codigo: 'AN8042', nombre: 'PLAN DE NEGOCIOS DE EXPORTACIÓN', ciclo: 8, tipo: 'O', creditaje: 4, nota: 17, cumple: true }
          ],
          promedio: 17.0
        },
        // ---- CONTABILIDAD Y AUDITORÍA ----
        {
          id: 'CP-CON-01',
          codigo: 'CP-CON-01',
          programaId: 'PROG-CON',
          programa: 'Contabilidad y Auditoría',
          carrera: 'Contabilidad y Auditoría',
          codigoPresencial: '44',
          codigoSemipresencial: '2119',
          competencia: 'Gestión Contable, Costos y Tributación',
          nombreCompetencial: 'Gestión Contable, Costos y Tributación',
          titulo: 'Certificación en "Gestión Contable y Tributaria"',
          nombreFinal: 'Certificación en "Gestión Contable y Tributaria"',
          nombreConocimientos: 'Certificación en "Gestión Contable y Tributaria"',
          cicloOtorgamiento: 'Ciclo VI',
          ciclo: 6,
          area: 'Contabilidad y Tributación',
          descripcion: 'Acredita competencias en contabilidad financiera, normas NIIF, gestión de costos y cumplimiento tributario empresarial.',
          promedioMinimoRequerido: 14.0,
          costo: 0.00,
          gratuito: true,
          cursos: [
            { codigo: 'CO4011', nombre: 'CONTABILIDAD FINANCIERA INTERMEDIA', ciclo: 4, tipo: 'O', creditaje: 4, nota: 16, cumple: true },
            { codigo: 'CO5022', nombre: 'CONTABILIDAD DE COSTOS Y PRESUPUESTOS', ciclo: 5, tipo: 'O', creditaje: 4, nota: 16, cumple: true },
            { codigo: 'CO6031', nombre: 'TRIBUTACIÓN EMPRESARIAL APLICADA', ciclo: 6, tipo: 'O', creditaje: 4, nota: 17, cumple: true },
            { codigo: 'CO6040', nombre: 'NORMAS INTERNACIONALES DE INFORMACIÓN FINANCIERA', ciclo: 6, tipo: 'O', creditaje: 4, nota: 16, cumple: true }
          ],
          promedio: 16.25
        },
        {
          id: 'CP-CON-02',
          codigo: 'CP-CON-02',
          programaId: 'PROG-CON',
          programa: 'Contabilidad y Auditoría',
          carrera: 'Contabilidad y Auditoría',
          codigoPresencial: '44',
          codigoSemipresencial: '2119',
          competencia: 'Auditoría Financiera y Control Interno',
          nombreCompetencial: 'Auditoría Financiera y Control Interno',
          titulo: 'Certificación en "Auditoría Financiera y Control de Gestión"',
          nombreFinal: 'Certificación en "Auditoría Financiera y Control de Gestión"',
          nombreConocimientos: 'Certificación en "Auditoría Financiera y Control de Gestión"',
          cicloOtorgamiento: 'Ciclo VIII',
          ciclo: 8,
          area: 'Auditoría y Control',
          descripcion: 'Acredita capacidades técnicas en auditoría financiera, evaluación de riesgos corporativos, peritaje contable y control interno.',
          promedioMinimoRequerido: 14.0,
          costo: 0.00,
          gratuito: true,
          cursos: [
            { codigo: 'CO7012', nombre: 'AUDITORÍA FINANCIERA I', ciclo: 7, tipo: 'O', creditaje: 4, nota: 17, cumple: true },
            { codigo: 'CO7024', nombre: 'SISTEMAS DE CONTROL INTERNO', ciclo: 7, tipo: 'O', creditaje: 4, nota: 16, cumple: true },
            { codigo: 'CO8035', nombre: 'AUDITORÍA TRIBUTARIA Y FORENSE', ciclo: 8, tipo: 'O', creditaje: 4, nota: 17, cumple: true },
            { codigo: 'CO8046', nombre: 'ANÁLISIS E INTERPRETACIÓN DE ESTADOS FINANCIEROS', ciclo: 8, tipo: 'O', creditaje: 4, nota: 16, cumple: true }
          ],
          promedio: 16.5
        },
        // ---- DERECHO Y CIENCIA POLÍTICA ----
        {
          id: 'CP-DER-01',
          codigo: 'CP-DER-01',
          programaId: 'PROG-DER',
          programa: 'Derecho y Ciencia Política',
          carrera: 'Derecho y Ciencia Política',
          codigoPresencial: '65',
          codigoSemipresencial: '2115',
          competencia: 'Derecho Corporativo y Gestión Contractual',
          nombreCompetencial: 'Derecho Corporativo y Gestión Contractual',
          titulo: 'Certificación en "Derecho Corporativo y Contratos"',
          nombreFinal: 'Certificación en "Derecho Corporativo y Contratos"',
          nombreConocimientos: 'Certificación en "Derecho Corporativo y Contratos"',
          cicloOtorgamiento: 'Ciclo VI',
          ciclo: 6,
          area: 'Derecho Corporativo',
          descripcion: 'Acredita competencias en derecho societario, contratación civil y mercantil, propiedad intelectual y cumplimiento normativo.',
          promedioMinimoRequerido: 14.0,
          costo: 0.00,
          gratuito: true,
          cursos: [
            { codigo: 'DE4015', nombre: 'DERECHO DE OBLIGACIONES Y CONTRATOS', ciclo: 4, tipo: 'O', creditaje: 4, nota: 16, cumple: true },
            { codigo: 'DE5024', nombre: 'DERECHO SOCIETARIO Y EMPRESARIAL', ciclo: 5, tipo: 'O', creditaje: 4, nota: 17, cumple: true },
            { codigo: 'DE6032', nombre: 'DERECHO COMERCIAL Y TÍTULOS VALORES', ciclo: 6, tipo: 'O', creditaje: 4, nota: 16, cumple: true },
            { codigo: 'DE6041', nombre: 'REGULACIÓN Y COMPLIANCE CORPORATIVO', ciclo: 6, tipo: 'O', creditaje: 3, nota: 16, cumple: true }
          ],
          promedio: 16.25
        },
        {
          id: 'CP-DER-02',
          codigo: 'CP-DER-02',
          programaId: 'PROG-DER',
          programa: 'Derecho y Ciencia Política',
          carrera: 'Derecho y Ciencia Política',
          codigoPresencial: '65',
          codigoSemipresencial: '2115',
          competencia: 'Litigación Oral y Resolución de Conflictos',
          nombreCompetencial: 'Litigación Oral y Resolución de Conflictos',
          titulo: 'Certificación en "Litigación Estratégica y Arbitraje"',
          nombreFinal: 'Certificación en "Litigación Estratégica y Arbitraje"',
          nombreConocimientos: 'Certificación en "Litigación Estratégica y Arbitraje"',
          cicloOtorgamiento: 'Ciclo VIII',
          ciclo: 8,
          area: 'Derecho Procesal y Arbitraje',
          descripcion: 'Acredita destrezas en litigación oral, argumentación jurídica, conciliación extrajudicial y arbitraje nacional e internacional.',
          promedioMinimoRequerido: 14.0,
          costo: 0.00,
          gratuito: true,
          cursos: [
            { codigo: 'DE7011', nombre: 'DERECHO PROCESAL CIVIL AVANZADO', ciclo: 7, tipo: 'O', creditaje: 4, nota: 17, cumple: true },
            { codigo: 'DE7028', nombre: 'ARGUMENTACIÓN E INTERPRETACIÓN JURÍDICA', ciclo: 7, tipo: 'O', creditaje: 4, nota: 16, cumple: true },
            { codigo: 'DE8034', nombre: 'TÉCNICAS DE LITIGACIÓN ORAL', ciclo: 8, tipo: 'O', creditaje: 4, nota: 18, cumple: true },
            { codigo: 'DE8045', nombre: 'ARBITRAJE Y MECANISMOS ALTERNATIVOS', ciclo: 8, tipo: 'O', creditaje: 4, nota: 17, cumple: true }
          ],
          promedio: 17.0
        },
        // Certificaciones de referencia complementarias
        {
          id: 'CP-001',
          codigo: 'CP-STEM-MAT',
          titulo: 'Tutor STEM Matemática',
          carrera: 'Ingeniería de Sistemas',
          area: 'Ciencias e Ingeniería',
          descripcion: 'Acredita dominio analítico y pedagógico en asignaturas fundamentales de ciencias matemáticas para ingeniería.',
          cursos: [
            { nombre: 'Introducción a la matemática para ingeniería', nota: 19, cumple: true },
            { nombre: 'Matemática para ingenieros I', nota: 20, cumple: true },
            { nombre: 'Matemática para ingenieros II', nota: 19, cumple: true }
          ],
          promedio: 15.0,
          costo: 120.00
        },
        {
          id: 'CP-002',
          codigo: 'CP-STEM-ALG',
          titulo: 'Tutor STEM - Algorítmica',
          carrera: 'Ingeniería de Sistemas',
          area: 'Tecnologías de la Información',
          descripcion: 'Acredita competencias sólidas en lógica computacional, estructura de datos y programación modular.',
          cursos: [
            { nombre: 'Algoritmos y Estructura de Datos', nota: 16, cumple: true },
            { nombre: 'Fundamentos de Programación', nota: 15, cumple: true },
            { nombre: 'Programación Orientada a Objetos', nota: 16, cumple: true }
          ],
          promedio: 15.7,
          costo: 120.00
        },
        {
          id: 'CP-003',
          codigo: 'CP-OFI-EXC',
          titulo: 'Excel Intermedio',
          carrera: 'Ingeniería de Sistemas',
          area: 'Herramientas de Productividad',
          descripcion: 'Acredita destrezas en gestión de hojas de cálculo avanzadas, análisis de datos, tablas dinámicas y reportería.',
          cursos: [
            { nombre: 'Herramientas Informáticas', nota: 15, cumple: true },
            { nombre: 'Ofimática para la Gestión', nota: 14, cumple: true }
          ],
          promedio: 14.5,
          costo: 120.00
        },
        {
          id: 'CP-004',
          codigo: 'CP-TEC-SOP',
          titulo: 'Soporte Técnico de Computadoras',
          carrera: 'Ingeniería de Sistemas',
          area: 'Infraestructura Tecnológica',
          descripcion: 'Acredita destrezas técnicas en mantenimiento de hardware, configuración de redes y administración de sistemas operativos.',
          cursos: [
            { nombre: 'Arquitectura de Computadoras', nota: 15, cumple: true },
            { nombre: 'Redes y Conectividad', nota: 14, cumple: true },
            { nombre: 'Sistemas Operativos', nota: 16, cumple: true }
          ],
          promedio: 15.0,
          costo: 120.00
        }
      ],

      // ---- Catálogo de Programas Académicos con Director de Carrera y Decano de Facultad ----
      programasCertificaciones: [
        {
          id: 'PROG-ISI',
          nombre: 'Ingeniería de Sistemas e Informática',
          facultad: 'Facultad de Ingeniería y Negocios',
          codigoPresencial: '59',
          codigoSemipresencial: '2120',
          activo: true,
          certificacionesIds: ['CP-ISI-01', 'CP-ISI-02', 'CP-ISI-03', 'CP-ISI-04', 'CP-ISI-05'],
          director: {
            usuario: 'Mg. Ricardo Alberto Mendoza Salas',
            cargo: 'Director de Escuela de Ingeniería de Sistemas e Informática',
            firmaId: 'FDM-DIR-ISI01'
          },
          decano: {
            usuario: 'Dr. Augusto Salcedo Vílchez',
            cargo: 'Decano de la Facultad de Ingeniería y Negocios',
            firmaId: 'FDM-DEC-FIN01'
          }
        },
        {
          id: 'PROG-IND',
          nombre: 'Ingeniería Industrial y de Gestión Empresarial',
          facultad: 'Facultad de Ingeniería y Negocios',
          codigoPresencial: '68',
          codigoSemipresencial: '2121',
          activo: true,
          certificacionesIds: ['CP-IND-01', 'CP-IND-02'],
          director: {
            usuario: 'Mg. Patricia Elena Navarro Quispe',
            cargo: 'Directora de Escuela de Ingeniería Industrial',
            firmaId: 'FDM-DIR-IND02'
          },
          decano: {
            usuario: 'Dr. Augusto Salcedo Vílchez',
            cargo: 'Decano de la Facultad de Ingeniería y Negocios',
            firmaId: 'FDM-DEC-FIN01'
          }
        },
        {
          id: 'PROG-CIV',
          nombre: 'Ingeniería Civil',
          facultad: 'Facultad de Ingeniería y Negocios',
          codigoPresencial: '2321',
          codigoSemipresencial: null,
          activo: true,
          certificacionesIds: [],
          director: {
            usuario: 'Ing. Fernando Javier Ruiz Córdova',
            cargo: 'Director de Escuela de Ingeniería Civil',
            firmaId: 'FDM-DIR-CIV03'
          },
          decano: {
            usuario: 'Dr. Augusto Salcedo Vílchez',
            cargo: 'Decano de la Facultad de Ingeniería y Negocios',
            firmaId: 'FDM-DEC-FIN01'
          }
        },
        {
          id: 'PROG-ARQ',
          nombre: 'Arquitectura',
          facultad: 'Facultad de Ingeniería y Negocios',
          codigoPresencial: '2319',
          codigoSemipresencial: null,
          activo: true,
          certificacionesIds: [],
          director: {
            usuario: 'Arq. Claudia Beatriz Morales Vega',
            cargo: 'Directora de Escuela de Arquitectura',
            firmaId: 'FDM-DIR-ARQ04'
          },
          decano: {
            usuario: 'Dr. Augusto Salcedo Vílchez',
            cargo: 'Decano de la Facultad de Ingeniería y Negocios',
            firmaId: 'FDM-DEC-FIN01'
          }
        },
        {
          id: 'PROG-BIO',
          nombre: 'Ingeniería Biomédica',
          facultad: 'Facultad de Ingeniería y Negocios',
          codigoPresencial: '2410',
          codigoSemipresencial: null,
          activo: true,
          certificacionesIds: [],
          director: {
            usuario: 'Dr. Eduardo Martín Chávez León',
            cargo: 'Director de Escuela de Ingeniería Biomédica',
            firmaId: 'FDM-DIR-BIO05'
          },
          decano: {
            usuario: 'Dr. Augusto Salcedo Vílchez',
            cargo: 'Decano de la Facultad de Ingeniería y Negocios',
            firmaId: 'FDM-DEC-FIN01'
          }
        },
        {
          id: 'PROG-ADNI',
          nombre: 'Administración y Negocios Internacionales',
          facultad: 'Facultad de Ciencias Empresariales',
          codigoPresencial: '1',
          codigoSemipresencial: '2118',
          activo: true,
          certificacionesIds: ['CP-ADNI-01', 'CP-ADNI-02'],
          director: {
            usuario: 'Mg. Roberto Carlos Delgado Paredes',
            cargo: 'Director de Escuela de Adm. y Negocios Internacionales',
            firmaId: 'FDM-DIR-ADNI06'
          },
          decano: {
            usuario: 'Dra. María del Carmen Espinoza Torres',
            cargo: 'Decana de la Facultad de Ciencias Empresariales',
            firmaId: 'FDM-DEC-FCE02'
          }
        },
        {
          id: 'PROG-ADE',
          nombre: 'Administración y Dirección de Empresas',
          facultad: 'Facultad de Ciencias Empresariales',
          codigoPresencial: '1568',
          codigoSemipresencial: '2117',
          activo: true,
          certificacionesIds: [],
          director: {
            usuario: 'Mg. Jorge Luis Herrera Campos',
            cargo: 'Director de Escuela de Adm. y Dirección de Empresas',
            firmaId: 'FDM-DIR-ADE07'
          },
          decano: {
            usuario: 'Dra. María del Carmen Espinoza Torres',
            cargo: 'Decana de la Facultad de Ciencias Empresariales',
            firmaId: 'FDM-DEC-FCE02'
          }
        },
        {
          id: 'PROG-CON',
          nombre: 'Contabilidad y Auditoría',
          facultad: 'Facultad de Ciencias Empresariales',
          codigoPresencial: '44',
          codigoSemipresencial: '2119',
          activo: true,
          certificacionesIds: ['CP-CON-01', 'CP-CON-02'],
          director: {
            usuario: 'CPC. Sandra Milagros Rojas Alarcón',
            cargo: 'Directora de Escuela de Contabilidad y Auditoría',
            firmaId: 'FDM-DIR-CON08'
          },
          decano: {
            usuario: 'Dra. María del Carmen Espinoza Torres',
            cargo: 'Decana de la Facultad de Ciencias Empresariales',
            firmaId: 'FDM-DEC-FCE02'
          }
        },
        {
          id: 'PROG-MKT',
          nombre: 'Administración y Marketing',
          facultad: 'Facultad de Ciencias Empresariales',
          codigoPresencial: '1569',
          codigoSemipresencial: '2275',
          activo: true,
          certificacionesIds: [],
          director: {
            usuario: 'Mg. Diego Andrés Valdivia Lozano',
            cargo: 'Director de Escuela de Administración y Marketing',
            firmaId: 'FDM-DIR-MKT09'
          },
          decano: {
            usuario: 'Dra. María del Carmen Espinoza Torres',
            cargo: 'Decana de la Facultad de Ciencias Empresariales',
            firmaId: 'FDM-DEC-FCE02'
          }
        },
        {
          id: 'PROG-DER',
          nombre: 'Derecho y Ciencia Política',
          facultad: 'Facultad de Derecho y Ciencia Política',
          codigoPresencial: '65',
          codigoSemipresencial: '2115',
          activo: true,
          certificacionesIds: ['CP-DER-01', 'CP-DER-02'],
          director: {
            usuario: 'Dr. Héctor Manuel Pizarro Benítez',
            cargo: 'Director de Escuela de Derecho y Ciencia Política',
            firmaId: 'FDM-DIR-DER10'
          },
          decano: {
            usuario: 'Dr. Óscar Guillermo Santibáñez Ríos',
            cargo: 'Decano de la Facultad de Derecho y Ciencia Política',
            firmaId: 'FDM-DEC-FDCP03'
          }
        }
      ],

      // ---- Programaciones Automáticas de Cierre de Ciclo ----
      programacionesEmision: [
        {
          id: 'PROG-2026-II-01',
          nombre: 'Cierre Académico 2026-II - Sistemas Módulo I (Ciclo VI)',
          programaId: 'PROG-ISI',
          programaNombre: 'Ingeniería de Sistemas e Informática',
          certificacionId: 'CP-ISI-01',
          certificacionTitulo: 'Certificación en "Gestión de Procesos y Datos Digitales"',
          cicloOtorgamiento: 'Ciclo VI',
          periodo: '2026-II',
          fechaEjecucion: '2026-12-15T23:59',
          estado: 'Programado',
          creadoPor: 'Carlos Mendoza Ríos (Registros Académicos)',
          fechaCreacion: '2026-11-01',
          alumnosEstimados: 45,
          reglas: { notaMinima: 14.0, exigirSinDeuda: true, omitirYaEmitidos: true },
          canalDespacho: 'Correo institucional @uwiener.edu.pe',
          frecuencia: 'Única al cierre de ciclo',
          observacion: 'Cierre regular de notas semestrales y emisión masiva automática.'
        },
        {
          id: 'PROG-2026-II-02',
          nombre: 'Cierre Académico 2026-II - Sistemas Módulo II (Ciclo VII)',
          programaId: 'PROG-ISI',
          programaNombre: 'Ingeniería de Sistemas e Informática',
          certificacionId: 'CP-ISI-02',
          certificacionTitulo: 'Certificación en "Tecnologías para Aplicaciones"',
          cicloOtorgamiento: 'Ciclo VII',
          periodo: '2026-II',
          fechaEjecucion: '2026-12-16T23:59',
          estado: 'Programado',
          creadoPor: 'Carlos Mendoza Ríos (Registros Académicos)',
          fechaCreacion: '2026-11-01',
          alumnosEstimados: 38,
          reglas: { notaMinima: 14.0, exigirSinDeuda: true, omitirYaEmitidos: true },
          canalDespacho: 'Correo institucional @uwiener.edu.pe',
          frecuencia: 'Única al cierre de ciclo',
          observacion: 'Emisión para estudiantes con asignaturas del módulo II completas.'
        },
        {
          id: 'PROG-2026-II-EXT',
          nombre: 'Cierre Extemporáneo y Subsanaciones 2026-II',
          programaId: 'PROG-ISI',
          programaNombre: 'Ingeniería de Sistemas e Informática',
          certificacionId: 'TODAS',
          certificacionTitulo: 'Todas las Certificaciones del Programa (Ciclos VI a X)',
          cicloOtorgamiento: 'Ciclos VI al X',
          periodo: '2026-II',
          fechaEjecucion: '2026-12-28T18:00',
          estado: 'Programado',
          creadoPor: 'Carlos Mendoza Ríos (Registros Académicos)',
          fechaCreacion: '2026-11-03',
          alumnosEstimados: 20,
          reglas: { notaMinima: 14.0, exigirSinDeuda: true, omitirYaEmitidos: true },
          canalDespacho: 'Correo institucional @uwiener.edu.pe',
          frecuencia: 'Extemporánea de regularización',
          observacion: 'Procesamiento de alumnos con actas extemporáneas o sustitutorios.'
        }
      ],

      // ---- Historial de Lotes de Emisión Masiva ----
      lotesEmision: [
        {
          id: 'LOTE-2026-I-ISI-01',
          fecha: '2026-07-22 17:45:10',
          fechaFormato: '22/07/2026 17:45 hrs',
          programa: 'Ingeniería de Sistemas e Informática',
          programaId: 'PROG-ISI',
          certificacionId: 'CP-ISI-01',
          certificacionTitulo: 'Certificación en "Gestión de Procesos y Datos Digitales"',
          cicloOtorgamiento: 'Ciclo VI',
          periodo: '2026-I',
          totalAlumnos: 42,
          tasaEntrega: '100% (42/42)',
          canalDespacho: 'Correo Institucional (@uwiener.edu.pe)',
          estado: 'Despachado',
          usuario: 'Carlos Mendoza Ríos (Registros Académicos)',
          tipo: 'Cierre de Ciclo Masivo Gratuito',
          alumnosEmitidos: [
            { codigo: '2020100589', nombre: 'Sebastián Torres Vega', email: 'a2020100589@uwiener.edu.pe', folio: '2026.11024', fecha: '22/07/2026 17:45' },
            { codigo: '2021100342', nombre: 'Camila Alessandra Castro Morales', email: 'a2021100342@uwiener.edu.pe', folio: '2026.11025', fecha: '22/07/2026 17:45' },
            { codigo: '2021100411', nombre: 'Mateo Alejandro Rivas Delgado', email: 'a2021100411@uwiener.edu.pe', folio: '2026.11026', fecha: '22/07/2026 17:45' },
            { codigo: '2020100912', nombre: 'Valeria Lucía Méndez Salazar', email: 'a2020100912@uwiener.edu.pe', folio: '2026.11027', fecha: '22/07/2026 17:45' },
            { codigo: '2020100885', nombre: 'Rodrigo Alonso Tapia Quispe', email: 'a2020100885@uwiener.edu.pe', folio: '2026.11028', fecha: '22/07/2026 17:45' }
          ]
        },
        {
          id: 'LOTE-2026-I-ISI-02',
          fecha: '2026-07-23 11:20:05',
          fechaFormato: '23/07/2026 11:20 hrs',
          programa: 'Ingeniería de Sistemas e Informática',
          programaId: 'PROG-ISI',
          certificacionId: 'CP-ISI-02',
          certificacionTitulo: 'Certificación en "Tecnologías para Aplicaciones"',
          cicloOtorgamiento: 'Ciclo VII',
          periodo: '2026-I',
          totalAlumnos: 38,
          tasaEntrega: '100% (38/38)',
          canalDespacho: 'Correo Institucional (@uwiener.edu.pe)',
          estado: 'Despachado',
          usuario: 'Carlos Mendoza Ríos (Registros Académicos)',
          tipo: 'Cierre de Ciclo Masivo Gratuito',
          alumnosEmitidos: [
            { codigo: '2019200115', nombre: 'Gonzalo Andrés Paredes Ruiz', email: 'a2019200115@uwiener.edu.pe', folio: '2026.11090', fecha: '23/07/2026 11:20' },
            { codigo: '2020100780', nombre: 'Andrea Nicole Chávez Huamán', email: 'a2020100780@uwiener.edu.pe', folio: '2026.11091', fecha: '23/07/2026 11:20' },
            { codigo: '2019100552', nombre: 'Renato Luis Carrillo Benites', email: 'a2019100552@uwiener.edu.pe', folio: '2026.11092', fecha: '23/07/2026 11:20' }
          ]
        },
        {
          id: 'LOTE-2025-II-ISI-01',
          fecha: '2025-12-19 18:00:00',
          fechaFormato: '19/12/2025 18:00 hrs',
          programa: 'Ingeniería de Sistemas e Informática',
          programaId: 'PROG-ISI',
          certificacionId: 'CP-ISI-01',
          certificacionTitulo: 'Certificación en "Gestión de Procesos y Datos Digitales"',
          cicloOtorgamiento: 'Ciclo VI',
          periodo: '2025-II',
          totalAlumnos: 54,
          tasaEntrega: '100% (54/54)',
          canalDespacho: 'Correo Institucional (@uwiener.edu.pe)',
          estado: 'Despachado',
          usuario: 'Carlos Mendoza Ríos (Registros Académicos)',
          tipo: 'Cierre de Ciclo Masivo Gratuito',
          alumnosEmitidos: [
            { codigo: '2019100234', nombre: 'Diego Alonso Flores Ramos', email: 'a2019100234@uwiener.edu.pe', folio: '2025.99042', fecha: '19/12/2025 18:00' },
            { codigo: '2018200671', nombre: 'Luciana Beatriz Navarro Silva', email: 'a2018200671@uwiener.edu.pe', folio: '2025.99043', fecha: '19/12/2025 18:00' }
          ]
        }
      ],
      
      // ---- Matriz de Roles y Permisos Institucionales (Gobierno de Accesos) ----
      matrizSeguridad: {
        modulos: [
          { id: 'catalogo', nombre: 'Catálogo de trámites' },
          { id: 'registrar', nombre: 'Registrar trámite (Mesa de partes / Asistido)' },
          { id: 'solicitudes', nombre: 'Vista de trámites (Bandeja Operativa)' },
          { id: 'flujos', nombre: 'Flujos de trámites' },
          { id: 'procesar', nombre: 'Procesar y estadísticas' },
          { id: 'reportes', nombre: 'Reportes y exportación CSV' },
          { id: 'tramites', nombre: 'Configuración de Trámites y Áreas' },
          { id: 'certificaciones', nombre: 'Certificaciones de Conocimiento' },
          { id: 'usuarios', nombre: 'Administrador de usuarios' },
          { id: 'seguridad', nombre: 'Seguridad y Políticas' }
        ],
        permisos: {
          administrativo: {
            catalogo: true, registrar: true, solicitudes: true, flujos: true,
            procesar: true, reportes: true, tramites: true, certificaciones: true,
            usuarios: false, seguridad: false
          },
          docente: {
            catalogo: true, registrar: false, solicitudes: true, flujos: false,
            procesar: false, reportes: false, tramites: false, certificaciones: false,
            usuarios: false, seguridad: false
          },
          director: {
            catalogo: true, registrar: true, solicitudes: true, flujos: true,
            procesar: true, reportes: true, tramites: true, certificaciones: true,
            usuarios: true, seguridad: true
          }
        }
      },
      sedesCatalogo: [
        '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima',
        '7803-1 --> LOCAL 2 / Av. Arequipa 440 Lima Centro',
        '7803-3 --> LOCAL 3 / Av. Arequipa 444 Lima Centro',
        '7803-4 --> CAMPUS VIRTUAL / Ventanilla Digital'
      ],

      // ---- Catálogo de Colaboradores / Personal Administrativo ----
      colaboradores: [
        { personal: '665092', paterno: 'ZORRILLA', materno: 'MORRIS', nombres: 'PAULA MAYRA JACKELINE', gerencia: 'Dirección de Bienestar Universitario', gerCodigo: 'W012', obs: '' },
        { personal: '800251', paterno: 'SANTA CRUZ', materno: 'CCORAHUA', nombres: 'ESTEFANY', gerencia: 'Jefatura De Call Center', gerCodigo: 'W045', obs: '' },
        { personal: '794673', paterno: 'SANTA CRUZ', materno: 'JARA', nombres: 'NAHUM', gerencia: 'Medicina Humana', gerCodigo: 'W093', obs: '' },
        { personal: '712149', paterno: 'SANTA CRUZ', materno: 'SALAZAR', nombres: 'JORGE ALFONSO', gerencia: 'Coord. Escuela De Posgrado', gerCodigo: 'W089', obs: '' },
        { personal: '722486', paterno: 'SANTAMARIA', materno: 'CALDERON', nombres: 'JHAN KARLO', gerencia: 'Project Manager Academico', gerCodigo: 'W157', obs: '' },
        { personal: '634370', paterno: 'CASTILLO', materno: 'DIAZ', nombres: 'YULL ADRIAN', gerencia: 'Registros Académicos', gerCodigo: 'W010', obs: '' },
        { personal: '494220', paterno: 'CHAVEZ', materno: 'CAPACOILA', nombres: 'CAROLINE MARTHA', gerencia: 'Registros Académicos', gerCodigo: 'W010', obs: '' },
        { personal: '589340', paterno: 'DOMINGUEZ', materno: 'LOPE', nombres: 'JUAN DAVID', gerencia: 'Registros Académicos', gerCodigo: 'W010', obs: '' },
        { personal: '543351', paterno: 'DURAND', materno: 'HUAMANI', nombres: 'CRISTIAN ALBERTO', gerencia: 'Registros Académicos', gerCodigo: 'W010', obs: '' },
        { personal: '611901', paterno: 'FAUSTOR', materno: 'MÜLLER', nombres: 'MIGUEL ANGEL', gerencia: 'Registros Académicos', gerCodigo: 'W010', obs: '' },
        { personal: '371258', paterno: 'GARAY', materno: 'ORBEGOSO', nombres: 'CARLA ANDREA', gerencia: 'Registros Académicos', gerCodigo: 'W010', obs: '' },
        { personal: '636671', paterno: 'GARCIA', materno: 'GRANDEZ', nombres: 'GIANELLA MAGDALENA', gerencia: 'Registros Académicos', gerCodigo: 'W010', obs: '' },
        { personal: '409812', paterno: 'MENDOZA', materno: 'RÍOS', nombres: 'CARLOS ALBERTO', gerencia: 'Registros Académicos', gerCodigo: 'W010', obs: '' },
        { personal: '412236', paterno: 'PAREDES', materno: 'SOTO', nombres: 'LUCÍA MARGARITA', gerencia: 'Grados y Títulos', gerCodigo: 'W014', obs: '' },
        { personal: '512903', paterno: 'QUISPE', materno: 'RODRIGUEZ', nombres: 'ANA MARÍA', gerencia: 'Soluciones Financieras', gerCodigo: 'W018', obs: '' }
      ],

      // ---- Áreas responsables del flujo de atención ----
      areas: [
        {
          id: 'A-001',
          codigo: 'A-001',
          institucion: 'Universidad Privada Norbert Wiener S.A.',
          nombre: 'Dirección de Bienestar Universitario',
          observacion: 'Gestión de servicios de salud, becas, deporte y acompañamiento estudiantil.',
          activo: true,
          fechaRegistro: '2022-06-10',
          sedes: [
            { id: 'SED-1', nombre: '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima', activo: true }
          ],
          responsables: [
            { id: 'RESP-01', personal: '665092', nombre: 'ZORRILLA MORRIS, PAULA MAYRA JACKELINE', sede: '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima', cargo: 'Responsable', activo: true }
          ]
        },
        {
          id: 'A-002',
          codigo: 'A-002',
          institucion: 'Universidad Privada Norbert Wiener S.A.',
          nombre: 'Jefatura de Responsabilidad Social',
          observacion: 'Supervisión de actividades de extensión comunitaria y voluntariado.',
          activo: true,
          fechaRegistro: '2022-06-10',
          sedes: [
            { id: 'SED-1', nombre: '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima', activo: true }
          ],
          responsables: [
            { id: 'RESP-02', personal: '412236', nombre: 'PAREDES SOTO, LUCÍA MARGARITA', sede: '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima', cargo: 'Coordinador', activo: true }
          ]
        },
        {
          id: 'A-003',
          codigo: 'A-003',
          institucion: 'Universidad Privada Norbert Wiener S.A.',
          nombre: 'Registros Académicos',
          observacion: 'Emisión de documentos oficiales, actas, convalidaciones y constancias.',
          activo: true,
          fechaRegistro: '2023-02-19',
          sedes: [
            { id: 'SED-1', nombre: '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima', activo: true },
            { id: 'SED-2', nombre: '7803-1 --> LOCAL 2 / Av. Arequipa 440 Lima Centro', activo: true }
          ],
          responsables: [
            { id: 'RESP-03', personal: '634370', nombre: 'CASTILLO DIAZ, YULL ADRIAN', sede: '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima', cargo: 'Responsable', activo: true },
            { id: 'RESP-04', personal: '494220', nombre: 'CHAVEZ CAPACOILA, CAROLINE MARTHA', sede: '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima', cargo: 'Responsable', activo: true },
            { id: 'RESP-05', personal: '589340', nombre: 'DOMINGUEZ LOPE, JUAN DAVID', sede: '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima', cargo: 'Responsable', activo: true },
            { id: 'RESP-06', personal: '543351', nombre: 'DURAND HUAMANI, CRISTIAN ALBERTO', sede: '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima', cargo: 'Responsable', activo: true },
            { id: 'RESP-07', personal: '611901', nombre: 'FAUSTOR MÜLLER, MIGUEL ANGEL', sede: '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima', cargo: 'Responsable', activo: true },
            { id: 'RESP-08', personal: '371258', nombre: 'GARAY ORBEGOSO, CARLA ANDREA', sede: '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima', cargo: 'Responsable', activo: true },
            { id: 'RESP-09', personal: '636671', nombre: 'GARCIA GRANDEZ, GIANELLA MAGDALENA', sede: '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima', cargo: 'Responsable', activo: true }
          ]
        },
        {
          id: 'A-004',
          codigo: 'A-004',
          institucion: 'Universidad Privada Norbert Wiener S.A.',
          nombre: 'Representante de Unidades Académicas',
          observacion: 'Validación de planes de estudio, directores de escuela y coordinadores.',
          activo: true,
          fechaRegistro: '2022-08-25',
          sedes: [
            { id: 'SED-1', nombre: '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima', activo: true }
          ],
          responsables: []
        },
        {
          id: 'A-005',
          codigo: 'A-005',
          institucion: 'Universidad Privada Norbert Wiener S.A.',
          nombre: 'Retención y Fidelización',
          observacion: 'Evaluación de beneficios socioeconómicos, becas y continuidad.',
          activo: true,
          fechaRegistro: '2022-06-10',
          sedes: [
            { id: 'SED-1', nombre: '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima', activo: true }
          ],
          responsables: [
            { id: 'RESP-10', personal: '722486', nombre: 'SANTAMARIA CALDERON, JHAN KARLO', sede: '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima', cargo: 'Responsable', activo: true }
          ]
        },
        {
          id: 'A-006',
          codigo: 'A-006',
          institucion: 'Universidad Privada Norbert Wiener S.A.',
          nombre: 'Soluciones Financieras',
          observacion: 'Validación de estado de cuenta, no adeudo, pasarela y aplicaciones de descuento.',
          activo: true,
          fechaRegistro: '2020-07-25',
          sedes: [
            { id: 'SED-1', nombre: '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima', activo: true }
          ],
          responsables: [
            { id: 'RESP-11', personal: '512903', nombre: 'QUISPE RODRIGUEZ, ANA MARÍA', sede: '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima', cargo: 'Responsable', activo: true }
          ]
        },
        {
          id: 'A-007',
          codigo: 'A-007',
          institucion: 'Universidad Privada Norbert Wiener S.A.',
          nombre: 'Grados y Títulos',
          observacion: 'Expedición de certificados integrales, constancias de egreso y títulos profesionales.',
          activo: true,
          fechaRegistro: '2022-05-15',
          sedes: [
            { id: 'SED-1', nombre: '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima', activo: true }
          ],
          responsables: [
            { id: 'RESP-12', personal: '412236', nombre: 'PAREDES SOTO, LUCÍA MARGARITA', sede: '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima', cargo: 'Responsable', activo: true }
          ]
        }
      ],

      // ---- Catálogo maestro de requisitos ----
      requisitos: [
        {
          id: 'REQ-001',
          codigo: 'REQ-001',
          titulo: 'Certificado de voluntariado',
          observacion: 'Constancia de horas de voluntariado emitida por la institución correspondiente.',
          requiereAdjunto: true,
          adjuntoNombre: 'Certificado_Voluntariado',
          formato: 'PDF',
          plantillaDoc: { nombre: 'Guia_Horas_Voluntariado_Institucional.pdf', tipo: 'PDF', peso: '142 KB', fecha: '2026-06-10' },
          activo: true,
          fechaRegistro: '2026-06-10'
        },
        {
          id: 'REQ-002',
          codigo: 'REQ-002',
          titulo: 'DNI del paciente / solicitante',
          observacion: 'Debe ser nítido. Copia legible de ambas caras del documento de identidad.',
          requiereAdjunto: true,
          adjuntoNombre: 'DNI_Solicitante',
          formato: 'PDF',
          plantillaDoc: null,
          activo: true,
          fechaRegistro: '2026-06-12'
        },
        {
          id: 'REQ-003',
          codigo: 'REQ-003',
          titulo: 'Fotografía formal fondo blanco',
          observacion: 'Fotografía tamaño carné en fondo blanco, vestimenta formal sin accesorios.',
          requiereAdjunto: true,
          adjuntoNombre: 'Foto_Carne',
          formato: 'JPG',
          plantillaDoc: null,
          activo: true,
          fechaRegistro: '2026-06-15'
        },
        {
          id: 'REQ-004',
          codigo: 'REQ-004',
          titulo: 'Declaración jurada de no adeudo',
          observacion: 'Acreditación de solvencia y regularización financiera ante tesorería.',
          requiereAdjunto: false,
          adjuntoNombre: '',
          formato: '',
          plantillaDoc: { nombre: 'Formato_Declaracion_Jurada_NoAdeudo_2026.docx', tipo: 'WORD', peso: '38 KB', fecha: '2026-06-18' },
          activo: true,
          fechaRegistro: '2026-06-18'
        },
        {
          id: 'REQ-005',
          codigo: 'REQ-005',
          titulo: 'Constancia de prácticas preprofesionales',
          observacion: 'Documento acreditativo validado por la dirección de escuela.',
          requiereAdjunto: true,
          adjuntoNombre: 'Constancia_Practicas',
          formato: 'PDF',
          plantillaDoc: { nombre: 'Ficha_Supervision_Practicas_Preprofesionales.xlsx', tipo: 'EXCEL', peso: '56 KB', fecha: '2026-06-20' },
          activo: true,
          fechaRegistro: '2026-06-20'
        }
      ],

      // ---- Catálogo de Conceptos de Caja / Facturación ----
      conceptos: [
        { codigo: '01010025', servicio: 'CONSTANCIA DE MATRÍCULA', monto: 25.00, obs: 'Caja regular' },
        { codigo: '01010040', servicio: 'CONSTANCIA DE TERCIO SUPERIOR', monto: 40.00, obs: 'Académico' },
        { codigo: '01010120', servicio: 'CERTIFICADO DE ESTUDIOS', monto: 120.00, obs: 'Por ciclo o global' },
        { codigo: '01010035', servicio: 'CARNÉ UNIVERSITARIO (DUPLICADO)', monto: 35.00, obs: 'Trámite SUNEDU' },
        { codigo: '51040115', servicio: 'ACTA DE SUSTENTACION DE TESIS', monto: 260.00, obs: 'US$ 70 aprox' },
        { codigo: '68010122', servicio: 'ACTUALIZACION EN NUTRICION CLINICA', monto: 0.00, obs: 'Informativo' },
        { codigo: '03030104', servicio: 'ADECUACION CURRICULAR - PREGRADO', monto: 153.00, obs: 'Fact. General' },
        { codigo: '03070322', servicio: 'ADECUACION CURRICULAR - SEGUNDA ESPECIALIDAD', monto: 155.00, obs: 'Fact. Público General' },
        { codigo: '51040402', servicio: 'ADECUACIÓN POSGRADO', monto: 120.00, obs: '' },
        { codigo: '08060120', servicio: 'ADECUACIÓN POSGRADO PRESENCIAL', monto: 120.00, obs: '' },
        { codigo: '07020111', servicio: 'ADMINISTRACIÓN DE LA CARRERA LABORAL', monto: 600.00, obs: '' },
        { codigo: '51020103', servicio: 'ADMISIÓN DOCTORADO', monto: 190.00, obs: 'US$ 50.47' },
        { codigo: '00000000', servicio: 'BECA IMPULSA 30% / COSTO CERO', monto: 0.00, obs: 'Trámite sin costo' }
      ],

      // ---- Usuarios del sistema ----
      usuarios: [
        {
          id: 'U-ALU-1', rol: 'alumno', nombre: 'María Fernanda Quispe', codigo: '2021100345',
          email: 'a2021100345@uwiener.edu.pe', dni: '72845109', telefono: '945112233', celular: '51945112233',
          institucion: 'Universidad Privada Norbert Wiener',
          carreras: ['Ingeniería de Sistemas e Informática', 'Ingeniería Industrial'],
          estado: 'activo',
          perfil: {
            nivel: 'pregrado',
            programa: 'Ingeniería de Sistemas e Informática',
            modalidad: 'Presencial',
            codigoPresencial: '59',
            ciclo: 8,
            creditos: 168,
            tercioSuperior: true,
            quintoSuperior: false,
            promedio: 16.8,
            deuda: 0.00,
            detalleDeuda: null
          },
          historialCursos: {
            // Módulo 1 (Ciclo VI): Gestión de Procesos y Datos Digitales
            IG7062: { codigo: 'IG7062', nombre: 'GESTIÓN DE PROCESOS DE NEGOCIO', ciclo: 3, creditaje: 4, tipo: 'O', nota: 16, estado: 'Aprobado' },
            IS6032: { codigo: 'IS6032', nombre: 'BASE DE DATOS', ciclo: 4, creditaje: 4, tipo: 'O', nota: 17, estado: 'Aprobado' },
            IS6051: { codigo: 'IS6051', nombre: 'SISTEMAS OPERATIVOS Y PROGRAMACIÓN', ciclo: 5, creditaje: 4, tipo: 'O', nota: 15, estado: 'Aprobado' },
            IS6053: { codigo: 'IS6053', nombre: 'ARQUITECTURA DE COMPUTADORAS', ciclo: 5, creditaje: 4, tipo: 'O', nota: 16, estado: 'Aprobado' },
            IS6066: { codigo: 'IS6066', nombre: 'REDES DE COMUNICACIÓN DE DATOS', ciclo: 6, creditaje: 4, tipo: 'O', nota: 18, estado: 'Aprobado' },
            // Módulo 2 (Ciclo VII): Tecnologías para Aplicaciones
            IS6041: { codigo: 'IS6041', nombre: 'INTRODUCCIÓN A LOS LENGUAJES DE PROGRAMACIÓN', ciclo: 5, creditaje: 4, tipo: 'O', nota: 17, estado: 'Aprobado' },
            IS6074: { codigo: 'IS6074', nombre: 'DESARROLLO DE APLICACIONES WEB', ciclo: 6, creditaje: 4, tipo: 'O', nota: 16, estado: 'Aprobado' },
            IS6081: { codigo: 'IS6081', nombre: 'DESARROLLO DE APLICACIONES MÓVILES', ciclo: 7, creditaje: 4, tipo: 'O', nota: 17, estado: 'Aprobado' },
            IS6065: { codigo: 'IS6065', nombre: 'CIRCUITOS DIGITALES Y ELECTRÓNICOS', ciclo: 6, creditaje: 4, tipo: 'O', nota: 15, estado: 'Aprobado' },
            IS6071: { codigo: 'IS6071', nombre: 'INTERNET DE LAS COSAS', ciclo: 7, creditaje: 4, tipo: 'O', nota: 16, estado: 'Aprobado' },
            // Módulo 3 (Ciclo VIII): Dirección de Proyectos Tecnológicos
            IS6052: { codigo: 'IS6052', nombre: 'SOFTWARE I: PROCESO PERSONAL Y CALIDAD', ciclo: 4, creditaje: 4, tipo: 'O', nota: 16, estado: 'Aprobado' },
            IS6063: { codigo: 'IS6063', nombre: 'SOFTWARE II: DISEÑO Y PROCESO', ciclo: 5, creditaje: 4, tipo: 'O', nota: 17, estado: 'Aprobado' },
            IS6064: { codigo: 'IS6064', nombre: 'SOFTWARE III: CONSTRUCCIÓN Y TRANSICIÓN', ciclo: 6, creditaje: 4, tipo: 'O', nota: 16, estado: 'Aprobado' },
            IS6077: { codigo: 'IS6077', nombre: 'SOFTWARE IV: PROYECTO INTEGRADOR', ciclo: 7, creditaje: 4, tipo: 'O', nota: 18, estado: 'Aprobado' },
            IS6082: { codigo: 'IS6082', nombre: 'SOFTWARE V: PROCESOS Y GESTIÓN DE PROYECTOS', ciclo: 8, creditaje: 4, tipo: 'O', nota: 17, estado: 'Aprobado' }
          }
        },
        {
          id: 'U-ALU-ISI-2', rol: 'alumno', nombre: 'HUAMÁN CASTRO, Rodrigo Alonso', codigo: '2021200412',
          email: 'a2021200412@uwiener.edu.pe', dni: '73019284', telefono: '984120934', celular: '51984120934',
          institucion: 'Universidad Privada Norbert Wiener',
          carreras: ['Ingeniería de Sistemas e Informática'],
          estado: 'activo',
          perfil: {
            nivel: 'pregrado',
            programa: 'Ingeniería de Sistemas e Informática',
            modalidad: 'Presencial',
            codigoPresencial: '59',
            ciclo: 8,
            creditos: 164,
            tercioSuperior: false,
            quintoSuperior: false,
            promedio: 15.8,
            deuda: 480.00,
            detalleDeuda: 'Cuotas 4 y 5 de pensión académica vencidas (S/ 480.00)'
          },
          historialCursos: {
            IG7062: { codigo: 'IG7062', nombre: 'GESTIÓN DE PROCESOS DE NEGOCIO', ciclo: 3, creditaje: 4, tipo: 'O', nota: 15, estado: 'Aprobado' },
            IS6032: { codigo: 'IS6032', nombre: 'BASE DE DATOS', ciclo: 4, creditaje: 4, tipo: 'O', nota: 16, estado: 'Aprobado' },
            IS6051: { codigo: 'IS6051', nombre: 'SISTEMAS OPERATIVOS Y PROGRAMACIÓN', ciclo: 5, creditaje: 4, tipo: 'O', nota: 17, estado: 'Aprobado' },
            IS6053: { codigo: 'IS6053', nombre: 'ARQUITECTURA DE COMPUTADORAS', ciclo: 5, creditaje: 4, tipo: 'O', nota: 16, estado: 'Aprobado' },
            IS6066: { codigo: 'IS6066', nombre: 'REDES DE COMUNICACIÓN DE DATOS', ciclo: 6, creditaje: 4, tipo: 'O', nota: 15, estado: 'Aprobado' }
          }
        },
        {
          id: 'U-ALU-ISI-3', rol: 'alumno', nombre: 'MÉNDEZ TELLO, Valeria Lucía', codigo: '2022100874',
          email: 'a2022100874@uwiener.edu.pe', dni: '75920145', telefono: '976341209', celular: '51976341209',
          institucion: 'Universidad Privada Norbert Wiener',
          carreras: ['Ingeniería de Sistemas e Informática'],
          estado: 'activo',
          perfil: {
            nivel: 'pregrado',
            programa: 'Ingeniería de Sistemas e Informática',
            modalidad: 'Presencial',
            codigoPresencial: '59',
            ciclo: 7,
            creditos: 142,
            tercioSuperior: false,
            quintoSuperior: false,
            promedio: 14.2,
            deuda: 0.00,
            detalleDeuda: null
          },
          historialCursos: {
            IG7062: { codigo: 'IG7062', nombre: 'GESTIÓN DE PROCESOS DE NEGOCIO', ciclo: 3, creditaje: 4, tipo: 'O', nota: 12, estado: 'Aprobado con observación (Nota < 14)' },
            IS6032: { codigo: 'IS6032', nombre: 'BASE DE DATOS', ciclo: 4, creditaje: 4, tipo: 'O', nota: 16, estado: 'Aprobado' },
            IS6051: { codigo: 'IS6051', nombre: 'SISTEMAS OPERATIVOS Y PROGRAMACIÓN', ciclo: 5, creditaje: 4, tipo: 'O', nota: 14, estado: 'Aprobado' },
            IS6053: { codigo: 'IS6053', nombre: 'ARQUITECTURA DE COMPUTADORAS', ciclo: 5, creditaje: 4, tipo: 'O', nota: 15, estado: 'Aprobado' },
            IS6066: { codigo: 'IS6066', nombre: 'REDES DE COMUNICACIÓN DE DATOS', ciclo: 6, creditaje: 4, tipo: 'O', nota: 16, estado: 'Aprobado' }
          }
        },
        {
          id: 'U-ALU-ISI-4', rol: 'alumno', nombre: 'TORRES VEGA, Sebastián Andrés', codigo: '2020100589',
          email: 'a2020100589@uwiener.edu.pe', dni: '71829034', telefono: '933221100', celular: '51933221100',
          institucion: 'Universidad Privada Norbert Wiener',
          carreras: ['Ingeniería de Sistemas e Informática'],
          estado: 'activo',
          perfil: {
            nivel: 'pregrado',
            programa: 'Ingeniería de Sistemas e Informática',
            modalidad: 'Presencial',
            codigoPresencial: '59',
            ciclo: 9,
            creditos: 190,
            tercioSuperior: true,
            quintoSuperior: false,
            promedio: 16.0,
            deuda: 0.00,
            detalleDeuda: null
          },
          historialCursos: {
            IG7062: { codigo: 'IG7062', nombre: 'GESTIÓN DE PROCESOS DE NEGOCIO', ciclo: 3, creditaje: 4, tipo: 'O', nota: 16, estado: 'Aprobado' },
            IS6032: { codigo: 'IS6032', nombre: 'BASE DE DATOS', ciclo: 4, creditaje: 4, tipo: 'O', nota: 17, estado: 'Aprobado' },
            IS6051: { codigo: 'IS6051', nombre: 'SISTEMAS OPERATIVOS Y PROGRAMACIÓN', ciclo: 5, creditaje: 4, tipo: 'O', nota: 15, estado: 'Aprobado' },
            IS6053: { codigo: 'IS6053', nombre: 'ARQUITECTURA DE COMPUTADORAS', ciclo: 5, creditaje: 4, tipo: 'O', nota: 16, estado: 'Aprobado' },
            IS6066: { codigo: 'IS6066', nombre: 'REDES DE COMUNICACIÓN DE DATOS', ciclo: 6, creditaje: 4, tipo: 'O', nota: 18, estado: 'Aprobado' }
          }
        },
        {
          id: 'U-ALU-ISI-5', rol: 'alumno', nombre: 'PAREDES NÚÑEZ, Andrea Jimena', codigo: '2021100998',
          email: 'a2021100998@uwiener.edu.pe', dni: '74819203', telefono: '955102938', celular: '51955102938',
          institucion: 'Universidad Privada Norbert Wiener',
          carreras: ['Ingeniería de Sistemas e Informática'],
          estado: 'activo',
          perfil: {
            nivel: 'pregrado',
            programa: 'Ingeniería de Sistemas e Informática',
            modalidad: 'Semipresencial',
            codigoSemipresencial: '2120',
            ciclo: 8,
            creditos: 168,
            tercioSuperior: true,
            quintoSuperior: true,
            promedio: 17.4,
            deuda: 0.00,
            detalleDeuda: null
          },
          historialCursos: {
            IG7062: { codigo: 'IG7062', nombre: 'GESTIÓN DE PROCESOS DE NEGOCIO', ciclo: 3, creditaje: 4, tipo: 'O', nota: 18, estado: 'Aprobado' },
            IS6032: { codigo: 'IS6032', nombre: 'BASE DE DATOS', ciclo: 4, creditaje: 4, tipo: 'O', nota: 16, estado: 'Aprobado' },
            IS6051: { codigo: 'IS6051', nombre: 'SISTEMAS OPERATIVOS Y PROGRAMACIÓN', ciclo: 5, creditaje: 4, tipo: 'O', nota: 17, estado: 'Aprobado' },
            IS6053: { codigo: 'IS6053', nombre: 'ARQUITECTURA DE COMPUTADORAS', ciclo: 5, creditaje: 4, tipo: 'O', nota: 19, estado: 'Aprobado' },
            IS6066: { codigo: 'IS6066', nombre: 'REDES DE COMUNICACIÓN DE DATOS', ciclo: 6, creditaje: 4, tipo: 'O', nota: 17, estado: 'Aprobado' },
            // Módulo 2 (Ciclo VII): Tecnologías para Aplicaciones
            IS6041: { codigo: 'IS6041', nombre: 'INTRODUCCIÓN A LOS LENGUAJES DE PROGRAMACIÓN', ciclo: 5, creditaje: 4, tipo: 'O', nota: 17, estado: 'Aprobado' },
            IS6074: { codigo: 'IS6074', nombre: 'DESARROLLO DE APLICACIONES WEB', ciclo: 6, creditaje: 4, tipo: 'O', nota: 18, estado: 'Aprobado' },
            IS6081: { codigo: 'IS6081', nombre: 'DESARROLLO DE APLICACIONES MÓVILES', ciclo: 7, creditaje: 4, tipo: 'O', nota: 16, estado: 'Aprobado' },
            IS6065: { codigo: 'IS6065', nombre: 'CIRCUITOS DIGITALES Y ELECTRÓNICOS', ciclo: 6, creditaje: 4, tipo: 'O', nota: 16, estado: 'Aprobado' },
            IS6071: { codigo: 'IS6071', nombre: 'INTERNET DE LAS COSAS', ciclo: 7, creditaje: 4, tipo: 'O', nota: 17, estado: 'Aprobado' }
          }
        },
        {
          id: 'U-ALU-IND-1', rol: 'alumno', nombre: 'GARCÍA SALAZAR, Diego Alejandro', codigo: '2021102140',
          email: 'a2021102140@uwiener.edu.pe', dni: '73419208', telefono: '962441120', celular: '51962441120',
          institucion: 'Universidad Privada Norbert Wiener',
          carreras: ['Ingeniería Industrial y de Gestión Empresarial'],
          estado: 'activo',
          perfil: {
            nivel: 'pregrado',
            programa: 'Ingeniería Industrial y de Gestión Empresarial',
            modalidad: 'Presencial',
            codigoPresencial: '68',
            ciclo: 8,
            creditos: 166,
            tercioSuperior: true,
            quintoSuperior: false,
            promedio: 16.4,
            deuda: 0.00,
            detalleDeuda: null
          },
          historialCursos: {
            IN5011: { codigo: 'IN5011', nombre: 'INGENIERÍA DE MÉTODOS Y TIEMPOS', ciclo: 4, creditaje: 4, tipo: 'O', nota: 16, estado: 'Aprobado' },
            IN5024: { codigo: 'IN5024', nombre: 'CONTROL ESTADÍSTICO DE LA CALIDAD', ciclo: 5, creditaje: 4, tipo: 'O', nota: 17, estado: 'Aprobado' },
            IN5032: { codigo: 'IN5032', nombre: 'GESTIÓN DE OPERACIONES INDUSTRIALES', ciclo: 6, creditaje: 4, tipo: 'O', nota: 16, estado: 'Aprobado' },
            IN5040: { codigo: 'IN5040', nombre: 'SEGURIDAD Y SALUD OCUPACIONAL', ciclo: 6, creditaje: 3, tipo: 'O', nota: 15, estado: 'Aprobado' },
            IN6012: { codigo: 'IN6012', nombre: 'GESTIÓN DE LA CADENA DE SUMINISTRO', ciclo: 7, creditaje: 4, tipo: 'O', nota: 17, estado: 'Aprobado' },
            IN6025: { codigo: 'IN6025', nombre: 'PLANEAMIENTO Y CONTROL DE INVENTARIOS', ciclo: 7, creditaje: 4, tipo: 'O', nota: 16, estado: 'Aprobado' },
            IN6038: { codigo: 'IN6038', nombre: 'LOGÍSTICA Y DISTRIBUCIÓN INTERNACIONAL', ciclo: 8, creditaje: 4, tipo: 'O', nota: 16, estado: 'Aprobado' },
            IN6044: { codigo: 'IN6044', nombre: 'SIMULACIÓN DE PROCESOS INDUSTRIALES', ciclo: 8, creditaje: 4, tipo: 'O', nota: 17, estado: 'Aprobado' }
          }
        },
        {
          id: 'U-ALU-IND-2', rol: 'alumno', nombre: 'LOZANO PEÑA, Sofía Valentina', codigo: '2022103088',
          email: 'a2022103088@uwiener.edu.pe', dni: '74901235', telefono: '954882190', celular: '51954882190',
          institucion: 'Universidad Privada Norbert Wiener',
          carreras: ['Ingeniería Industrial y de Gestión Empresarial'],
          estado: 'activo',
          perfil: {
            nivel: 'pregrado',
            programa: 'Ingeniería Industrial y de Gestión Empresarial',
            modalidad: 'Semipresencial',
            codigoSemipresencial: '2121',
            ciclo: 7,
            creditos: 140,
            tercioSuperior: false,
            quintoSuperior: false,
            promedio: 15.8,
            deuda: 0.00,
            detalleDeuda: null
          },
          historialCursos: {
            IN5011: { codigo: 'IN5011', nombre: 'INGENIERÍA DE MÉTODOS Y TIEMPOS', ciclo: 4, creditaje: 4, tipo: 'O', nota: 15, estado: 'Aprobado' },
            IN5024: { codigo: 'IN5024', nombre: 'CONTROL ESTADÍSTICO DE LA CALIDAD', ciclo: 5, creditaje: 4, tipo: 'O', nota: 16, estado: 'Aprobado' },
            IN5032: { codigo: 'IN5032', nombre: 'GESTIÓN DE OPERACIONES INDUSTRIALES', ciclo: 6, creditaje: 4, tipo: 'O', nota: 16, estado: 'Aprobado' },
            IN5040: { codigo: 'IN5040', nombre: 'SEGURIDAD Y SALUD OCUPACIONAL', ciclo: 6, creditaje: 3, tipo: 'O', nota: 16, estado: 'Aprobado' }
          }
        },
        {
          id: 'U-ALU-ADNI-1', rol: 'alumno', nombre: 'CASTILLO HERRERA, Lucía Fernanda', codigo: '2021104415',
          email: 'a2021104415@uwiener.edu.pe', dni: '72984511', telefono: '971230456', celular: '51971230456',
          institucion: 'Universidad Privada Norbert Wiener',
          carreras: ['Administración y Negocios Internacionales'],
          estado: 'activo',
          perfil: {
            nivel: 'pregrado',
            programa: 'Administración y Negocios Internacionales',
            modalidad: 'Presencial',
            codigoPresencial: '1',
            ciclo: 8,
            creditos: 168,
            tercioSuperior: true,
            quintoSuperior: true,
            promedio: 16.9,
            deuda: 0.00,
            detalleDeuda: null
          },
          historialCursos: {
            AN4011: { codigo: 'AN4011', nombre: 'FUNDAMENTOS DE COMERCIO EXTERIOR', ciclo: 4, creditaje: 4, tipo: 'O', nota: 16, estado: 'Aprobado' },
            AN5022: { codigo: 'AN5022', nombre: 'GESTIÓN ADUANERA Y ARANCELARIA', ciclo: 5, creditaje: 4, tipo: 'O', nota: 17, estado: 'Aprobado' },
            AN6031: { codigo: 'AN6031', nombre: 'COSTOS Y COTIZACIONES INTERNACIONALES', ciclo: 6, creditaje: 4, tipo: 'O', nota: 16, estado: 'Aprobado' },
            AN6039: { codigo: 'AN6039', nombre: 'CONTRATOS Y MEDIOS DE PAGO GLOBALES', ciclo: 6, creditaje: 3, tipo: 'O', nota: 16, estado: 'Aprobado' },
            AN7014: { codigo: 'AN7014', nombre: 'INTELIGENCIA COMERCIAL INTERNACIONAL', ciclo: 7, creditaje: 4, tipo: 'O', nota: 17, estado: 'Aprobado' },
            AN7026: { codigo: 'AN7026', nombre: 'FINANZAS INTERNACIONALES', ciclo: 7, creditaje: 4, tipo: 'O', nota: 16, estado: 'Aprobado' },
            AN8033: { codigo: 'AN8033', nombre: 'MARKETING INTERNACIONAL', ciclo: 8, creditaje: 4, tipo: 'O', nota: 18, estado: 'Aprobado' },
            AN8042: { codigo: 'AN8042', nombre: 'PLAN DE NEGOCIOS DE EXPORTACIÓN', ciclo: 8, creditaje: 4, tipo: 'O', nota: 17, estado: 'Aprobado' }
          }
        },
        ...buildExtraCertStudents(),
        {
          id: 'U-ALU-ISI-6', rol: 'alumno', nombre: 'CHAUCA MORALES, Kevin Joel', codigo: '2023101230',
          email: 'a2023101230@uwiener.edu.pe', dni: '76102938', telefono: '940129481', celular: '51940129481',
          institucion: 'Universidad Privada Norbert Wiener',
          carreras: ['Ingeniería de Sistemas e Informática'],
          estado: 'activo',
          perfil: {
            nivel: 'pregrado',
            programa: 'Ingeniería de Sistemas e Informática',
            modalidad: 'Presencial',
            codigoPresencial: '59',
            ciclo: 5,
            creditos: 104,
            tercioSuperior: false,
            quintoSuperior: false,
            promedio: 15.2,
            deuda: 0.00,
            detalleDeuda: null
          },
          historialCursos: {
            IG7062: { codigo: 'IG7062', nombre: 'GESTIÓN DE PROCESOS DE NEGOCIO', ciclo: 3, creditaje: 4, tipo: 'O', nota: 15, estado: 'Aprobado' },
            IS6032: { codigo: 'IS6032', nombre: 'BASE DE DATOS', ciclo: 4, creditaje: 4, tipo: 'O', nota: 16, estado: 'Aprobado' },
            IS6051: { codigo: 'IS6051', nombre: 'SISTEMAS OPERATIVOS Y PROGRAMACIÓN', ciclo: 5, creditaje: 4, tipo: 'O', nota: 15, estado: 'Aprobado' },
            IS6053: { codigo: 'IS6053', nombre: 'ARQUITECTURA DE COMPUTADORAS', ciclo: 5, creditaje: 4, tipo: 'O', nota: 14, estado: 'Aprobado' }
            // IS6066 no cursado aún (pertenece a ciclo 6)
          }
        },
        {
          id: 'U-ADM-1', rol: 'administrativo', nombre: 'Carlos Mendoza Ríos', codigo: 'ADM-0091',
          email: 'c.mendoza@uwiener.edu.pe', dni: '40981233', estado: 'activo', area: 'Registros Académicos',
          cargo: 'Jefatura Operativa de Registros', sede: '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima',
          permisos: ['tramites', 'solicitudes', 'flujos', 'procesar', 'reportes', 'registrar', 'certificaciones']
        },
        {
          id: 'U-ADM-2', rol: 'administrativo', nombre: 'Paula Mayra Jackeline Zorrilla Morris', codigo: 'ADM-665092',
          email: 'p.zorrilla@uwiener.edu.pe', dni: '43881290', estado: 'activo', area: 'Dirección de Bienestar Universitario',
          cargo: 'Responsable de Becas y Bienestar', sede: '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima',
          permisos: ['catalogo', 'solicitudes', 'reportes']
        },
        {
          id: 'U-ADM-3', rol: 'administrativo', nombre: 'Lucía Margarita Paredes Soto', codigo: 'ADM-412236',
          email: 'l.paredes@uwiener.edu.pe', dni: '41223655', estado: 'activo', area: 'Grados y Títulos',
          cargo: 'Coordinadora de Grados y Títulos', sede: '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima',
          permisos: ['catalogo', 'solicitudes', 'procesar', 'reportes']
        },
        {
          id: 'U-DOC-1', rol: 'docente', nombre: 'Dr. Jorge Alfonso Santa Cruz Salazar', codigo: 'DOC-712149',
          email: 'j.santacruz@uwiener.edu.pe', dni: '09841235', estado: 'activo', area: 'Representante de Unidades Académicas',
          cargo: 'Docente Evaluador / Coordinador Posgrado', sede: '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima',
          permisos: ['catalogo', 'solicitudes']
        },
        {
          id: 'U-DOC-2', rol: 'docente', nombre: 'Dr. Nahum Santa Cruz Jara', codigo: 'DOC-794673',
          email: 'n.santacruz@uwiener.edu.pe', dni: '10842299', estado: 'activo', area: 'Dirección de Escuela de Medicina Humana',
          cargo: 'Docente Dictaminador de Cursos', sede: '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima',
          permisos: ['catalogo', 'solicitudes']
        },
        {
          id: 'U-DOC-3', rol: 'docente', nombre: 'Mg. Jhan Karlo Santamaria Calderon', codigo: 'DOC-722486',
          email: 'j.santamaria@uwiener.edu.pe', dni: '72248610', estado: 'activo', area: 'Representante de Unidades Académicas',
          cargo: 'Docente Revisor Curricular', sede: '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima',
          permisos: ['catalogo', 'solicitudes']
        },
        {
          id: 'U-DIR-1', rol: 'director', nombre: 'Dr. Miguel Angel Faustor Müller', codigo: 'DIR-611901',
          email: 'm.faustor@uwiener.edu.pe', dni: '40119022', estado: 'activo', area: 'Registros Académicos',
          cargo: 'Director de Registros Académicos', sede: '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima',
          permisos: ['catalogo', 'registrar', 'solicitudes', 'flujos', 'procesar', 'reportes', 'tramites', 'certificaciones', 'usuarios', 'seguridad']
        },
        {
          id: 'U-DIR-2', rol: 'director', nombre: 'Dra. Gianella Magdalena Garcia Grandez', codigo: 'DIR-636671',
          email: 'g.garcia@uwiener.edu.pe', dni: '42119933', estado: 'activo', area: 'Dirección de Escuela de Medicina Humana',
          cargo: 'Directora de Escuela', sede: '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima',
          permisos: ['catalogo', 'solicitudes', 'flujos', 'procesar', 'reportes', 'tramites', 'usuarios']
        },
        {
          id: 'U-DEC-1', rol: 'director', subrol: 'decano', nombre: 'Dr. Augusto Salcedo Vílchez', codigo: 'DEC-330211',
          email: 'a.salcedo@uwiener.edu.pe', dni: '08129481', estado: 'activo', area: 'Decanato de Facultad',
          cargo: 'Decano de la Facultad de Ingeniería y Negocios', sede: '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima',
          permisos: ['catalogo', 'registrar', 'solicitudes', 'flujos', 'procesar', 'reportes', 'tramites', 'certificaciones', 'usuarios', 'seguridad']
        },
        {
          id: 'U-ALU-2', rol: 'alumno', nombre: 'José Antonio Ramos', codigo: '2019054420',
          email: 'a2019054420@uwiener.edu.pe', dni: '70112458', telefono: '987654321', celular: '51987654321',
          institucion: 'Universidad Privada Norbert Wiener',
          carreras: ['Administración'],
          estado: 'activo',
          perfil: { nivel: 'pregrado', programa: 'Administración', ciclo: 10, creditos: 210, tercioSuperior: false, quintoSuperior: false, promedio: 13.8 }
        },
        {
          id: 'U-ALU-3', rol: 'alumno', nombre: 'RODRIGUEZ LOPEZ, Camila Fernanda', codigo: '2025101851',
          email: 'camilarodriguez040607@gmail.com', dni: '70703892', telefono: '976220435', celular: '51970530682',
          institucion: 'Universidad Privada Norbert Wiener',
          carreras: ['Administración Y Marketing', 'Negocios Internacionales'],
          estado: 'activo',
          perfil: { nivel: 'pregrado', programa: 'Administración Y Marketing', ciclo: 4, creditos: 82, tercioSuperior: false, quintoSuperior: false, promedio: 14.8 }
        },
        {
          id: 'U-ALU-4', rol: 'alumno', nombre: 'RAYME ORE, Karina Anali', codigo: 'C03AE04204',
          email: 'karyray8@gmail.com', dni: '42579879', telefono: '977812174', celular: '977812174',
          institucion: 'Instituto de Educación Superior Daniel Alcides Carrión',
          carreras: ['Drenaje Linfático', 'Podología Clínica y Estética Avanzada'],
          estado: 'activo',
          perfil: { nivel: 'pregrado', programa: 'Drenaje Linfático', ciclo: 4, creditos: 72, tercioSuperior: false, quintoSuperior: false, promedio: 15.0 }
        },
        {
          id: 'U-ALU-5', rol: 'alumno', nombre: 'VALVERDE SOTO, Brandon Alexis', codigo: 'C02TF01982',
          email: 'b.valverde@carrion.edu.pe', dni: '74892110', telefono: '961234567', celular: '51961234567',
          institucion: 'Instituto de Educación Superior Daniel Alcides Carrión',
          carreras: ['Enfermería Técnica', 'Farmacia Técnica'],
          estado: 'activo',
          perfil: { nivel: 'pregrado', programa: 'Enfermería Técnica', ciclo: 6, creditos: 110, tercioSuperior: true, quintoSuperior: false, promedio: 16.8 }
        },
        {
          id: 'U-ALU-6', rol: 'alumno', nombre: 'SALAZAR CORDOVA, Patricia Elena', codigo: '2023104512',
          email: 'p.salazar@uwiener.edu.pe', dni: '71239845', telefono: '955443322', celular: '51955443322',
          institucion: 'Universidad Privada Norbert Wiener',
          carreras: ['Medicina Humana'],
          estado: 'activo',
          perfil: { nivel: 'pregrado', programa: 'Medicina Humana', ciclo: 5, creditos: 118, tercioSuperior: true, quintoSuperior: false, promedio: 16.0 }
        },
        {
          id: 'U-ADM-2', rol: 'administrativo', nombre: 'Lucía Paredes Soto', codigo: 'ADM-0102',
          email: 'l.paredes@uwiener.edu.pe', dni: '41223678', estado: 'inactivo', area: 'Grados y Títulos',
          permisos: ['tramites', 'solicitudes']
        },
        {
          id: 'U-ADM-3', rol: 'administrativo', nombre: 'Giancarlo Santa María Calderón', codigo: 'ADM-0115',
          email: 'g.santamaria@uwiener.edu.pe', dni: '45678901', estado: 'activo', area: 'Retención y Fidelización',
          permisos: ['tramites', 'solicitudes']
        }
      ],

      // ---- Solicitudes realizadas por alumnos (Catálogo Vista de Trámites) ----
      solicitudes: [
        {
          id: '2026.11024',
          ticket: '2026.11024',
          sedeCodigo: '7803-2',
          sede: '7803-2 - Jr. Larrabure y Unanue 110 Santa Beatriz, Lima',
          institucion: 'Universidad Norbert Wiener',
          tramiteId: 'T-010',
          tramiteNombre: 'Certificación Progresiva: Certificación en "Gestión de Procesos y Datos Digitales"',
          certificacionId: 'CP-ISI-01',
          certificacionTitulo: 'Certificación en "Gestión de Procesos y Datos Digitales"',
          carrera: 'Ingeniería de Sistemas e Informática',
          periodo: '2026-I',
          seccion: '6SI01',
          alumnoId: 'U-ALU-ISI-4',
          alumnoCodigo: '2020100589',
          alumnoNombre: 'TORRES VEGA, Sebastián Andrés',
          alumnoDni: '71829034',
          alumnoEmail: 'a2020100589@uwiener.edu.pe',
          alumnoTelefono: '933221100',
          alumnoCelular: '51933221100',
          estado: 'Emitido',
          activo: true,
          fecha: '2026-07-15',
          fechaHora: '2026-07-15 04:30:00 PM',
          costo: 0.00,
          conceptoCodigo: '01020120',
          origen: 'Emisión Masiva Admin - Gratuita',
          loteId: 'LOTE-2026-I-ISI',
          pago: {
            estado: 'exonerado',
            obligacionGenerada: false,
            monto: 0.00,
            metodo: 'Gratuito - Emisión Institucional Masiva',
            carrera: 'Ingeniería de Sistemas e Informática',
            nroDocumento: 'GRATUITO-MASIVO-2026-I',
            operacion: 'INST-2026-CP-11024'
          },
          detalle: 'Emisión masiva institucional de cierre de ciclo 2026-I.',
          requisitos: [],
          proceso: [
            { orden: 1, area: 'Registros Académicos', plazoHoras: 0, diasRetraso: 0, observacionInterna: 'Emisión masiva de cierre de ciclo aprobada.', estado: 'Atendido', fechaAtencion: '2026-07-15' }
          ],
          mensajeSolicitante: 'Tu Certificación Progresiva fue emitida de forma gratuita institucional y enviada a tu correo a2020100589@uwiener.edu.pe.',
          historial: [
            { estado: 'Emitido', fecha: '2026-07-15 04:30', nota: 'Emisión masiva de cierre de ciclo 2026-I. Enviado a correo a2020100589@uwiener.edu.pe', usuario: 'Carlos Mendoza Ríos (Registros Académicos)' }
          ]
        },
        {
          id: '2026.43545',
          ticket: '2026.43545',
          sedeCodigo: '7803-2',
          sede: '7803-2 - Jr. Larrabure y Unanue 110 Santa Beatriz, Lima',
          institucion: 'Universidad Norbert Wiener',
          tramiteId: 'T-010',
          tramiteNombre: 'Certificación Progresiva: Excel Intermedio',
          certificacionId: 'CP-003',
          certificacionTitulo: 'Excel Intermedio',
          carrera: 'INGENIERÍA DE SISTEMAS',
          periodo: '2026-1',
          seccion: '8SI01',
          alumnoId: 'U-ALU-1',
          alumnoCodigo: '2021100345',
          alumnoNombre: 'María Fernanda Quispe',
          alumnoDni: '72845109',
          alumnoEmail: 'a2021100345@uwiener.edu.pe',
          alumnoTelefono: '945112233',
          alumnoCelular: '51945112233',
          estado: 'Emitido',
          activo: true,
          fecha: '2026-08-20',
          fechaHora: '2026-08-20 11:30:00 AM',
          costo: 120.00,
          conceptoCodigo: '01020120',
          pago: {
            estado: 'pagado',
            obligacionGenerada: true,
            monto: 120.00,
            metodo: 'Tarjeta de Crédito / Débito (Niubiz)',
            carrera: 'Ingeniería de Sistemas',
            nroDocumento: 'NB-889104',
            operacion: 'NB-889104',
            fechaPago: '2026-08-20'
          },
          detalle: 'Certificación progresiva modular de competencias en Excel Intermedio.',
          requisitos: [],
          proceso: [
            { orden: 1, area: 'Registros Académicos', plazoHoras: 24, diasRetraso: 0, observacionInterna: 'Requisitos y notas validadas.', estado: 'Atendido', fechaAtencion: '2026-08-20' }
          ],
          mensajeSolicitante: 'Tu Certificación Progresiva ha sido emitida y enviada a tu correo institucional. Ya se encuentra disponible para descarga en Mis documentos.',
          historial: [
            { estado: 'Pendiente de pago', fecha: '2026-08-20 11:25', nota: 'Solicitud registrada por el alumno' },
            { estado: 'En revisión', fecha: '2026-08-20 11:28', nota: 'Pago confirmado vía Niubiz (Op. NB-889104)' },
            { estado: 'Emitido', fecha: '2026-08-20 11:30', nota: 'Certificado oficial generado con firma digital y enviado a a2021100345@uwiener.edu.pe' }
          ]
        },

        {
          id: '2026.43532',
          ticket: '2026.43532',
          sedeCodigo: '7808',
          sede: '7808 - Av. Petit Thouars Nº 397 Lima',
          institucion: 'I.E.S. Particular Daniel Alcides Carrión',
          tramiteId: 'T-008',
          tramiteNombre: 'Certificado de Formación Continua (S1)',
          carrera: 'DRENAJE LINFÁTICO',
          periodo: '2026-2',
          seccion: '4DL12',
          alumnoId: 'C03AE04204',
          alumnoCodigo: 'C03AE04204',
          alumnoNombre: 'RAYME ORE, Karina Anali',
          alumnoDni: '42579879',
          alumnoEmail: 'karyray8@gmail.com',
          alumnoTelefono: '977812174',
          alumnoCelular: '977812174',
          estado: 'Solicitado',
          activo: true,
          fecha: '2026-09-25',
          fechaHora: '2026-09-25 10:15:20 PM',
          costo: 150.00,
          conceptoCodigo: '33020109',
          pago: {
            estado: 'pendiente',
            obligacionGenerada: false,
            monto: 150.00,
            carrera: 'Drenaje Linfático',
            nroDocumento: '-',
            fechaPago: null,
            fechaObligacion: null
          },
          detalle: 'Solicito la expedición de mi certificado de formación continua del módulo de drenaje linfático.',
          requisitos: [
            {
              id: 'REQ-01',
              orden: 1,
              titulo: 'Fotografía, tamaño pasaporte, papel mate, fondo blanco, con la indumentaria de la especialidad o vestimenta formal, ángulo frontal/normal, no selfi, no lentes, no gorra, no piercing.',
              archivo: 'FOTO.jpg',
              tipoArchivo: 'JPG',
              cumple: false,
              especificacion: 'Tamaño: máximo 1MB, Tipo: JPG, Nombre: FOTO.jpg'
            },
            {
              id: 'REQ-02',
              orden: 2,
              titulo: 'Documento de Identidad Vigente',
              archivo: 'DNI.pdf',
              tipoArchivo: 'PDF',
              cumple: false,
              especificacion: 'Tamaño: máximo 2MB, Tipo: PDF, Nombre: DNI.pdf'
            }
          ],
          proceso: [
            { orden: 1, area: 'Registros Académicos', plazoHoras: 48, diasRetraso: 0, observacionInterna: '', estado: 'Pendiente', fechaAtencion: null }
          ],
          mensajeSolicitante: '',
          historial: [
            { estado: 'Solicitado', fecha: '2026-09-25 10:15', nota: 'Solicitud registrada por el alumno' }
          ]
        },
        {
          id: '2026.43531',
          ticket: '2026.43531',
          sedeCodigo: '7808',
          sede: '7808 - Av. Petit Thouars Nº 397 Lima',
          institucion: 'I.E.S. Particular Daniel Alcides Carrión',
          tramiteId: 'T-008',
          tramiteNombre: 'Certificado de Formación Continua (S1)',
          carrera: 'PODOLOGÍA CLÍNICA Y ESTÉTICA AVANZADA',
          periodo: '2026-2',
          seccion: '6ME42',
          alumnoId: 'C03AE04204',
          alumnoCodigo: 'C03AE04204',
          alumnoNombre: 'RAYME ORE, Karina Anali',
          alumnoDni: '42579879',
          alumnoEmail: 'karyray8@gmail.com',
          alumnoTelefono: '977812174',
          alumnoCelular: '977812174',
          estado: 'Solicitado',
          activo: true,
          fecha: '2026-09-25',
          fechaHora: '2026-09-25 10:03:27 PM',
          costo: 150.00,
          conceptoCodigo: '33020109',
          pago: {
            estado: 'pendiente',
            obligacionGenerada: false,
            monto: 150.00,
            carrera: 'Podología Clínica Y Estética Avanzada',
            nroDocumento: '-',
            fechaPago: null,
            fechaObligacion: null
          },
          detalle: 'Requiere validación de módulos de estética avanzada para convalidación profesional.',
          requisitos: [
            {
              id: 'REQ-01',
              orden: 1,
              titulo: 'Fotografía, tamaño pasaporte, papel mate, fondo blanco, con la indumentaria de la especialidad o vestimenta formal, ángulo frontal/normal, no selfi, no lentes, no gorra, no piercing.',
              archivo: 'FOTO.jpg',
              tipoArchivo: 'JPG',
              cumple: false,
              especificacion: 'Tamaño: máximo 1MB, Tipo: JPG, Nombre: FOTO.jpg'
            },
            {
              id: 'REQ-02',
              orden: 2,
              titulo: 'Documento de Identidad Vigente',
              archivo: 'DNI.pdf',
              tipoArchivo: 'PDF',
              cumple: false,
              especificacion: 'Tamaño: máximo 2MB, Tipo: PDF, Nombre: DNI.pdf'
            }
          ],
          proceso: [
            { orden: 1, area: 'Registros Académicos', plazoHoras: 48, diasRetraso: 0, observacionInterna: '', estado: 'Pendiente', fechaAtencion: null }
          ],
          mensajeSolicitante: '',
          historial: [
            { estado: 'Solicitado', fecha: '2026-09-25 10:03', nota: 'Solicitud registrada por el alumno' }
          ]
        },
        {
          id: '2026.43530',
          ticket: '2026.43530',
          sedeCodigo: '7818',
          sede: '7818 - Av. Arequipa 440 Lima',
          institucion: 'I.E.S. Particular Daniel Alcides Carrión',
          tramiteId: 'T-007',
          tramiteNombre: 'Diploma de Egresado Malla Licenciamiento',
          carrera: 'NUTRICIÓN Y DIETÉTICA',
          periodo: '2026-1',
          seccion: '8ND01',
          alumnoId: 'C22AN02246',
          alumnoCodigo: 'C22AN02246',
          alumnoNombre: 'CALDERON ESPINAL, Junior Cesar',
          alumnoDni: '70291845',
          alumnoEmail: 'junior.calderon@carrion.edu.pe',
          alumnoTelefono: '984512390',
          alumnoCelular: '984512390',
          estado: 'Solicitado',
          activo: true,
          fecha: '2026-09-25',
          fechaHora: '2026-09-25 09:45:10 PM',
          costo: 350.00,
          conceptoCodigo: '33020115',
          pago: {
            estado: 'pendiente',
            obligacionGenerada: false,
            monto: 350.00,
            carrera: 'Nutrición y Dietética',
            nroDocumento: '-',
            fechaPago: null,
            fechaObligacion: null
          },
          detalle: 'Diploma de egresado para trámite de colegiatura y prácticas avanzadas.',
          requisitos: [
            {
              id: 'REQ-02',
              orden: 1,
              titulo: 'Documento de Identidad Vigente',
              archivo: 'DNI_CALDERON.pdf',
              tipoArchivo: 'PDF',
              cumple: true,
              especificacion: 'Formato PDF'
            },
            {
              id: 'REQ-03',
              orden: 2,
              titulo: 'Constancia de no adeudo bibliográfico',
              archivo: 'NO_ADEUDO.pdf',
              tipoArchivo: 'PDF',
              cumple: false,
              especificacion: 'Formato PDF'
            }
          ],
          proceso: [
            { orden: 1, area: 'Registros Académicos', plazoHoras: 48, diasRetraso: 0, observacionInterna: '', estado: 'Pendiente', fechaAtencion: null },
            { orden: 2, area: 'Grados y Títulos', plazoHoras: 72, diasRetraso: 0, observacionInterna: '', estado: 'Pendiente', fechaAtencion: null }
          ],
          mensajeSolicitante: '',
          historial: [
            { estado: 'Solicitado', fecha: '2026-09-25 09:45', nota: 'Solicitud registrada por el alumno' }
          ]
        },
        {
          id: '2026.43529',
          ticket: '2026.43529',
          sedeCodigo: '7818',
          sede: '7818 - Av. Arequipa 440 Lima',
          institucion: 'I.E.S. Particular Daniel Alcides Carrión',
          tramiteId: 'T-008',
          tramiteNombre: 'Grado de Bachiller Técnico',
          carrera: 'FARMACIA TÉCNICA',
          periodo: '2026-2',
          seccion: '6FT12',
          alumnoId: 'C23BB08206',
          alumnoCodigo: 'C23BB08206',
          alumnoNombre: 'ADRIANZEN PEÑA, Lidia',
          alumnoDni: '46891234',
          alumnoEmail: 'lidia.adrianzen@carrion.edu.pe',
          alumnoTelefono: '912345678',
          alumnoCelular: '912345678',
          estado: 'Solicitado',
          activo: true,
          fecha: '2026-09-25',
          fechaHora: '2026-09-25 09:12:00 PM',
          costo: 600.00,
          conceptoCodigo: '33020112',
          pago: {
            estado: 'pendiente',
            obligacionGenerada: false,
            monto: 600.00,
            carrera: 'Farmacia Técnica',
            nroDocumento: '-',
            fechaPago: null,
            fechaObligacion: null
          },
          detalle: 'Expediente de bachiller técnico convalidado.',
          requisitos: [
            {
              id: 'REQ-01',
              orden: 1,
              titulo: 'Fotografía formal fondo blanco',
              archivo: 'FOTO_LIDIA.jpg',
              tipoArchivo: 'JPG',
              cumple: true,
              especificacion: 'Fondo blanco'
            }
          ],
          proceso: [
            { orden: 1, area: 'Grados y Títulos', plazoHoras: 48, diasRetraso: 0, observacionInterna: '', estado: 'Pendiente', fechaAtencion: null }
          ],
          mensajeSolicitante: '',
          historial: [
            { estado: 'Solicitado', fecha: '2026-09-25 09:12', nota: 'Solicitud registrada por el alumno' }
          ]
        },
        {
          id: '2026.43528',
          ticket: '2026.43528',
          sedeCodigo: '7818',
          sede: '7818 - Av. Arequipa 440 Lima',
          institucion: 'I.E.S. Particular Daniel Alcides Carrión',
          tramiteId: 'T-009',
          tramiteNombre: 'Título Profesional Técnico (MALLA LICENCIAMIENTO)',
          carrera: 'ENFERMERÍA TÉCNICA',
          periodo: '2026-2',
          seccion: '6ET31',
          alumnoId: 'C23AE02615',
          alumnoCodigo: 'C23AE02615',
          alumnoNombre: 'LARA FABIAN, Jenifer',
          alumnoDni: '74128956',
          alumnoEmail: 'jennifer.lara@carrion.edu.pe',
          alumnoTelefono: '945671234',
          alumnoCelular: '945671234',
          estado: 'Solicitado',
          activo: true,
          fecha: '2026-09-25',
          fechaHora: '2026-09-25 08:30:00 PM',
          costo: 900.00,
          conceptoCodigo: '33020109',
          pago: {
            estado: 'pendiente',
            obligacionGenerada: true,
            monto: 900.00,
            carrera: 'Enfermería Técnica',
            nroDocumento: '-',
            fechaPago: null,
            fechaObligacion: '2026-09-25 08:35:00'
          },
          detalle: 'Trámite de titulación profesional técnica.',
          requisitos: [
            {
              id: 'REQ-01',
              orden: 1,
              titulo: 'Grado de bachiller (ambos lados)',
              archivo: 'BACHILLER_LARA.pdf',
              tipoArchivo: 'PDF',
              cumple: true,
              especificacion: 'Documento escaneado nítido'
            },
            {
              id: 'REQ-02',
              orden: 2,
              titulo: 'Foto con la indumentaria de la especialidad con fondo blanco (nítida y vigente)',
              archivo: 'FOTO_TITULO.jpg',
              tipoArchivo: 'JPG',
              cumple: true,
              especificacion: 'Tamaño pasaporte'
            },
            {
              id: 'REQ-03',
              orden: 3,
              titulo: 'Información Laboral',
              archivo: 'CONSTANCIA_LABORAL.pdf',
              tipoArchivo: 'PDF',
              cumple: true,
              especificacion: 'Constancia de prácticas'
            },
            {
              id: 'REQ-04',
              orden: 4,
              titulo: 'Declaración Jurada para Título Malla Licenciamiento (descargar, completar con firma igual que el DNI y adjuntar)',
              archivo: 'DJ_TITULO.pdf',
              tipoArchivo: 'PDF',
              cumple: true,
              especificacion: 'Formato institucional firmado'
            }
          ],
          proceso: [
            {
              orden: 1,
              area: 'Dirección Académica',
              plazoHoras: 48,
              diasRetraso: 0,
              observacionInterna: 'Pendiente de pago previo para iniciar atención',
              estado: 'Pendiente',
              fechaAtencion: null
            }
          ],
          mensajeSolicitante: 'Una vez aprobada la solicitud, deberá realizar el pago en BCP, BBVA, Interbank o Scotiabank dentro del plazo máximo de 3 días. Puede realizar su pago en los bancos autorizados y yape, opción Trámites académicos con su código de alumno en mayúscula, pasos en el siguiente link: https://www.youtube.com/watch?v=CE2ZASixxYk',
          historial: [
            { estado: 'Solicitado', fecha: '2026-09-25 08:30', nota: 'Solicitud registrada por el alumno' },
            { estado: 'Solicitado', fecha: '2026-09-25 08:35', nota: 'Obligación de pago de S/ 900 generada' }
          ]
        },
        {
          id: '2026.43527',
          ticket: '2026.43527',
          sedeCodigo: '7818',
          sede: '7818 - Av. Arequipa 440 Lima',
          institucion: 'I.E.S. Particular Daniel Alcides Carrión',
          tramiteId: 'T-008',
          tramiteNombre: 'Grado de Bachiller Técnico',
          carrera: 'FARMACIA TÉCNICA',
          periodo: '2026-2',
          seccion: '6FT12',
          alumnoId: 'C23BB08206',
          alumnoCodigo: 'C23BB08206',
          alumnoNombre: 'ADRIANZEN PEÑA, Lidia',
          alumnoDni: '46891234',
          alumnoEmail: 'lidia.adrianzen@carrion.edu.pe',
          alumnoTelefono: '912345678',
          alumnoCelular: '912345678',
          estado: 'Cancelar',
          activo: false,
          fecha: '2026-09-25',
          fechaHora: '2026-09-25 07:15:00 PM',
          costo: 450.00,
          conceptoCodigo: '33020112',
          pago: {
            estado: 'pendiente',
            obligacionGenerada: false,
            monto: 450.00,
            carrera: 'Farmacia Técnica',
            nroDocumento: '-',
            fechaPago: null
          },
          detalle: 'Cancelado por el alumno.',
          requisitos: [],
          proceso: [],
          mensajeSolicitante: 'Trámite cancelado a solicitud del estudiante.',
          historial: [
            { estado: 'Solicitado', fecha: '2026-09-25 07:00', nota: 'Solicitud registrada' },
            { estado: 'Cancelar', fecha: '2026-09-25 07:15', nota: 'Cancelado por el estudiante' }
          ]
        },
        {
          id: '2026.43526',
          ticket: '2026.43526',
          sedeCodigo: '7818',
          sede: '7818 - Av. Arequipa 440 Lima',
          institucion: 'I.E.S. Particular Daniel Alcides Carrión',
          tramiteId: 'T-007',
          tramiteNombre: 'Diploma de Egresado Malla Licenciamiento',
          carrera: 'FARMACIA TÉCNICA',
          periodo: '2026-1',
          seccion: '6FT01',
          alumnoId: 'C22AF02736',
          alumnoCodigo: 'C22AF02736',
          alumnoNombre: 'LEON REY, Marcelo Francesco',
          alumnoDni: '71928341',
          alumnoEmail: 'marcelo.leon@carrion.edu.pe',
          alumnoTelefono: '984127890',
          alumnoCelular: '984127890',
          estado: 'Solicitado',
          activo: true,
          fecha: '2026-09-25',
          fechaHora: '2026-09-25 06:40:00 PM',
          costo: 350.00,
          conceptoCodigo: '33020115',
          pago: {
            estado: 'pendiente',
            obligacionGenerada: false,
            monto: 350.00,
            carrera: 'Farmacia Técnica',
            nroDocumento: '-',
            fechaPago: null
          },
          detalle: 'Egresado de la carrera técnica de farmacia.',
          requisitos: [
            { id: 'REQ-02', orden: 1, titulo: 'Documento de Identidad Vigente', archivo: 'DNI_LEON.pdf', tipoArchivo: 'PDF', cumple: true, especificacion: 'Formato PDF' }
          ],
          proceso: [
            { orden: 1, area: 'Registros Académicos', plazoHoras: 48, diasRetraso: 0, observacionInterna: '', estado: 'Pendiente', fechaAtencion: null }
          ],
          mensajeSolicitante: '',
          historial: [
            { estado: 'Solicitado', fecha: '2026-09-25 06:40', nota: 'Solicitud registrada por el alumno' }
          ]
        },
        {
          id: '2026.43525',
          ticket: '2026.43525',
          sedeCodigo: '7808',
          sede: '7808 - Av. Petit Thouars Nº 397 Lima',
          institucion: 'I.E.S. Particular Daniel Alcides Carrión',
          tramiteId: 'T-008',
          tramiteNombre: 'Certificado de Formación Continua (S1)',
          carrera: 'PODOLOGÍA CLÍNICA Y ESTÉTICA - F1',
          periodo: '2026-2',
          seccion: '4PC02',
          alumnoId: 'C24S103156',
          alumnoCodigo: 'C24S103156',
          alumnoNombre: 'VASQUEZ CHUQUI, Naomi',
          alumnoDni: '73948512',
          alumnoEmail: 'naomi.vasquez@carrion.edu.pe',
          alumnoTelefono: '934567123',
          alumnoCelular: '934567123',
          estado: 'Solicitado',
          activo: true,
          fecha: '2026-09-25',
          fechaHora: '2026-09-25 05:22:00 PM',
          costo: 150.00,
          conceptoCodigo: '33020109',
          pago: {
            estado: 'pendiente',
            obligacionGenerada: false,
            monto: 150.00,
            carrera: 'Podología Clínica y Estética',
            nroDocumento: '-',
            fechaPago: null
          },
          detalle: 'Certificado modular formativo.',
          requisitos: [
            { id: 'REQ-01', orden: 1, titulo: 'Fotografía formal fondo blanco', archivo: 'FOTO_VASQUEZ.jpg', tipoArchivo: 'JPG', cumple: false, especificacion: 'Fondo blanco' }
          ],
          proceso: [
            { orden: 1, area: 'Registros Académicos', plazoHoras: 48, diasRetraso: 0, observacionInterna: '', estado: 'Pendiente', fechaAtencion: null }
          ],
          mensajeSolicitante: '',
          historial: [
            { estado: 'Solicitado', fecha: '2026-09-25 05:22', nota: 'Solicitud registrada' }
          ]
        },
        {
          id: '2026.43524',
          ticket: '2026.43524',
          sedeCodigo: '7808',
          sede: '7808 - Av. Petit Thouars Nº 397 Lima',
          institucion: 'I.E.S. Particular Daniel Alcides Carrión',
          tramiteId: 'T-006',
          tramiteNombre: 'Constancia de Estudios',
          carrera: 'TÉCNICA EN FISIOTERAPIA Y REHABILITACIÓN',
          periodo: '2026-2',
          seccion: '2FR01',
          alumnoId: 'C26BR08408',
          alumnoCodigo: 'C26BR08408',
          alumnoNombre: 'CUBAS DIAZ, Luselina',
          alumnoDni: '74829103',
          alumnoEmail: 'luselina.cubas@carrion.edu.pe',
          alumnoTelefono: '981234567',
          alumnoCelular: '981234567',
          estado: 'Solicitado',
          activo: true,
          fecha: '2026-09-25',
          fechaHora: '2026-09-25 04:10:00 PM',
          costo: 50.00,
          conceptoCodigo: '33020101',
          pago: {
            estado: 'pendiente',
            obligacionGenerada: false,
            monto: 50.00,
            carrera: 'Fisioterapia y Rehabilitación',
            nroDocumento: '-',
            fechaPago: null
          },
          detalle: 'Constancia para presentación de seguro estudiantil.',
          requisitos: [],
          proceso: [
            { orden: 1, area: 'Registros Académicos', plazoHoras: 48, diasRetraso: 0, observacionInterna: '', estado: 'Pendiente', fechaAtencion: null }
          ],
          mensajeSolicitante: '',
          historial: [
            { estado: 'Solicitado', fecha: '2026-09-25 04:10', nota: 'Solicitud registrada' }
          ]
        },
        {
          id: '2026.43515',
          ticket: '2026.43515',
          sedeCodigo: '7803-2',
          sede: '7803-2 - Jr. Larrabure y Unanue 110 Santa Beatriz, Lima',
          institucion: 'Universidad Norbert Wiener',
          tramiteId: 'T-009',
          tramiteNombre: 'Título Profesional Técnico (MALLA LICENCIAMIENTO)',
          carrera: 'ENFERMERÍA TÉCNICA',
          periodo: '2026-1',
          seccion: '6ET01',
          alumnoId: 'C22AE01192',
          alumnoCodigo: 'C22AE01192',
          alumnoNombre: 'HUAMAN PAREDES, Rosa María',
          alumnoDni: '72341908',
          alumnoEmail: 'rosa.huaman@uwiener.edu.pe',
          alumnoTelefono: '987654321',
          alumnoCelular: '987654321',
          estado: 'Aprobado',
          activo: true,
          fecha: '2026-09-20',
          fechaHora: '2026-09-20 04:47:00 PM',
          costo: 900.00,
          conceptoCodigo: '33020109',
          pago: {
            estado: 'pagado',
            obligacionGenerada: true,
            monto: 900.00,
            carrera: 'Enfermería Técnica',
            nroDocumento: 'REC-2026-094182',
            fechaPago: '2026-09-20 16:48:15',
            fechaObligacion: '2026-09-20 16:47:00'
          },
          detalle: 'Expediente completo validado para expedición de diploma de título.',
          requisitos: [
            {
              id: 'REQ-01',
              orden: 1,
              titulo: 'Grado de bachiller (ambos lados)',
              archivo: 'BACHILLER_HUAMAN.pdf',
              tipoArchivo: 'PDF',
              cumple: true,
              especificacion: 'Documento escaneado nítido'
            },
            {
              id: 'REQ-02',
              orden: 2,
              titulo: 'Foto con indumentaria reglamentaria',
              archivo: 'FOTO_ROSA.jpg',
              tipoArchivo: 'JPG',
              cumple: true,
              especificacion: 'Fondo blanco'
            }
          ],
          proceso: [
            {
              orden: 1,
              area: 'Grados y Títulos',
              plazoHoras: 48,
              diasRetraso: 0,
              observacionInterna: 'Atendido conforme. Expediente validado y carpetilla completa.',
              estado: 'Atendido',
              fechaAtencion: '2026-09-21 11:20 AM'
            },
            {
              orden: 2,
              area: 'Dirección Académica',
              plazoHoras: 48,
              diasRetraso: 0,
              observacionInterna: 'Procede emisión de título profesional técnico.',
              estado: 'Procede',
              fechaAtencion: '2026-09-22 09:15 AM'
            }
          ],
          mensajeSolicitante: 'Estimada estudiante, su trámite ha procedido satisfactoriamente. Se le notificará la fecha de entrega de diploma oficial.',
          historial: [
            { estado: 'Solicitado', fecha: '2026-09-20 16:47', nota: 'Solicitud registrada por el alumno' },
            { estado: 'Solicitado', fecha: '2026-09-20 16:48', nota: 'Pago confirmado S/ 900 (REC-2026-094182)' },
            { estado: 'En proceso', fecha: '2026-09-21 11:20', nota: 'Grados y Títulos: Atendido' },
            { estado: 'Aprobado', fecha: '2026-09-22 09:15', nota: 'Dirección Académica: Procede' }
          ]
        },
        {
          id: '2026.43540',
          ticket: '2026.43540',
          sedeCodigo: '7803-2',
          sede: '7803-2 - Jr. Larrabure y Unanue 110 Santa Beatriz, Lima',
          institucion: 'Universidad Norbert Wiener',
          tramiteId: 'T-004',
          tramiteNombre: 'Constancia de Matrícula',
          carrera: 'INGENIERÍA DE SISTEMAS E INFORMÁTICA',
          periodo: '2026-2',
          seccion: '8SI01',
          alumnoId: 'U-ALU-1',
          alumnoCodigo: '2021100345',
          alumnoNombre: 'María Fernanda Quispe',
          alumnoDni: '72845109',
          alumnoEmail: 'a2021100345@uwiener.edu.pe',
          alumnoTelefono: '984512390',
          alumnoCelular: '984512390',
          estado: 'Solicitado',
          activo: true,
          fecha: '2026-10-18',
          fechaHora: '2026-10-18 09:30:00 AM',
          costo: 25.00,
          conceptoCodigo: '01010025',
          pago: {
            estado: 'pendiente',
            obligacionGenerada: true,
            monto: 25.00,
            carrera: 'Ingeniería de Sistemas e Informática',
            nroDocumento: 'NB-PENDIENTE',
            fechaPago: null
          },
          detalle: 'Constancia oficial de matrícula para trámite administrativo y seguro médico.',
          requisitos: [],
          proceso: [
            {
              orden: 1,
              area: 'Registros Académicos',
              plazoHoras: 24,
              diasRetraso: 0,
              observacionInterna: 'Solicitud recién recibida en cola.',
              estado: 'Pendiente',
              fechaAtencion: null
            }
          ],
          mensajeSolicitante: 'Tu solicitud ha sido registrada exitosamente y se encuentra en estado Solicitado a la espera de inicio de trámite.',
          historial: [
            { estado: 'Solicitado', fecha: '2026-10-18 09:30', nota: 'Solicitud registrada por el alumno' }
          ]
        },
        {
          id: '2026.43510',
          ticket: '2026.43510',
          sedeCodigo: '7803-2',
          sede: '7803-2 - Jr. Larrabure y Unanue 110 Santa Beatriz, Lima',
          institucion: 'Universidad Norbert Wiener',
          tramiteId: 'T-001',
          tramiteNombre: 'BECA IMPULSA 30%',
          carrera: 'INGENIERÍA DE SISTEMAS E INFORMÁTICA',
          periodo: '2026-2',
          seccion: '8SI01',
          alumnoId: 'U-ALU-1',
          alumnoCodigo: '2021100345',
          alumnoNombre: 'María Fernanda Quispe',
          alumnoDni: '75481920',
          alumnoEmail: 'a2021100345@uwiener.edu.pe',
          alumnoTelefono: '984512390',
          alumnoCelular: '984512390',
          estado: 'En revisión',
          activo: true,
          fecha: '2026-09-18',
          fechaHora: '2026-09-18 10:20:00 AM',
          costo: 0.00,
          conceptoCodigo: '00000000',
          pago: {
            estado: 'pagado',
            obligacionGenerada: true,
            monto: 0.00,
            carrera: 'Ingeniería de Sistemas e Informática',
            nroDocumento: 'COSTO CERO',
            fechaPago: '2026-09-18 10:20:00'
          },
          detalle: 'Solicitud de beca institucional por excelencia académica en tercio superior.',
          requisitos: [
            { id: 'REQ-01', orden: 1, titulo: 'Certificado de voluntariado', archivo: 'CERT_VOLUNTARIADO.pdf', tipoArchivo: 'PDF', cumple: true, especificacion: 'Formato PDF' },
            { id: 'REQ-02', orden: 2, titulo: 'DNI del solicitante', archivo: 'DNI_QUISPE.pdf', tipoArchivo: 'PDF', cumple: true, especificacion: 'Formato PDF' }
          ],
          proceso: [
            { orden: 1, area: 'Registros Académicos', plazoHoras: 48, diasRetraso: 0, observacionInterna: 'Récord de notas validado: promedio ponderado 16.80.', estado: 'Atendido', fechaAtencion: '2026-09-19 14:00' },
            { orden: 2, area: 'Retención y Fidelización', plazoHoras: 72, diasRetraso: 0, observacionInterna: 'Evaluación socioeconómica en curso.', estado: 'Pendiente', fechaAtencion: null }
          ],
          mensajeSolicitante: 'Estimada María Fernanda, tu expediente de Beca Impulsa está siendo evaluado por Retención y Fidelización.',
          historial: [
            { estado: 'Solicitado', fecha: '2026-09-18 10:20', nota: 'Solicitud registrada por el alumno' },
            { estado: 'En revisión', fecha: '2026-09-19 14:00', nota: 'Registros Académicos: Validación de notas conforme' }
          ]
        },
        {
          id: '2026.43490',
          ticket: '2026.43490',
          sedeCodigo: '7803-1',
          sede: '7803-1 - Av. Arequipa 440 Lima Centro',
          institucion: 'Universidad Norbert Wiener',
          tramiteId: 'T-007',
          tramiteNombre: 'Constancia de Tercio Superior',
          carrera: 'ADMINISTRACIÓN Y DIRECCIÓN DE EMPRESAS',
          periodo: '2026-1',
          seccion: '7AD02',
          alumnoId: 'U-ALU-1',
          alumnoCodigo: '2021100345',
          alumnoNombre: 'María Fernanda Quispe',
          alumnoDni: '72845109',
          alumnoEmail: 'a2021100345@uwiener.edu.pe',
          alumnoTelefono: '912345678',
          alumnoCelular: '912345678',
          estado: 'Emitido',
          activo: true,
          fecha: '2026-09-15',
          fechaHora: '2026-09-15 08:30:00 AM',
          costo: 40.00,
          conceptoCodigo: '01010040',
          pago: {
            estado: 'pagado',
            obligacionGenerada: true,
            monto: 40.00,
            carrera: 'Administración y Dirección de Empresas',
            nroDocumento: 'NB-90370045',
            fechaPago: '2026-09-15 08:35:10'
          },
          detalle: 'Constancia oficial para trámite de prácticas preprofesionales en entidad financiera.',
          requisitos: [],
          proceso: [
            { orden: 1, area: 'Registros Académicos', plazoHoras: 24, diasRetraso: 0, observacionInterna: 'Verificado cuadro de méritos. Tercio superior confirmado.', estado: 'Atendido', fechaAtencion: '2026-09-15 11:00' },
            { orden: 2, area: 'Dirección Académica', plazoHoras: 24, diasRetraso: 0, observacionInterna: 'Firma digital aplicada. Constancia emitida.', estado: 'Procede', fechaAtencion: '2026-09-15 14:20' }
          ],
          mensajeSolicitante: 'Tu constancia de tercio superior ya se encuentra disponible para su descarga en la intranet con firma digital válida.',
          historial: [
            { estado: 'Solicitado', fecha: '2026-09-15 08:30', nota: 'Solicitud registrada' },
            { estado: 'Solicitado', fecha: '2026-09-15 08:35', nota: 'Pago confirmado vía Niubiz (NB-90370045)' },
            { estado: 'Emitido', fecha: '2026-09-15 14:20', nota: 'Documento emitido con firma digital' }
          ]
        }
      ],

      // Lote activo en proceso de generación -> firmas -> envío (Inicia en Fase 1: sin_ejecutar)
      loteActivoCertificaciones: {
        estado: 'sin_ejecutar', // 'sin_ejecutar' | 'en_firmas' | 'listo_envio' | 'enviado'
        id: null,
        origen: null,
        programacionId: null,
        programacionNombre: null,
        programaId: 'TODOS',
        programaNombre: 'Todos los programas académicos',
        certificacionId: 'TODOS',
        certificacionTitulo: 'Todas las certificaciones de conocimiento',
        periodo: '2026-II',
        fechaGeneracion: null,
        fechaEnvio: null,
        totalDocumentos: 0,
        totalEstudiantes: 0,
        menciones: [],
        documentos: []
      },

      // Workflow de Aprobación Institucional y Firmas Digitales para Emisión Masiva (Inicia en Fase 1: sin firmas)
      workflowFirmas: {
        administrativo: {
          aprobado: false,
          fecha: null,
          hora: null,
          usuario: 'Carlos Mendoza Ríos',
          cargo: 'Jefatura Operativa de Registros Académicos',
          firmaId: 'FDM-ADM-0091'
        },
        director: {
          aprobado: false,
          fecha: null,
          hora: null,
          usuario: 'Mg. Ricardo Alberto Mendoza Salas',
          cargo: 'Director de Escuela de Ingeniería de Sistemas e Informática',
          firmaId: 'FDM-DIR-ISI01'
        },
        decano: {
          aprobado: false,
          fecha: null,
          hora: null,
          usuario: 'Dr. Augusto Salcedo Vílchez',
          cargo: 'Decano de la Facultad de Ingeniería y Negocios',
          firmaId: 'FDM-DEC-FIN01'
        }
      }
    };
  }

  function load() {
    let raw = localStorage.getItem(KEY);
    let s;
    if (!raw) { s = seed(); localStorage.setItem(KEY, JSON.stringify(s)); return s; }
    try { s = JSON.parse(raw); } catch (e) { s = seed(); localStorage.setItem(KEY, JSON.stringify(s)); return s; }

    // Auto-migración si faltan áreas, requisitos o conceptos en el almacenamiento existente
    let dirty = false;
    const defaults = seed();
    if (!s.areas || !Array.isArray(s.areas) || s.areas.length === 0) {
      s.areas = defaults.areas;
      dirty = true;
    }
    if (!s.requisitos || !Array.isArray(s.requisitos) || s.requisitos.length === 0) {
      s.requisitos = defaults.requisitos;
      dirty = true;
    }
    if (!s.conceptos || !Array.isArray(s.conceptos)) {
      s.conceptos = defaults.conceptos;
      dirty = true;
    }
    if (!s.sedesCatalogo || !Array.isArray(s.sedesCatalogo)) {
      s.sedesCatalogo = defaults.sedesCatalogo;
      dirty = true;
    }
    if (!s.colaboradores || !Array.isArray(s.colaboradores)) {
      s.colaboradores = defaults.colaboradores;
      dirty = true;
    }
    if (!s.matrizSeguridad) {
      s.matrizSeguridad = defaults.matrizSeguridad;
      dirty = true;
    }
    const tieneDocente = (s.usuarios || []).some(u => u.rol === 'docente');
    const tieneDirector = (s.usuarios || []).some(u => u.rol === 'director');
    if (!tieneDocente || !tieneDirector) {
      const staffDefaults = defaults.usuarios.filter(u => u.rol === 'docente' || u.rol === 'director' || (u.rol === 'administrativo' && u.id !== 'U-ADM-1'));
      staffDefaults.forEach(defU => {
        if (!s.usuarios.some(u => u.codigo === defU.codigo || u.email === defU.email)) {
          s.usuarios.push(defU);
          dirty = true;
        }
      });
    }

    // Normalizar áreas existentes
    if (s.areas) {
      s.areas.forEach((a, idx) => {
        if (!a.codigo) { a.codigo = a.id; dirty = true; }
        if (!a.institucion) { a.institucion = 'Universidad Privada Norbert Wiener S.A.'; dirty = true; }
        if (!a.fechaRegistro) { a.fechaRegistro = '2022-06-10'; dirty = true; }
        if (!Array.isArray(a.sedes) || a.sedes.length === 0) {
          a.sedes = [
            { id: 'SED-1', nombre: '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima', activo: true }
          ];
          dirty = true;
        } else if (typeof a.sedes[0] === 'string') {
          a.sedes = a.sedes.map((sNom, sIdx) => ({
            id: 'SED-' + (sIdx + 1),
            nombre: sNom.includes('-->') ? sNom : `7803-${sIdx + 1} --> ${sNom}`,
            activo: true
          }));
          dirty = true;
        }
        if (!Array.isArray(a.responsables)) {
          a.responsables = [];
          dirty = true;
        } else {
          a.responsables.forEach((r, rIdx) => {
            if (!r.personal) { r.personal = String(600000 + idx * 1000 + rIdx); dirty = true; }
            if (!r.sede) {
              r.sede = a.sedes && a.sedes[0] ? (typeof a.sedes[0] === 'string' ? a.sedes[0] : a.sedes[0].nombre) : '7803-2 --> LOCAL 1 / Jr. Larrabure y Unanue 110 Santa Beatriz, Lima';
              dirty = true;
            }
            if (!r.cargo) { r.cargo = 'Responsable'; dirty = true; }
            if (r.activo === undefined) { r.activo = true; dirty = true; }
          });
        }
      });
    }

    // Normalizar plantillas en catálogo maestro de requisitos
    if (s.requisitos) {
      s.requisitos.forEach(r => {
        if (r.plantillaDoc === undefined) {
          if (r.id === 'REQ-001') {
            r.plantillaDoc = { nombre: 'Guia_Horas_Voluntariado_Institucional.pdf', tipo: 'PDF', peso: '142 KB', fecha: '2026-06-10' };
            dirty = true;
          } else if (r.id === 'REQ-004') {
            r.plantillaDoc = { nombre: 'Formato_Declaracion_Jurada_NoAdeudo_2026.docx', tipo: 'WORD', peso: '38 KB', fecha: '2026-06-18' };
            dirty = true;
          } else if (r.id === 'REQ-005') {
            r.plantillaDoc = { nombre: 'Ficha_Supervision_Practicas_Preprofesionales.xlsx', tipo: 'EXCEL', peso: '56 KB', fecha: '2026-06-20' };
            dirty = true;
          } else {
            r.plantillaDoc = null;
          }
        }
      });
    }

    // Asegurar compatibilidad en trámites existentes
    if (s.tramites) {
      // Si no están los trámites de referencia de producción, integrarlos
      const tieneBeca30 = s.tramites.some(t => t.nombre && t.nombre.includes('BECA IMPULSA 30%'));
      if (!tieneBeca30) {
        const seedTs = seed().tramites;
        s.tramites = seedTs;
        dirty = true;
      }

      s.tramites.forEach((t, idx) => {
        if (!t.codigo) { t.codigo = t.id; dirty = true; }
        if (t.tipoActivacion === undefined) { t.tipoActivacion = 'Permanente'; dirty = true; }
        if (t.tiempoVigenciaHrs === undefined) { t.tiempoVigenciaHrs = 72; dirty = true; }
        if (t.plazoRecojoDias === undefined) { t.plazoRecojoDias = t.diasEntrega || 3; dirty = true; }
        if (t.envioCorreo === undefined) { t.envioCorreo = true; dirty = true; }
        if (!t.fechaRegistro) { t.fechaRegistro = '2026-07-' + String(15 + (idx % 10)).padStart(2, '0'); dirty = true; }
        if (t.observacion === undefined) { t.observacion = ''; dirty = true; }
        if (!Array.isArray(t.requisitos)) {
          t.requisitos = t.requiereAdjunto ? [
            { id: 'REQ-002', titulo: 'DNI del paciente / solicitante', adjuntarArchivo: true, formato: 'PDF', activo: true, orden: 1 }
          ] : [];
          dirty = true;
        }
        if (!Array.isArray(t.proceso) || t.proceso.length === 0) {
          t.proceso = [
            { id: 'P-1', orden: 1, area: t.area || 'Registros Académicos', descripcion: 'revisa las notas', observacion: '', duracionDias: t.diasEntrega || 2, activo: true }
          ];
          if (t.area && t.area !== 'Soluciones Financieras') {
            t.proceso.push({
              id: 'P-2', orden: 2, area: 'Soluciones Financieras', descripcion: 'Validación de derechos de trámite y comprobante', observacion: '', duracionDias: 1, activo: true
            });
          }
          dirty = true;
        }
        if (!Array.isArray(t.cronogramas)) {
          t.cronogramas = [
            { id: 'CR-01', grado: 'Pregrado', modalidad: 'Modalidad Ordinaria', facultad: 'Todas', carrera: 'Todas', periodo: '2026-1', fechaInicio: '2026-10-01', fechaFin: '2026-11-01', activo: true }
          ];
          dirty = true;
        } else {
          t.cronogramas.forEach((c, cIdx) => {
            if (!c.id) { c.id = 'CR-' + (cIdx + 1); dirty = true; }
            if (!c.grado) { c.grado = 'Pregrado'; dirty = true; }
            if (!c.modalidad) { c.modalidad = 'Modalidad Ordinaria'; dirty = true; }
            if (!c.facultad) { c.facultad = 'Todas'; dirty = true; }
            if (!c.carrera) { c.carrera = 'Todas'; dirty = true; }
            if (!c.periodo) { c.periodo = '2026-1'; dirty = true; }
            if (!c.fechaInicio) { c.fechaInicio = '2026-10-01'; dirty = true; }
            if (!c.fechaFin) { c.fechaFin = '2026-11-01'; dirty = true; }
            if (c.activo === undefined) { c.activo = true; dirty = true; }
          });
        }
        if (!Array.isArray(t.correos) || !t.correos.length) {
          t.correos = [
            {
              id: 'MAIL-' + (t.id || 'T') + '-1',
              tipoEstado: 'Aprobado',
              remitente: 'cobranzas@uwiener.edu.pe',
              password: '••••••••',
              asunto: `CONFIRMACIÓN TRAMITE ${t.nombre.toUpperCase()}`,
              cc: 'registros@uwiener.edu.pe',
              contenido: `<div>Estimado estudiante:</div><br><div>Agradecemos su atención y le informamos que el trámite de <b>«${t.nombre}»</b> se realizó con éxito. Recuerde que podrá verificar su constancia o estado a través del portal institucional.</div>`,
              activo: true
            },
            {
              id: 'MAIL-' + (t.id || 'T') + '-2',
              tipoEstado: 'Rechazado',
              remitente: 'cobranzas@uwiener.edu.pe',
              password: '••••••••',
              asunto: `CONFIRMACIÓN TRAMITE ${t.nombre.toUpperCase()}`,
              cc: 'registros@uwiener.edu.pe',
              contenido: `<div>Estimado estudiante:</div><br><div>Le informamos que su trámite de <b>«${t.nombre}»</b> no ha cumplido con los requisitos y fue <b>RECHAZADO</b>. Ingrese a la plataforma para conocer las observaciones correspondientes.</div>`,
              activo: true
            },
            {
              id: 'MAIL-' + (t.id || 'T') + '-3',
              tipoEstado: 'Observado',
              remitente: 'cobranzas@uwiener.edu.pe',
              password: '••••••••',
              asunto: `CONFIRMACIÓN TRAMITE ${t.nombre.toUpperCase()}`,
              cc: 'registros@uwiener.edu.pe',
              contenido: `<div>Estimado estudiante:</div><br><div>Su trámite de <b>«${t.nombre}»</b> cuenta con observaciones pendientes. Por favor ingrese a su intranet para regularizar la documentación requerida dentro del plazo.</div>`,
              activo: true
            }
          ];
          dirty = true;
        }
        if (!t.correoConfig) {
          t.correoConfig = {
            remitente: t.correos[0].remitente,
            asunto: t.correos[0].asunto,
            mensaje: t.correos[0].contenido
          };
          dirty = true;
        }
      });
    }

    // Normalizar requisitos existentes
    if (s.requisitos) {
      s.requisitos.forEach((r, idx) => {
        if (!r.codigo) { r.codigo = r.id; dirty = true; }
        if (!r.fechaRegistro) { r.fechaRegistro = '2026-06-' + String(10 + idx).padStart(2, '0'); dirty = true; }
        if (r.formato === 'PDF o JPG' || r.formato === 'ZIP o PDF') { r.formato = 'PDF'; dirty = true; }
        if (r.formato === 'JPG o PNG') { r.formato = 'JPG'; dirty = true; }
        if (!r.formato && r.requiereAdjunto) { r.formato = 'PDF'; dirty = true; }
      });
    }

    // Normalizar solicitudes existentes (actualización a esquema Vista de Trámites)
    if (!s.solicitudes || s.solicitudes.length < 8 || !s.solicitudes.some(x => x.ticket)) {
      s.solicitudes = defaults.solicitudes;
      dirty = true;
    } else {
      s.solicitudes.forEach((sol, idx) => {
        if (!sol.ticket) { sol.ticket = sol.id || ('2026.' + (43530 - idx)); dirty = true; }
        if (!sol.sedeCodigo) { sol.sedeCodigo = sol.sede ? sol.sede.slice(0, 4) : '7803'; dirty = true; }
        if (!sol.sede) { sol.sede = '7803-2 - Jr. Larrabure y Unanue 110 Santa Beatriz, Lima'; dirty = true; }
        if (!sol.institucion) {
          sol.institucion = (sol.carrera && sol.carrera.toUpperCase().includes('TÉCNIC')) ? 'I.E.S. Particular Daniel Alcides Carrión' : 'Universidad Norbert Wiener';
          dirty = true;
        }
        if (sol.activo === undefined) { sol.activo = sol.estado !== 'Cancelar'; dirty = true; }
        if (!sol.pago) {
          sol.pago = { estado: 'pendiente', obligacionGenerada: false, monto: sol.costo || 0, carrera: sol.carrera || '', nroDocumento: '-', fechaPago: null };
          dirty = true;
        }
        if (sol.pago.obligacionGenerada === undefined) { sol.pago.obligacionGenerada = sol.pago.estado === 'pagado'; dirty = true; }
        if (!Array.isArray(sol.requisitos)) { sol.requisitos = []; dirty = true; }
        if (!Array.isArray(sol.proceso)) { sol.proceso = []; dirty = true; }
        if (sol.mensajeSolicitante === undefined) { sol.mensajeSolicitante = sol.observacion || ''; dirty = true; }
        if (!sol.fechaHora) { sol.fechaHora = sol.fecha + ' 10:00:00 AM'; dirty = true; }
      });

      // Asegurar que el trámite 'Solicitado' para María Fernanda Quispe exista en solicitudes
      const tieneSolicitadoAlu1 = s.solicitudes.some(sol => sol.alumnoId === 'U-ALU-1' && (sol.estado === 'Solicitado' || sol.id === '2026.43540'));
      if (!tieneSolicitadoAlu1) {
        const tramiteSolicitado = defaults.solicitudes.find(sol => sol.id === '2026.43540') || {
          id: '2026.43540',
          ticket: '2026.43540',
          sedeCodigo: '7803-2',
          sede: '7803-2 - Jr. Larrabure y Unanue 110 Santa Beatriz, Lima',
          institucion: 'Universidad Norbert Wiener',
          tramiteId: 'T-004',
          tramiteNombre: 'Constancia de Matrícula',
          carrera: 'INGENIERÍA DE SISTEMAS E INFORMÁTICA',
          periodo: '2026-2',
          seccion: '8SI01',
          alumnoId: 'U-ALU-1',
          alumnoCodigo: '2021100345',
          alumnoNombre: 'María Fernanda Quispe',
          alumnoDni: '72845109',
          alumnoEmail: 'a2021100345@uwiener.edu.pe',
          alumnoTelefono: '984512390',
          alumnoCelular: '984512390',
          estado: 'Solicitado',
          activo: true,
          fecha: '2026-10-18',
          fechaHora: '2026-10-18 09:30:00 AM',
          costo: 25.00,
          conceptoCodigo: '01010025',
          pago: {
            estado: 'pendiente',
            obligacionGenerada: true,
            monto: 25.00,
            carrera: 'Ingeniería de Sistemas e Informática',
            nroDocumento: 'NB-PENDIENTE',
            fechaPago: null
          },
          detalle: 'Constancia oficial de matrícula para trámite administrativo y seguro médico.',
          requisitos: [],
          proceso: [
            {
              orden: 1,
              area: 'Registros Académicos',
              plazoHoras: 24,
              diasRetraso: 0,
              observacionInterna: 'Solicitud recién recibida en cola.',
              estado: 'Pendiente',
              fechaAtencion: null
            }
          ],
          mensajeSolicitante: 'Tu solicitud ha sido registrada exitosamente y se encuentra en estado Solicitado a la espera de inicio de trámite.',
          historial: [
            { estado: 'Solicitado', fecha: '2026-10-18 09:30', nota: 'Solicitud registrada por el alumno' }
          ]
        };
        s.solicitudes.unshift(tramiteSolicitado);
        dirty = true;
      }

      // Asegurar que 2026.43490 pertenezca a U-ALU-1 para completar los 3 trámites
      const solTercio = s.solicitudes.find(sol => sol.id === '2026.43490');
      if (solTercio && solTercio.alumnoId !== 'U-ALU-1') {
        solTercio.alumnoId = 'U-ALU-1';
        solTercio.alumnoCodigo = '2021100345';
        solTercio.alumnoNombre = 'María Fernanda Quispe';
        solTercio.alumnoEmail = 'a2021100345@uwiener.edu.pe';
        dirty = true;
      }
    }

    // Normalizar usuarios y permisos
    if (!s.usuarios || !Array.isArray(s.usuarios) || s.usuarios.length < 5) {
      s.usuarios = defaults.usuarios;
      dirty = true;
    } else {
      const uAdm1 = s.usuarios.find(u => u.codigo === 'ADM-0091' || u.id === 'U-ADM-1');
      if (uAdm1) {
        if (!uAdm1.permisos) uAdm1.permisos = ['tramites', 'solicitudes'];
        if (!uAdm1.permisos.includes('registrar')) {
          uAdm1.permisos.push('registrar');
          dirty = true;
        }
      }
      defaults.usuarios.forEach(defU => {
        const exist = s.usuarios.find(u => u.codigo === defU.codigo || u.id === defU.id);
        if (!exist) {
          s.usuarios.push(defU);
          dirty = true;
        } else if (defU.rol === 'alumno') {
          if (!exist.carreras && defU.carreras) { exist.carreras = defU.carreras; dirty = true; }
          if (!exist.telefono && defU.telefono) { exist.telefono = defU.telefono; dirty = true; }
          if (!exist.celular && defU.celular) { exist.celular = defU.celular; dirty = true; }
          if (!exist.institucion && defU.institucion) { exist.institucion = defU.institucion; dirty = true; }
        }
      });
    }


    // Migrar correos de alumnos al formato institucional: a{codigo}@uwiener.edu.pe
    if (s.usuarios) {
      s.usuarios.forEach(u => {
        if (u.rol === 'alumno' && u.codigo && (!u.institucion || u.institucion.includes('Wiener'))) {
          const expectedMail = 'a' + u.codigo + '@uwiener.edu.pe';
          if (u.email !== expectedMail) {
            u.email = expectedMail;
            dirty = true;
          }
        }
      });
    }

    if (s.solicitudes) {
      s.solicitudes.forEach(sol => {
        if (sol.alumnoCodigo === '2021100345' || sol.alumnoId === 'U-ALU-1') {
          if (sol.alumnoEmail !== 'a2021100345@uwiener.edu.pe') {
            sol.alumnoEmail = 'a2021100345@uwiener.edu.pe';
            dirty = true;
          }
          if (sol.historial) {
            sol.historial.forEach(h => {
              if (h.nota && (h.nota.includes('mf.quispe@uwiener.edu.pe') || h.nota.includes('2021100345@uwiener.edu.pe'))) {
                h.nota = h.nota.replace(/mf.quispe@uwiener.edu.pe/g, 'a2021100345@uwiener.edu.pe')
                               .replace(/2021100345@uwiener.edu.pe/g, 'a2021100345@uwiener.edu.pe');
                dirty = true;
              }
            });
          }
        }
      });
    }

    // Asegurar intenciones en trámites para filtrado por categorías
    if (s.tramites) {
      const defIntenciones = {
        'T-001': ['beca'],
        'T-002': ['beca'],
        'T-003': ['otros', 'matricula'],
        'T-004': ['otros', 'matricula'],
        'T-005': ['otros', 'matricula'],
        'T-006': ['otros', 'matricula', 'practicas'],
        'T-007': ['beca', 'practicas', 'otros'],
        'T-008': ['grado', 'certificaciones', 'otros'],
        'T-009': ['carne'],
        'T-010': ['certificaciones', 'grado', 'practicas', 'otros']
      };
      s.tramites.forEach(t => {
        if (!t.intenciones || !Array.isArray(t.intenciones) || t.intenciones.length === 0) {
          t.intenciones = defIntenciones[t.id] || ['otros'];
          dirty = true;
        } else if (defIntenciones[t.id]) {
          // Asegurar que contenga las categorías estándar
          defIntenciones[t.id].forEach(intent => {
            if (!t.intenciones.includes(intent)) {
              t.intenciones.push(intent);
              dirty = true;
            }
          });
        }
      });
    }

    // Asegurar que el trámite T-010 de Certificación Progresiva esté en s.tramites y con diasEntrega = 0
    if (s.tramites) {
      s.tramites.forEach(t => {
        if (t.permiteEmisionMasiva === undefined) {
          t.permiteEmisionMasiva = (t.id === 'T-010');
          dirty = true;
        }
      });
      const certT = s.tramites.find(t => t.id === 'T-010' || (t.nombre && t.nombre.toLowerCase().includes('certificación progresiva')));
      if (!certT) {
        const seedCertT = seed().tramites.find(t => t.id === 'T-010');
        if (seedCertT) {
          s.tramites.push(seedCertT);
          dirty = true;
        }
      } else if (certT.diasEntrega !== 0) {
        certT.diasEntrega = 0;
        dirty = true;
      }
    }
    // Asegurar que el catálogo de certificaciones progresivas exista y tenga las de ISI, IND y ADNI
    if (!s.certificacionesProgresivas || !Array.isArray(s.certificacionesProgresivas) || !s.certificacionesProgresivas.some(c => c.id === 'CP-ISI-01')) {
      s.certificacionesProgresivas = seed().certificacionesProgresivas;
      dirty = true;
    } else {
      const seedCerts = seed().certificacionesProgresivas;
      seedCerts.forEach(sc => {
        if (!s.certificacionesProgresivas.some(c => c.id === sc.id)) {
          s.certificacionesProgresivas.push(sc);
          dirty = true;
        }
      });
    }
    // Asegurar colecciones complementarias y firmantes (director de carrera / decano de facultad)
    if (!s.programasCertificaciones) {
      s.programasCertificaciones = seed().programasCertificaciones;
      dirty = true;
    } else {
      const seedProgs = seed().programasCertificaciones;
      s.programasCertificaciones.forEach(p => {
        const sp = seedProgs.find(x => x.id === p.id);
        if (sp) {
          if ((!p.certificacionesIds || p.certificacionesIds.length === 0) && sp.certificacionesIds.length > 0) {
            p.certificacionesIds = sp.certificacionesIds.slice();
            dirty = true;
          }
          if (!p.director && sp.director) {
            p.director = Object.assign({}, sp.director);
            dirty = true;
          }
          if (!p.decano && sp.decano) {
            p.decano = Object.assign({}, sp.decano);
            dirty = true;
          }
        }
      });
    }
    if (!s.programacionesEmision || s.programacionesEmision.length <= 1) { s.programacionesEmision = seed().programacionesEmision; dirty = true; }
    if (!s.lotesEmision || s.lotesEmision.length <= 1) { s.lotesEmision = seed().lotesEmision; dirty = true; }
    if (!s.workflowFirmas) { s.workflowFirmas = seed().workflowFirmas; dirty = true; }
    // Migración a Fase 1 (loteActivoCertificaciones con subLotes independientes por programa)
    if (!s.loteActivoCertificaciones || ((s.loteActivoCertificaciones.estado === 'en_firmas' || s.loteActivoCertificaciones.estado === 'listo_envio') && !Array.isArray(s.loteActivoCertificaciones.subLotes))) {
      s.loteActivoCertificaciones = seed().loteActivoCertificaciones;
      s.workflowFirmas = seed().workflowFirmas;
      dirty = true;
    }

    // Asegurar alumnos de ISI, IND, ADNI y padrón ampliado (U-ALU-MAS-*) para emisión masiva
    const seedAlumnosDemo = seed().usuarios.filter(u =>
      u.id.startsWith('U-ALU-ISI-') || u.id.startsWith('U-ALU-IND-') || u.id.startsWith('U-ALU-ADNI-') || u.id.startsWith('U-ALU-MAS-')
    );
    seedAlumnosDemo.forEach(su => {
      const existing = s.usuarios.find(u => u.id === su.id);
      if (!existing) {
        s.usuarios.push(su);
        dirty = true;
      } else if (su.id === 'U-ALU-ISI-5' && existing.historialCursos && !existing.historialCursos.IS6041) {
        existing.historialCursos = Object.assign({}, existing.historialCursos, su.historialCursos);
        dirty = true;
      }
    });

    // Actualizar perfil de U-ALU-1 si no tiene historialCursos
    const alu1 = s.usuarios.find(u => u.id === 'U-ALU-1');
    if (alu1 && (!alu1.historialCursos || !alu1.historialCursos.IG7062)) {
      const seedAlu1 = seed().usuarios.find(u => u.id === 'U-ALU-1');
      if (seedAlu1) {
        alu1.historialCursos = seedAlu1.historialCursos;
        alu1.perfil = Object.assign({}, alu1.perfil, seedAlu1.perfil);
        dirty = true;
      }
    }

    // Asegurar permiso de certificaciones para U-ADM-1
    const adm1 = s.usuarios.find(u => u.id === 'U-ADM-1');
    if (adm1 && adm1.permisos && !adm1.permisos.includes('certificaciones')) {
      adm1.permisos.push('certificaciones');
      dirty = true;
    }

    // Asegurar solicitud de Sebastián Torres Vega como emitida para prueba de no duplicidad
    if (!s.solicitudes.some(sol => sol.id === '2026.11024')) {
      const solSebas = seed().solicitudes.find(sol => sol.id === '2026.11024');
      if (solSebas) {
        s.solicitudes.unshift(solSebas);
        dirty = true;
      }
    }

    // Asegurar que la solicitud pre-emitida exista para U-ALU-1
    if (s.solicitudes && !s.solicitudes.some(sol => sol.certificacionId === 'CP-003' || (sol.tramiteNombre && sol.tramiteNombre.includes('Excel Intermedio')))) {
      const solExcel = seed().solicitudes.find(sol => sol.id === '2026.43545');
      if (solExcel) {
        s.solicitudes.unshift(solExcel);
        dirty = true;
      }
    }

    // Asegurar actualización de T-004 a altas y bajas y costo 0
    if (s.tramites) {
      s.tramites.forEach(t => {
        if (t.id === 'T-004' || t.nombre === 'CAMBIO DE MODALIDAD DE ESTUDIOS A PRESENCIAL - PREGRADO') {
          t.nombre = 'Cambio de modalidad Presencial a Semi-presencial';
          t.costo = 0.00;
          t.diasEntrega = 0;
          t.requiereAprobacion = false;
          dirty = true;
        }
      });
    }

    if (dirty) save(s);
    return s;
  }
  function save(db) { localStorage.setItem(KEY, JSON.stringify(db)); }

  // -------- Reglas de elegibilidad (¿a quién se le muestra el trámite?) --------
  function elegible(tramite, perfil) {
    if (!tramite.activo) return false;
    const a = tramite.audiencia || {};
    if (a.niveles && a.niveles.length && !a.niveles.includes(perfil.nivel)) return false;
    if (a.ciclos && a.ciclos.length && !a.ciclos.includes(perfil.ciclo)) return false;
    if (a.minCreditos && perfil.creditos < a.minCreditos) return false;
    if (a.promedioMin && perfil.promedio < a.promedioMin) return false;
    if (a.tercioSuperior && !perfil.tercioSuperior) return false;
    if (a.quintoSuperior && !perfil.quintoSuperior) return false;
    return true;
  }

  // Texto legible de la audiencia configurada
  function audienciaTexto(a) {
    if (!a) return ['Todos los alumnos'];
    const out = [];
    if (a.niveles && a.niveles.length) out.push(a.niveles.map(n => n === 'pregrado' ? 'Pregrado' : 'Postgrado').join(' / '));
    else out.push('Todos los niveles');
    if (a.ciclos && a.ciclos.length) out.push('Ciclos: ' + a.ciclos.join(', '));
    if (a.minCreditos) out.push('≥ ' + a.minCreditos + ' créditos');
    if (a.promedioMin) out.push('Promedio ≥ ' + a.promedioMin);
    if (a.tercioSuperior) out.push('Tercio superior');
    if (a.quintoSuperior) out.push('Quinto superior');
    return out;
  }

  window.DB = {
    KEY, TIPOS, MODELOS, ESTADOS,
    load, save, reset() { const s = seed(); save(s); return s; },
    elegible, audienciaTexto,
    // helpers de acceso
    certificacionesProgresivas(alumnoId) {
      const db = load();
      return db.certificacionesProgresivas || [];
    },
    getCertificacion(id) {
      const db = load();
      return (db.certificacionesProgresivas || []).find(c => c.id === id || c.codigo === id);
    },
    actualizarCursosCertificacion(certId, cursos) {
      const db = load();
      if (!db.certificacionesProgresivas) return null;
      const cert = db.certificacionesProgresivas.find(c => c.id === certId || c.codigo === certId);
      if (cert) {
        cert.cursos = cursos;
        save(db);
        return cert;
      }
      return null;
    },
    cursosDisponiblesMalla(programaId = 'PROG-ISI') {
      if (programaId === 'PROG-IND') {
        return [
          { codigo: 'IN4008', nombre: 'ESTADÍSTICA APLICADA A LA INGENIERÍA', ciclo: 3, tipo: 'O', creditaje: 4 },
          { codigo: 'IN5011', nombre: 'INGENIERÍA DE MÉTODOS Y TIEMPOS', ciclo: 4, tipo: 'O', creditaje: 4 },
          { codigo: 'IN5024', nombre: 'CONTROL ESTADÍSTICO DE LA CALIDAD', ciclo: 5, tipo: 'O', creditaje: 4 },
          { codigo: 'IN5032', nombre: 'GESTIÓN DE OPERACIONES INDUSTRIALES', ciclo: 6, tipo: 'O', creditaje: 4 },
          { codigo: 'IN5040', nombre: 'SEGURIDAD Y SALUD OCUPACIONAL', ciclo: 6, tipo: 'O', creditaje: 3 },
          { codigo: 'IN6012', nombre: 'GESTIÓN DE LA CADENA DE SUMINISTRO', ciclo: 7, tipo: 'O', creditaje: 4 },
          { codigo: 'IN6025', nombre: 'PLANEAMIENTO Y CONTROL DE INVENTARIOS', ciclo: 7, tipo: 'O', creditaje: 4 },
          { codigo: 'IN6038', nombre: 'LOGÍSTICA Y DISTRIBUCIÓN INTERNACIONAL', ciclo: 8, tipo: 'O', creditaje: 4 },
          { codigo: 'IN6044', nombre: 'SIMULACIÓN DE PROCESOS INDUSTRIALES', ciclo: 8, tipo: 'O', creditaje: 4 },
          { codigo: 'IN7010', nombre: 'LEAN MANUFACTURING Y SIX SIGMA', ciclo: 9, tipo: 'O', creditaje: 4 }
        ];
      }
      if (programaId === 'PROG-ADNI') {
        return [
          { codigo: 'AN3005', nombre: 'ECONOMÍA INTERNACIONAL', ciclo: 3, tipo: 'O', creditaje: 4 },
          { codigo: 'AN4011', nombre: 'FUNDAMENTOS DE COMERCIO EXTERIOR', ciclo: 4, tipo: 'O', creditaje: 4 },
          { codigo: 'AN5022', nombre: 'GESTIÓN ADUANERA Y ARANCELARIA', ciclo: 5, tipo: 'O', creditaje: 4 },
          { codigo: 'AN6031', nombre: 'COSTOS Y COTIZACIONES INTERNACIONALES', ciclo: 6, tipo: 'O', creditaje: 4 },
          { codigo: 'AN6039', nombre: 'CONTRATOS Y MEDIOS DE PAGO GLOBALES', ciclo: 6, tipo: 'O', creditaje: 3 },
          { codigo: 'AN7014', nombre: 'INTELIGENCIA COMERCIAL INTERNACIONAL', ciclo: 7, tipo: 'O', creditaje: 4 },
          { codigo: 'AN7026', nombre: 'FINANZAS INTERNACIONALES', ciclo: 7, tipo: 'O', creditaje: 4 },
          { codigo: 'AN8033', nombre: 'MARKETING INTERNACIONAL', ciclo: 8, tipo: 'O', creditaje: 4 },
          { codigo: 'AN8042', nombre: 'PLAN DE NEGOCIOS DE EXPORTACIÓN', ciclo: 8, tipo: 'O', creditaje: 4 },
          { codigo: 'AN9015', nombre: 'NEGOCIACIÓN Y TRATADOS COMERCIALES', ciclo: 9, tipo: 'O', creditaje: 4 }
        ];
      }
      const todos = [
        { codigo: 'MA1001', nombre: 'MATEMÁTICA DISCRETA', ciclo: 2, tipo: 'O', creditaje: 4 },
        { codigo: 'IS6011', nombre: 'ALGORÍTMICA Y ESTRUCTURA DE DATOS', ciclo: 3, tipo: 'O', creditaje: 4 },
        { codigo: 'IG7062', nombre: 'GESTIÓN DE PROCESOS DE NEGOCIO', ciclo: 3, tipo: 'O', creditaje: 4 },
        { codigo: 'IS6021', nombre: 'PROGRAMACIÓN ORIENTADA A OBJETOS', ciclo: 4, tipo: 'O', creditaje: 4 },
        { codigo: 'IS6032', nombre: 'BASE DE DATOS', ciclo: 4, tipo: 'O', creditaje: 4 },
        { codigo: 'IS6041', nombre: 'INTRODUCCIÓN A LOS LENGUAJES DE PROGRAMACIÓN', ciclo: 5, tipo: 'O', creditaje: 4 },
        { codigo: 'IS6051', nombre: 'SISTEMAS OPERATIVOS Y PROGRAMACIÓN', ciclo: 5, tipo: 'O', creditaje: 4 },
        { codigo: 'IS6052', nombre: 'SOFTWARE II: ANÁLISIS Y DISEÑO', ciclo: 5, tipo: 'O', creditaje: 4 },
        { codigo: 'IS6053', nombre: 'ARQUITECTURA DE COMPUTADORAS', ciclo: 5, tipo: 'O', creditaje: 4 },
        { codigo: 'IS6064', nombre: 'SOFTWARE III: CONSTRUCCIÓN Y TRANSICIÓN', ciclo: 6, tipo: 'O', creditaje: 4 },
        { codigo: 'IS6065', nombre: 'CIRCUITOS DIGITALES Y ELECTRÓNICOS', ciclo: 6, tipo: 'O', creditaje: 4 },
        { codigo: 'IS6066', nombre: 'REDES DE COMUNICACIÓN DE DATOS', ciclo: 6, tipo: 'O', creditaje: 4 },
        { codigo: 'IS6074', nombre: 'DESARROLLO DE APLICACIONES WEB', ciclo: 6, tipo: 'O', creditaje: 4 },
        { codigo: 'IS6071', nombre: 'INTERNET DE LAS COSAS', ciclo: 7, tipo: 'O', creditaje: 4 },
        { codigo: 'IS6077', nombre: 'SOFTWARE IV: PROYECTO INTEGRADOR', ciclo: 7, tipo: 'O', creditaje: 4 },
        { codigo: 'IS6081', nombre: 'DESARROLLO DE APLICACIONES MÓVILES', ciclo: 7, tipo: 'O', creditaje: 4 },
        { codigo: 'IS6054', nombre: 'ARQUITECTURA TECNOLÓGICA EN LA NUBE', ciclo: 7, tipo: 'O', creditaje: 4 },
        { codigo: 'IS6061', nombre: 'SERVICIOS COGNITIVOS IN CLOUD', ciclo: 8, tipo: 'O', creditaje: 4 },
        { codigo: 'IS6082', nombre: 'SOFTWARE V: PROCESOS Y GESTIÓN DE PROYECTOS', ciclo: 8, tipo: 'O', creditaje: 4 },
        { codigo: 'IS6085', nombre: 'PRINCIPIOS DE LOS SISTEMAS DISTRIBUIDOS', ciclo: 8, tipo: 'O', creditaje: 4 },
        { codigo: 'IS6086', nombre: 'ANÁLISIS Y VISUALIZACIÓN DE DATOS', ciclo: 8, tipo: 'O', creditaje: 4 },
        { codigo: 'AD5010', nombre: 'GESTIÓN ESTRATÉGICA Y LIDERAZGO TI', ciclo: 8, tipo: 'O', creditaje: 3 },
        { codigo: 'IS6072', nombre: 'GESTIÓN DE CIENCIA Y DATOS IN CLOUD', ciclo: 9, tipo: 'O', creditaje: 4 },
        { codigo: 'IS6073', nombre: 'INGENIERÍA DE SOFTWARE SEGURO', ciclo: 9, tipo: 'O', creditaje: 4 },
        { codigo: 'IS6091', nombre: 'CIBERSEGURIDAD Y HACKING ÉTICO', ciclo: 9, tipo: 'O', creditaje: 4 },
        { codigo: 'IS6093', nombre: 'COMPUTACIÓN DISTRIBUIDA', ciclo: 9, tipo: 'O', creditaje: 4 },
        { codigo: 'IS6099', nombre: 'TALLER DE TESIS I: METODOLOGÍA', ciclo: 9, tipo: 'O', creditaje: 4 },
        { codigo: 'IS6100', nombre: 'TALLER DE TESIS II: SUSTENTACIÓN', ciclo: 10, tipo: 'O', creditaje: 4 },
        { codigo: 'IS6104', nombre: 'IA GENERATIVA PARA LOS NEGOCIOS', ciclo: 10, tipo: 'O', creditaje: 4 }
      ];
      return todos;
    },
    certificacionEmitida(alumnoId, certId) {
      const db = load();
      return (db.solicitudes || []).find(s => {
        if (s.alumnoId !== alumnoId && s.alumnoCodigo !== alumnoId) return false;
        if (s.estado !== 'Emitido') return false;
        if (s.certificacionId && s.certificacionId === certId) return true;
        const cert = (db.certificacionesProgresivas || []).find(c => c.id === certId);
        if (cert && s.tramiteNombre && s.tramiteNombre.includes(cert.titulo)) return true;
        return false;
      });
    },
    tieneDeuda(usuario) {
      if (!usuario) return false;
      const p = usuario.perfil || {};
      return (p.deuda && p.deuda > 0) || p.tieneDeuda === true;
    },
    tramites() { return load().tramites; },
    solicitudes() { return load().solicitudes; },
    usuarios() { return load().usuarios; },
    buscarAlumnos(query, institucion) {
      const db = load();
      const q = (query || '').toLowerCase().trim();
      const instNorm = (institucion || '').toLowerCase();
      return (db.usuarios || []).filter(u => {
        if (u.rol !== 'alumno') return false;
        if (instNorm && instNorm !== 'todas') {
          const uInst = (u.institucion || '').toLowerCase();
          const matchInst = (instNorm.includes('wiener') && (uInst.includes('wiener') || !uInst.includes('carrión') && !uInst.includes('carrion'))) ||
            (instNorm.includes('carrión') || instNorm.includes('carrion')) && (uInst.includes('carrión') || uInst.includes('carrion') || (u.carreras && u.carreras.some(c => c.toLowerCase().includes('técnic') || c.toLowerCase().includes('drenaje') || c.toLowerCase().includes('podolog'))));
          if (!matchInst) return false;
        }
        if (!q) return true;
        const match = (u.codigo || '').toLowerCase().includes(q) ||
          (u.nombre || '').toLowerCase().includes(q) ||
          (u.dni || '').toLowerCase().includes(q);
        return match;
      });
    },
    areas() { return load().areas || []; },
    requisitos() { return load().requisitos || []; },
    conceptos() { return load().conceptos || []; },
    sedesCatalogo() { return load().sedesCatalogo || []; },
    colaboradores() { return load().colaboradores || []; },
    getTramite(id) { return load().tramites.find(t => t.id === id); },
    getUsuario(id) { return load().usuarios.find(u => u.id === id); },
    getArea(id) { return (load().areas || []).find(a => a.id === id); },
    getRequisito(id) { return (load().requisitos || []).find(r => r.id === id || r.codigo === id); },
    upsertTramite(t) {
      const db = load();
      const i = db.tramites.findIndex(x => x.id === t.id);
      if (t.permiteEmisionMasiva === undefined && i >= 0) {
        t.permiteEmisionMasiva = Boolean(db.tramites[i].permiteEmisionMasiva);
      } else {
        t.permiteEmisionMasiva = Boolean(t.permiteEmisionMasiva);
      }
      if (i >= 0) db.tramites[i] = t; else { t.id = 'T-' + String(db.tramites.length + 1).padStart(3, '0'); db.tramites.push(t); }
      save(db); return t;
    },
    deleteTramite(id) { const db = load(); db.tramites = db.tramites.filter(t => t.id !== id); save(db); },
    upsertArea(a) {
      const db = load();
      if (!db.areas) db.areas = [];
      const i = db.areas.findIndex(x => x.id === a.id);
      if (i >= 0) db.areas[i] = a; else { a.id = 'A-' + String(db.areas.length + 1).padStart(3, '0'); db.areas.push(a); }
      save(db); return a;
    },
    deleteArea(id) { const db = load(); db.areas = (db.areas || []).filter(a => a.id !== id); save(db); },
    upsertRequisito(r) {
      const db = load();
      if (!db.requisitos) db.requisitos = [];
      const i = db.requisitos.findIndex(x => x.id === r.id);
      if (i >= 0) db.requisitos[i] = r; else { r.id = 'REQ-' + String(db.requisitos.length + 1).padStart(3, '0'); r.codigo = r.id; db.requisitos.push(r); }
      save(db); return r;
    },
    deleteRequisito(id) { const db = load(); db.requisitos = (db.requisitos || []).filter(r => r.id !== id); save(db); },
    adjuntarPlantillaRequisito(id, plantillaDoc) {
      const db = load();
      if (!db.requisitos) db.requisitos = [];
      const r = db.requisitos.find(x => x.id === id || x.codigo === id);
      if (r) {
        r.plantillaDoc = plantillaDoc;
        save(db);
        return r;
      }
      return null;
    },
    upsertUsuario(u) {
      const db = load();
      const i = db.usuarios.findIndex(x => x.id === u.id);
      if (i >= 0) db.usuarios[i] = u; else { u.id = 'U-' + (u.rol === 'director' ? 'DIR' : u.rol === 'docente' ? 'DOC' : u.rol === 'alumno' ? 'ALU' : 'ADM') + '-' + Date.now().toString().slice(-6); db.usuarios.push(u); }
      save(db); return u;
    },
    deleteUsuario(id) {
      const db = load();
      db.usuarios = (db.usuarios || []).filter(u => u.id !== id);
      save(db);
    },
    matrizSeguridad() {
      const db = load();
      if (!db.matrizSeguridad) {
        db.matrizSeguridad = seed().matrizSeguridad;
        save(db);
      }
      return db.matrizSeguridad;
    },
    saveMatrizSeguridad(m) {
      const db = load();
      db.matrizSeguridad = m;
      save(db);
      return m;
    },
    getResponsablesByArea(areaNombre) {
      const db = load();
      if (!areaNombre) return [];
      const area = (db.areas || []).find(a => (a.nombre || '').toLowerCase() === (areaNombre || '').toLowerCase());
      return area ? (area.responsables || []) : [];
    },
    getUsuariosByArea(areaNombre) {
      const db = load();
      if (!areaNombre) return [];
      return (db.usuarios || []).filter(u => u.rol !== 'alumno' && (u.area || '').toLowerCase() === (areaNombre || '').toLowerCase());
    },
    syncResponsableConUsuario(areaNombre, resp) {
      if (!resp || !resp.personal) return null;
      const db = load();
      if (!db.usuarios) db.usuarios = [];
      let u = db.usuarios.find(x => x.codigo === 'PER-' + resp.personal || x.codigo === resp.personal || (x.dni && resp.dni && x.dni === resp.dni) || (x.nombre && x.nombre.toLowerCase() === (resp.nombre || '').toLowerCase()));
      
      let rol = resp.rol || 'administrativo';
      const cargoLower = (resp.cargo || '').toLowerCase();
      if (!resp.rol) {
        if (cargoLower.includes('director') || cargoLower.includes('decano')) {
          rol = 'director';
        } else if (cargoLower.includes('docente') || cargoLower.includes('dictaminador') || cargoLower.includes('evaluador') || cargoLower.includes('revisor')) {
          rol = 'docente';
        }
      }

      const cod = 'PER-' + resp.personal;
      const emailPart = (resp.nombre || 'colaborador').split(',')[0].trim().toLowerCase().replace(/[^a-z0-9]/g, '');
      const email = (emailPart ? emailPart.slice(0, 8) : 'colaborador') + '@uwiener.edu.pe';

      if (!u) {
        u = {
          id: 'U-' + (rol === 'director' ? 'DIR' : rol === 'docente' ? 'DOC' : 'ADM') + '-' + resp.personal,
          rol: rol,
          nombre: resp.nombre || 'Colaborador Wiener',
          codigo: cod,
          email: email,
          dni: resp.dni || ('4' + String(resp.personal).padStart(7, '0').slice(-7)),
          estado: resp.activo ? 'activo' : 'inactivo',
          area: areaNombre || 'Registros Académicos',
          cargo: resp.cargo || 'Responsable',
          sede: resp.sede || (db.sedesCatalogo && db.sedesCatalogo[0]) || ''
        };
        db.usuarios.push(u);
      } else {
        u.area = areaNombre || u.area;
        u.cargo = resp.cargo || u.cargo;
        u.rol = rol;
        if (resp.sede) u.sede = resp.sede;
        if (resp.activo !== undefined) u.estado = resp.activo ? 'activo' : 'inactivo';
      }
      save(db);
      return u;
    },
    addSolicitud(s) { const db = load(); db.solicitudes.unshift(s); save(db); return s; },
    updateSolicitud(s) { const db = load(); const i = db.solicitudes.findIndex(x => x.id === s.id); if (i >= 0) db.solicitudes[i] = s; save(db); return s; },
    getSolicitud(idOrTicket) { return load().solicitudes.find(s => s.id === idOrTicket || s.ticket === idOrTicket); },
    generarObligacionPago(idOrTicket) {
      const db = load();
      const s = db.solicitudes.find(x => x.id === idOrTicket || x.ticket === idOrTicket);
      if (!s) return null;
      if (!s.pago) s.pago = { estado: 'pendiente', monto: s.costo };
      s.pago.obligacionGenerada = true;
      const now = new Date();
      s.pago.fechaObligacion = now.toISOString().slice(0, 10) + ' ' + now.toTimeString().slice(0, 5);
      if (!s.historial) s.historial = [];
      s.historial.push({
        estado: s.estado,
        fecha: s.pago.fechaObligacion,
        nota: 'Obligación de pago generada por el administrativo (Monto: S/ ' + Number(s.pago.monto || s.costo).toFixed(2) + ')'
      });
      save(db);
      return s;
    },
    simularPagoSolicitud(idOrTicket) {
      const db = load();
      const s = db.solicitudes.find(x => x.id === idOrTicket || x.ticket === idOrTicket);
      if (!s) return null;
      if (!s.pago) s.pago = { monto: s.costo };
      s.pago.estado = 'pagado';
      s.pago.obligacionGenerada = true;
      const now = new Date();
      s.pago.fechaPago = now.toISOString().slice(0, 10) + ' ' + now.toTimeString().slice(0, 8);
      s.pago.nroDocumento = 'REC-' + new Date().getFullYear() + '-' + Math.floor(100000 + Math.random() * 900000);
      if (!s.historial) s.historial = [];
      s.historial.push({
        estado: s.estado,
        fecha: s.pago.fechaPago,
        nota: 'Pago confirmado en caja / pasarela (Doc: ' + s.pago.nroDocumento + ')'
      });
      save(db);
      return s;
    },
    cambiarArchivoRequisito(idOrTicket, reqId, nuevoNombreArchivo) {
      const db = load();
      const s = db.solicitudes.find(x => x.id === idOrTicket || x.ticket === idOrTicket);
      if (!s) return null;
      if (!s.historial) s.historial = [];
      const r = (s.requisitos || []).find(x => x.id === reqId);
      if (r) {
        const anterior = r.archivo;
        r.archivo = nuevoNombreArchivo;
        const now = new Date();
        const fechaStr = now.toISOString().slice(0, 10) + ' ' + now.toTimeString().slice(0, 5);
        s.historial.push({
          estado: s.estado,
          fecha: fechaStr,
          nota: `Archivo de requisito «${(r.titulo || '').slice(0, 30)}» actualizado de [${anterior}] a [${nuevoNombreArchivo}] por el administrativo`
        });
        save(db);
      }
      return s;
    },
    toggleCumpleRequisito(idOrTicket, reqId, cumple) {
      const db = load();
      const s = db.solicitudes.find(x => x.id === idOrTicket || x.ticket === idOrTicket);
      if (!s) return null;
      const r = (s.requisitos || []).find(x => x.id === reqId);
      if (r) {
        r.cumple = cumple;
        save(db);
      }
      return s;
    },
    grabarMensajeSolicitante(idOrTicket, mensaje) {
      const db = load();
      const s = db.solicitudes.find(x => x.id === idOrTicket || x.ticket === idOrTicket);
      if (!s) return null;
      s.mensajeSolicitante = mensaje;
      if (!s.historial) s.historial = [];
      const now = new Date();
      const fechaStr = now.toISOString().slice(0, 10) + ' ' + now.toTimeString().slice(0, 5);
      s.historial.push({
        estado: s.estado,
        fecha: fechaStr,
        nota: 'Mensaje institucional grabado para el estudiante'
      });
      save(db);
      return s;
    },
    actualizarEstadoSolicitud(idOrTicket, nuevoEstado, activo) {
      const db = load();
      const s = db.solicitudes.find(x => x.id === idOrTicket || x.ticket === idOrTicket);
      if (!s) return null;
      s.estado = nuevoEstado;
      if (activo !== undefined) s.activo = activo;
      if (!s.historial) s.historial = [];
      const now = new Date();
      const fechaStr = now.toISOString().slice(0, 10) + ' ' + now.toTimeString().slice(0, 5);
      s.historial.push({
        estado: s.estado,
        fecha: fechaStr,
        nota: 'Estado actualizado a «' + nuevoEstado + '» (Activo: ' + (s.activo ? 'Sí' : 'No') + ')'
      });
      save(db);
      return s;
    },
    avanzarEtapaProceso(idOrTicket, ordenEtapa, observacionInterna) {
      const db = load();
      const s = db.solicitudes.find(x => x.id === idOrTicket || x.ticket === idOrTicket);
      if (!s) return null;
      const step = (s.proceso || []).find(p => p.orden === ordenEtapa);
      if (step) {
        step.estado = 'Procede';
        if (observacionInterna !== undefined) step.observacionInterna = observacionInterna;
        const now = new Date();
        step.fechaAtencion = now.toISOString().slice(0, 10) + ' ' + now.toTimeString().slice(0, 5);
        const todasAtendidas = s.proceso.every(p => p.estado === 'Atendido' || p.estado === 'Procede');
        if (todasAtendidas) {
          s.estado = 'Aprobado';
        } else {
          s.estado = 'En revisión';
        }
        if (!s.historial) s.historial = [];
        s.historial.push({
          estado: s.estado,
          fecha: step.fechaAtencion,
          nota: `Etapa ${ordenEtapa} (${step.area}) atendida: Procede. Obs: ${observacionInterna || 'Conforme'}`
        });
        save(db);
      }
      return s;
    },
    subsanarSolicitud(id, { nota, adjuntoNombre }) {
      const db = load();
      const s = db.solicitudes.find(x => x.id === id);
      if (!s) return null;
      s.estado = 'En revisión';
      s.requiereSubsanacion = false;
      s.observacion = 'Subsanación ingresada por el alumno. En cola de revisión prioritaria.';
      if (adjuntoNombre) s.adjunto = adjuntoNombre;
      const now = new Date();
      const fechaStr = now.toISOString().slice(0, 10) + ' ' + now.toTimeString().slice(0, 5);
      s.historial.push({
        estado: 'En revisión',
        fecha: fechaStr,
        nota: 'Subsanación enviada: ' + (nota || 'Requisito actualizado por el alumno') + (adjuntoNombre ? ' (Archivo: ' + adjuntoNombre + ')' : '')
      });
      save(db);
      return s;
    },

    // ======== MÓDULO EMISIÓN MASIVA DE CERTIFICACIONES PROGRESIVAS ========
    programasCertificaciones() {
      const db = load();
      return db.programasCertificaciones || seed().programasCertificaciones || [];
    },
    programacionesEmision() {
      const db = load();
      return db.programacionesEmision || [];
    },
    lotesEmision() {
      const db = load();
      return db.lotesEmision || [];
    },
    programarEmisionMasiva(datos) {
      const db = load();
      if (!db.programacionesEmision) db.programacionesEmision = [];
      const item = {
        id: datos.id || ('PROG-' + Date.now()),
        nombre: datos.nombre || 'Emisión Programada Cierre de Ciclo',
        programaId: datos.programaId || 'PROG-ISI',
        programaNombre: datos.programaNombre || 'Ingeniería de Sistemas e Informática',
        certificacionId: datos.certificacionId || 'CP-ISI-01',
        certificacionTitulo: datos.certificacionTitulo || 'Certificación en "Gestión de Procesos y Datos Digitales"',
        cicloOtorgamiento: datos.cicloOtorgamiento || 'Ciclo VI',
        periodo: datos.periodo || '2026-II',
        fechaEjecucion: datos.fechaEjecucion || new Date().toISOString(),
        estado: datos.estado || 'Programado',
        creadoPor: datos.creadoPor || 'Carlos Mendoza Ríos (Registros Académicos)',
        fechaCreacion: datos.fechaCreacion || new Date().toISOString().slice(0, 10),
        alumnosEstimados: datos.alumnosEstimados || 40,
        reglas: datos.reglas || { notaMinima: 14.0, exigirSinDeuda: true, omitirYaEmitidos: true },
        canalDespacho: 'Correo institucional @uwiener.edu.pe',
        frecuencia: datos.frecuencia || 'Única al cierre de ciclo',
        observacion: datos.observacion || 'Ejecución programada automática por cierre de periodo lectivo.'
      };
      db.programacionesEmision.unshift(item);
      save(db);
      return item;
    },
    actualizarProgramacionEmision(id, datos) {
      const db = load();
      if (!db.programacionesEmision) db.programacionesEmision = [];
      const idx = db.programacionesEmision.findIndex(p => p.id === id);
      if (idx !== -1) {
        db.programacionesEmision[idx] = Object.assign({}, db.programacionesEmision[idx], datos, {
          id: id,
          fechaModificacion: new Date().toLocaleString('es-PE')
        });
        save(db);
        return db.programacionesEmision[idx];
      }
      return null;
    },
    eliminarProgramacionEmision(id) {
      const db = load();
      db.programacionesEmision = (db.programacionesEmision || []).filter(p => p.id !== id);
      save(db);
      return { ok: true };
    },
    togglePausaProgramacion(id) {
      const db = load();
      const item = (db.programacionesEmision || []).find(p => p.id === id);
      if (item) {
        item.estado = item.estado === 'Pausado' ? 'Programado' : 'Pausado';
        save(db);
      }
      return item;
    },
    ejecutarProgramacionEmision(id) {
      const db = load();
      const prog = (db.programacionesEmision || []).find(p => p.id === id);
      if (!prog) throw new Error('Programación no encontrada: ' + id);

      let targetCertId = prog.certificacionId;
      if (!targetCertId || targetCertId === 'TODAS') {
        targetCertId = 'CP-ISI-01';
      }

      const res = this.emitirCertificacionesMasivas(null, targetCertId, {
        periodo: prog.periodo || '2026-II',
        notaMinima: (prog.reglas && prog.reglas.notaMinima) || 14.0,
        exigirSinDeuda: prog.reglas ? prog.reglas.exigirSinDeuda !== false : true,
        omitirYaEmitidos: prog.reglas ? prog.reglas.omitirYaEmitidos !== false : true
      });

      prog.estado = 'Completado';
      prog.fechaUltimaEjecucion = new Date().toLocaleString('es-PE');
      prog.ultimoLoteId = res.loteId;
      save(db);

      return { prog, resultado: res };
    },
    getLoteEmision(id) {
      const db = load();
      return (db.lotesEmision || []).find(l => l.id === id);
    },
    cancelarProgramacionEmision(id) {
      return this.togglePausaProgramacion(id);
    },
    evaluarAlumnosCertificacion(certId, opciones = {}) {
      const db = load();
      const cert = (db.certificacionesProgresivas || []).find(c => c.id === certId || c.codigo === certId);
      if (!cert) return [];

      const notaMinima = opciones.notaMinima != null ? Number(opciones.notaMinima) : 14.0;
      const exigirSinDeuda = opciones.exigirSinDeuda !== false;
      const omitirYaEmitidos = opciones.omitirYaEmitidos !== false;
      const modalidadFiltro = opciones.modalidad || 'todas';
      const cicloFiltro = opciones.ciclo || 'todos';

      // Alumnos de la carrera correspondiente a la certificación
      const certProgNorm = (cert.programa || cert.carrera || '').toLowerCase();
      const alumnos = (db.usuarios || []).filter(u => {
        if (u.rol !== 'alumno') return false;
        const prog = ((u.perfil && u.perfil.programa) || (u.carreras && u.carreras[0]) || '').toLowerCase();
        const matchProg = prog === certProgNorm
          || (certProgNorm && prog.includes(certProgNorm))
          || (certProgNorm && certProgNorm.includes(prog) && prog.length > 5)
          || (cert.programaId === 'PROG-ISI' && prog.includes('sistemas'));
        if (!matchProg) return false;
        if (modalidadFiltro !== 'todas') {
          const mod = (u.perfil && u.perfil.modalidad) || 'Presencial';
          if (mod.toLowerCase() !== modalidadFiltro.toLowerCase()) return false;
        }
        if (cicloFiltro !== 'todos') {
          const c = (u.perfil && u.perfil.ciclo) || 0;
          if (String(c) !== String(cicloFiltro)) return false;
        }
        return true;
      });

      return alumnos.map(alumno => {
        const perfil = alumno.perfil || {};
        const historial = alumno.historialCursos || {};
        const deudaMonto = Number(perfil.deuda || alumno.deuda || 0);
        const tieneDeuda = deudaMonto > 0;

        const cursosDetalle = cert.cursos.map(cur => {
          const info = historial[cur.codigo] || historial[cur.nombre] || null;
          // Si el alumno tiene historial académico y el curso no está registrado, no ha sido cursado
          const nota = info ? Number(info.nota) : (alumno.historialCursos ? null : (cur.nota != null ? Number(cur.nota) : null));
          const cursado = nota !== null;
          const aprobado = cursado && nota >= notaMinima;
          return {
            codigo: cur.codigo,
            nombre: cur.nombre,
            ciclo: cur.ciclo,
            creditaje: cur.creditaje,
            tipo: cur.tipo,
            nota: nota,
            cursado: cursado,
            aprobado: aprobado,
            cumpleNotaMinima: cursado ? nota >= notaMinima : false
          };
        });

        const totalCursos = cert.cursos.length;
        const cursosAprobados = cursosDetalle.filter(c => c.aprobado).length;
        const cursosCompletos = cursosAprobados === totalCursos;

        const notasList = cursosDetalle.filter(c => c.nota !== null).map(c => c.nota);
        const promedio = notasList.length ? (notasList.reduce((a, b) => a + b, 0) / notasList.length).toFixed(1) : 0;
        const cursosBajaNota = cursosDetalle.filter(c => c.cursado && c.nota < notaMinima);
        const cursosFaltantes = cursosDetalle.filter(c => !c.cursado);

        const emisionPrevia = (db.solicitudes || []).find(s => {
          if (s.alumnoId !== alumno.id && s.alumnoCodigo !== alumno.codigo) return false;
          if (s.estado !== 'Emitido') return false;
          if (s.certificacionId === cert.id) return true;
          if (s.certificacionTitulo && s.certificacionTitulo === cert.titulo) return true;
          if (s.tramiteNombre && s.tramiteNombre.includes(cert.titulo)) return true;
          return false;
        });

        let apto = true;
        let motivo = 'Cumple con todos los requisitos académicos y financieros (Apto para emisión gratuita)';
        let estadoClase = 'apto';

        if (omitirYaEmitidos && emisionPrevia) {
          apto = false;
          estadoClase = 'emitido';
          motivo = `Certificación ya emitida previamente el ${emisionPrevia.fecha || 'anteriormente'} (${emisionPrevia.id}) - Omitido por regla de no duplicidad`;
        } else if (!cursosCompletos) {
          apto = false;
          if (cursosBajaNota.length > 0) {
            estadoClase = 'nota';
            motivo = `Nota menor al mínimo de ${notaMinima.toFixed(2)} en: ${cursosBajaNota.map(c => `${c.codigo} [Nota ${c.nota}]`).join(', ')}`;
          } else {
            estadoClase = 'incompleto';
            motivo = `Cursos incompletos: ${cursosAprobados} de ${totalCursos} asignaturas aprobadas. Pendiente: ${cursosFaltantes.map(c => c.codigo || c.nombre).join(', ')}`;
          }
        } else if (exigirSinDeuda && tieneDeuda) {
          apto = false;
          estadoClase = 'deuda';
          motivo = `Registra deuda financiera pendiente de S/ ${deudaMonto.toFixed(2)} (${perfil.detalleDeuda || 'Aranceles/pensiones'})`;
        }

        return {
          alumnoId: alumno.id,
          codigo: alumno.codigo,
          nombre: alumno.nombre,
          email: alumno.email,
          dni: alumno.dni,
          programa: perfil.programa || cert.carrera,
          ciclo: perfil.ciclo || 8,
          modalidad: perfil.modalidad || 'Presencial',
          certificacionId: cert.id,
          certificacionTitulo: cert.titulo,
          cursosTotal: totalCursos,
          cursosAprobados: cursosAprobados,
          promedio: promedio,
          cursosDetalle: cursosDetalle,
          deudaMonto: deudaMonto,
          tieneDeuda: tieneDeuda,
          detalleDeuda: perfil.detalleDeuda || null,
          emisionPrevia: emisionPrevia,
          apto: apto,
          estadoClase: estadoClase,
          motivo: motivo
        };
      });
    },
    emitirCertificacionesMasivas(alumnosIds, certId, opciones = {}) {
      const db = load();
      const cert = (db.certificacionesProgresivas || []).find(c => c.id === certId || c.codigo === certId);
      if (!cert) throw new Error('Certificación no encontrada: ' + certId);

      const evaluados = this.evaluarAlumnosCertificacion(cert.id, opciones);
      const targetIds = (Array.isArray(alumnosIds) && alumnosIds.length > 0)
        ? alumnosIds
        : evaluados.filter(e => e.apto).map(e => e.alumnoId);

      const loteNum = (db.lotesEmision || []).length + 1;
      const loteId = 'LOTE-' + (opciones.periodo || '2026-II') + '-ISI-' + String(loteNum).padStart(2, '0');
      const fechaNow = new Date().toISOString().slice(0, 10);
      const fechaHoraNow = new Date().toLocaleString('es-PE');
      const periodo = opciones.periodo || '2026-II';
      const emitidos = [];

      for (const aluId of targetIds) {
        const ev = evaluados.find(e => e.alumnoId === aluId);
        if (!ev) continue;
        if (!ev.apto && !opciones.forzar) continue;

        const alumno = db.usuarios.find(u => u.id === aluId);
        if (!alumno) continue;

        const solId = '2026.' + Math.floor(80000 + Math.random() * 19999);
        const nuevaSol = {
          id: solId,
          ticket: solId,
          sedeCodigo: '7803-2',
          sede: '7803-2 - Jr. Larrabure y Unanue 110 Santa Beatriz, Lima',
          institucion: 'Universidad Norbert Wiener',
          tramiteId: 'T-010',
          tramiteNombre: 'Certificación de Conocimiento: ' + cert.titulo,
          certificacionId: cert.id,
          certificacionTitulo: cert.titulo,
          cicloOtorgamiento: cert.cicloOtorgamiento || 'Ciclo VI',
          carrera: alumno.perfil?.programa || cert.carrera,
          periodo: periodo,
          seccion: (alumno.perfil?.ciclo || 8) + 'SI01',
          alumnoId: alumno.id,
          alumnoCodigo: alumno.codigo,
          alumnoNombre: alumno.nombre,
          alumnoDni: alumno.dni,
          alumnoEmail: alumno.email,
          alumnoTelefono: alumno.telefono || '945112233',
          alumnoCelular: alumno.celular || '51945112233',
          estado: 'Emitido',
          activo: true,
          fecha: fechaNow,
          fechaHora: fechaHoraNow,
          costo: 0.00,
          conceptoCodigo: '01020120',
          origen: 'Emisión Masiva Admin - Gratuita',
          loteId: loteId,
          firmas: opciones.firmas || [
            { orden: 1, rol: 'Administrativo', nombre: 'Carlos Mendoza Ríos', cargo: 'Jefatura Operativa de Registros Académicos', fecha: fechaHoraNow, firmaId: 'FDM-ADM-0091' },
            { orden: 2, rol: 'Director', nombre: 'Dr. Miguel Angel Faustor Müller', cargo: 'Director de Registros y Asuntos Académicos', fecha: fechaHoraNow, firmaId: 'FDM-DIR-6119' },
            { orden: 3, rol: 'Decano', nombre: 'Dr. Augusto Salcedo Vílchez', cargo: 'Decano de la Facultad de Ingeniería y Negocios', fecha: fechaHoraNow, firmaId: 'FDM-DEC-0001' }
          ],
          pago: {
            estado: 'exonerado',
            obligacionGenerada: false,
            monto: 0.00,
            metodo: 'Gratuito - Emisión Institucional Masiva',
            carrera: alumno.perfil?.programa || cert.carrera,
            nroDocumento: 'GRATUITO-MASIVO-' + solId,
            operacion: 'INST-2026-CP-' + solId
          },
          detalle: `Emisión masiva institucional gratuita de Certificación de Conocimiento (${cert.titulo}) por cierre de ciclo ${periodo}.`,
          requisitos: [],
          proceso: [
            { orden: 1, area: 'Registros Académicos', plazoHoras: 0, diasRetraso: 0, observacionInterna: 'Emisión masiva aprobada por Administrativo, Director y Decano.', estado: 'Atendido', fechaAtencion: fechaNow }
          ],
          mensajeSolicitante: `Tu ${cert.titulo} ha sido emitida de forma gratuita institucional por cierre de ciclo con firma digital refrendada por Administrativo, Director y Decano, y enviada a tu correo institucional ${alumno.email}. Ya puedes visualizarla y descargarla en 'Mis documentos'.`,
          historial: [
            {
              fecha: fechaHoraNow,
              estado: 'Emitido',
              nota: `Emisión masiva institucional gratuita de Certificación de Conocimiento (${cert.titulo}) por cierre de ciclo ${periodo}. Firmas refrendadas: Administrativo, Director y Decano. Validado cumplimiento de nota mínima ≥ 14.00 y solvencia económica sin deuda. Notificado a correo institucional ${alumno.email}`,
              usuario: 'Carlos Mendoza Ríos (Registros Académicos)'
            }
          ]
        };

        db.solicitudes.unshift(nuevaSol);
        emitidos.push(nuevaSol);
      }

      if (!db.lotesEmision) db.lotesEmision = [];
      const nuevoLote = {
        id: loteId,
        fecha: new Date().toISOString().slice(0, 19).replace('T', ' '),
        fechaFormato: fechaHoraNow,
        programa: cert.programa || cert.carrera,
        programaId: cert.programaId || 'PROG-ISI',
        certificacionId: cert.id,
        certificacionTitulo: cert.titulo,
        cicloOtorgamiento: cert.cicloOtorgamiento || 'Ciclo VI',
        periodo: periodo,
        totalAlumnos: emitidos.length,
        tasaEntrega: '100% (' + emitidos.length + '/' + emitidos.length + ')',
        canalDespacho: 'Correo Institucional (@uwiener.edu.pe)',
        estado: 'Despachado',
        usuario: 'Carlos Mendoza Ríos (Registros Académicos)',
        tipo: 'Cierre de Ciclo Masivo Gratuito',
        firmas: opciones.firmas || [
          { orden: 1, rol: 'Administrativo', nombre: 'Carlos Mendoza Ríos', cargo: 'Jefatura Operativa de Registros', fecha: fechaHoraNow, firmado: true, firmaId: 'FDM-ADM-0091' },
          { orden: 2, rol: 'Director', nombre: 'Dr. Miguel Angel Faustor Müller', cargo: 'Director de Escuela y Registros', fecha: fechaHoraNow, firmado: true, firmaId: 'FDM-DIR-6119' },
          { orden: 3, rol: 'Decano', nombre: 'Dr. Augusto Salcedo Vílchez', cargo: 'Decano de la Facultad', fecha: fechaHoraNow, firmado: true, firmaId: 'FDM-DEC-0001' }
        ],
        alumnosEmitidos: emitidos.map(e => ({
          codigo: e.alumnoCodigo,
          nombre: e.alumnoNombre,
          email: e.alumnoEmail,
          folio: e.id,
          fecha: fechaHoraNow
        }))
      };

      db.lotesEmision.unshift(nuevoLote);
      save(db);
      return { loteId, nuevoLote, emitidos, total: emitidos.length };
    },
    certificacionesPorPrograma(programaId = 'TODOS') {
      const db = load();
      const all = (db.certificacionesProgresivas || []).filter(c => c.gratuito === true || !!c.programaId);
      if (!programaId || programaId === 'TODOS' || programaId === 'TODAS') {
        return all;
      }
      return all.filter(c => c.programaId === programaId);
    },
    evaluarLoteCertificaciones(opciones = {}) {
      const programaId = opciones.programaId || 'TODOS';
      const certId = opciones.certificacionId || 'TODOS';
      const allProgCerts = this.certificacionesPorPrograma(programaId);

      let targetCerts = [];
      if (certId && certId !== 'TODOS' && certId !== 'TODAS') {
        const single = this.getCertificacion(certId);
        if (single) targetCerts = [single];
      } else {
        targetCerts = allProgCerts;
      }

      const documentos = [];
      const estudiantesMap = new Map();
      const mencionesMap = new Map();
      let docSeq = 1;

      targetCerts.forEach(cert => {
        const evals = this.evaluarAlumnosCertificacion(cert.id, opciones);
        evals.filter(e => e.apto).forEach(ev => {
          const docItem = {
            docTempId: 'DOC-PREV-' + String(docSeq++).padStart(3, '0'),
            alumnoId: ev.alumnoId,
            codigo: ev.codigo,
            nombre: ev.nombre,
            email: ev.email,
            dni: ev.dni,
            programa: ev.programa,
            programaId: cert.programaId || 'PROG-ISI',
            ciclo: ev.ciclo,
            modalidad: ev.modalidad,
            certificacionId: cert.id,
            certificacionTitulo: cert.titulo,
            cicloOtorgamiento: cert.cicloOtorgamiento || 'Ciclo VI',
            competencia: cert.competencia || cert.area || '',
            descripcion: cert.descripcion || '',
            promedio: ev.promedio,
            cursosTotal: ev.cursosTotal,
            cursosAprobados: ev.cursosAprobados,
            cursosDetalle: ev.cursosDetalle
          };
          documentos.push(docItem);

          if (!estudiantesMap.has(ev.alumnoId)) {
            estudiantesMap.set(ev.alumnoId, {
              alumnoId: ev.alumnoId,
              codigo: ev.codigo,
              nombre: ev.nombre,
              email: ev.email,
              programa: ev.programa,
              cantidadCertificaciones: 0
            });
          }
          estudiantesMap.get(ev.alumnoId).cantidadCertificaciones += 1;

          if (!mencionesMap.has(cert.id)) {
            mencionesMap.set(cert.id, {
              id: cert.id,
              titulo: cert.titulo,
              programa: cert.programa || cert.carrera,
              programaId: cert.programaId || 'PROG-ISI',
              cicloOtorgamiento: cert.cicloOtorgamiento || 'Ciclo VI',
              competencia: cert.competencia || cert.area || '',
              descripcion: cert.descripcion || '',
              cursos: cert.cursos || [],
              cantidadDocumentos: 0
            });
          }
          mencionesMap.get(cert.id).cantidadDocumentos += 1;
        });
      });

      return {
        documentos,
        totalDocumentos: documentos.length,
        totalEstudiantes: estudiantesMap.size,
        estudiantesResumen: Array.from(estudiantesMap.values()),
        menciones: Array.from(mencionesMap.values()),
        certificacionesEvaluadas: targetCerts.length
      };
    },
    getFirmantesPorPrograma(programaId) {
      const progs = this.programasCertificaciones();
      const prog = progs.find(p => p.id === programaId) || progs[0];
      const administrativo = {
        usuario: 'Carlos Mendoza Ríos',
        cargo: 'Jefatura Operativa de Registros Académicos',
        firmaId: 'FDM-ADM-0091'
      };
      const director = (prog && prog.director) || {
        usuario: 'Mg. Ricardo Alberto Mendoza Salas',
        cargo: 'Director de Escuela de Ingeniería de Sistemas e Informática',
        firmaId: 'FDM-DIR-ISI01'
      };
      const decano = (prog && prog.decano) || {
        usuario: 'Dr. Augusto Salcedo Vílchez',
        cargo: 'Decano de la Facultad de Ingeniería y Negocios',
        firmaId: 'FDM-DEC-FIN01'
      };
      return {
        programaId: prog ? prog.id : 'PROG-ISI',
        programaNombre: prog ? prog.nombre : 'Ingeniería de Sistemas e Informática',
        facultad: prog ? prog.facultad : 'Facultad de Ingeniería y Negocios',
        administrativo,
        director: Object.assign({}, director),
        decano: Object.assign({}, decano)
      };
    },
    getFirmantesResumen(programaIds) {
      const progs = this.programasCertificaciones();
      const ids = Array.isArray(programaIds)
        ? Array.from(new Set(programaIds.filter(Boolean)))
        : (programaIds && programaIds !== 'TODOS' ? [programaIds] : []);

      const administrativo = {
        usuario: 'Carlos Mendoza Ríos',
        cargo: 'Jefatura Operativa de Registros Académicos',
        firmaId: 'FDM-ADM-0091'
      };

      const targetProgs = ids.length > 0
        ? ids.map(id => progs.find(p => p.id === id)).filter(Boolean)
        : progs.filter(p => p.certificacionesIds && p.certificacionesIds.length > 0);

      if (targetProgs.length <= 1) {
        const single = this.getFirmantesPorPrograma(targetProgs[0] ? targetProgs[0].id : 'PROG-ISI');
        return {
          esMultiple: false,
          administrativo,
          director: Object.assign({ lista: [{ programaId: single.programaId, programa: single.programaNombre, ...single.director }] }, single.director),
          decano: Object.assign({ lista: [{ facultad: single.facultad, ...single.decano }] }, single.decano)
        };
      }

      const directoresLista = [];
      const dirSeen = new Set();
      const decanosLista = [];
      const decSeen = new Set();

      targetProgs.forEach(p => {
        const f = this.getFirmantesPorPrograma(p.id);
        if (!dirSeen.has(f.director.firmaId + p.id)) {
          dirSeen.add(f.director.firmaId + p.id);
          directoresLista.push({ programaId: p.id, programa: p.nombre, ...f.director });
        }
        if (!decSeen.has(f.decano.firmaId)) {
          decSeen.add(f.decano.firmaId);
          decanosLista.push({ facultad: p.facultad, ...f.decano });
        }
      });

      const directorObj = directoresLista.length === 1
        ? Object.assign({ lista: directoresLista }, directoresLista[0])
        : {
            usuario: `Directores de Carrera (${directoresLista.length} programas)`,
            cargo: directoresLista.map(d => d.programa).slice(0, 3).join(' · ') + (directoresLista.length > 3 ? ` +${directoresLista.length - 3} más` : ''),
            firmaId: `FDM-DIR-MULTI-${directoresLista.length}`,
            lista: directoresLista
          };

      const decanoObj = decanosLista.length === 1
        ? Object.assign({ lista: decanosLista }, decanosLista[0])
        : {
            usuario: `Decanos de Facultad (${decanosLista.length} facultades)`,
            cargo: decanosLista.map(d => d.facultad).join(' · '),
            firmaId: `FDM-DEC-MULTI-${decanosLista.length}`,
            lista: decanosLista
          };

      return {
        esMultiple: true,
        administrativo,
        director: directorObj,
        decano: decanoObj
      };
    },
    loteActivoCertificaciones() {
      const db = load();
      if (!db.loteActivoCertificaciones) {
        db.loteActivoCertificaciones = seed().loteActivoCertificaciones;
        save(db);
      }
      return db.loteActivoCertificaciones;
    },
    cancelarLoteActivo() {
      const db = load();
      const base = seed();
      db.loteActivoCertificaciones = base.loteActivoCertificaciones;
      db.workflowFirmas = base.workflowFirmas;
      save(db);
      return { ok: true };
    },
    generarLoteParaFirmas(config = {}) {
      const db = load();
      const programaId = config.programaId || 'TODOS';
      const certificacionId = config.certificacionId || 'TODOS';
      const periodo = config.periodo || '2026-II';
      const evalRes = this.evaluarLoteCertificaciones({
        programaId,
        certificacionId,
        periodo,
        modalidad: config.modalidad || 'todas',
        ciclo: config.ciclo || 'todos',
        notaMinima: config.notaMinima != null ? Number(config.notaMinima) : 14.0,
        exigirSinDeuda: config.exigirSinDeuda !== false,
        omitirYaEmitidos: config.omitirYaEmitidos !== false
      });

      if (evalRes.totalDocumentos === 0) {
        return {
          ok: false,
          error: 'No se encontraron estudiantes aptos con los criterios seleccionados para generar documentos.'
        };
      }

      const progObj = (db.programasCertificaciones || []).find(p => p.id === programaId);
      const certObj = (certificacionId !== 'TODOS' && certificacionId !== 'TODAS')
        ? (db.certificacionesProgresivas || []).find(c => c.id === certificacionId)
        : null;

      const programasInvolucrados = Array.from(new Set(evalRes.documentos.map(d => d.programaId).filter(Boolean)));
      const firmantesResumen = this.getFirmantesResumen(programasInvolucrados);

      // Crear subLotes independientes por cada Programa Académico (cada Director de Carrera y Decano firma solo su programa)
      const subLotes = programasInvolucrados.map(pId => {
        const docsProg = evalRes.documentos.filter(d => d.programaId === pId);
        const estUnicos = new Set(docsProg.map(d => d.alumnoId)).size;
        const mencProg = (evalRes.menciones || []).filter(m => m.programaId === pId);
        const fProg = this.getFirmantesPorPrograma(pId);
        return {
          programaId: pId,
          programaNombre: fProg.programaNombre,
          facultad: fProg.facultad,
          estado: 'en_firmas', // 'en_firmas' | 'listo_envio' | 'enviado'
          totalDocumentos: docsProg.length,
          totalEstudiantes: estUnicos,
          menciones: mencProg,
          fechaEnvio: null,
          firmas: {
            administrativo: {
              aprobado: false,
              fecha: null,
              hora: null,
              usuario: fProg.administrativo.usuario,
              cargo: fProg.administrativo.cargo,
              firmaId: fProg.administrativo.firmaId
            },
            director: {
              aprobado: false,
              fecha: null,
              hora: null,
              usuario: fProg.director.usuario,
              cargo: fProg.director.cargo,
              firmaId: fProg.director.firmaId
            },
            decano: {
              aprobado: false,
              fecha: null,
              hora: null,
              usuario: fProg.decano.usuario,
              cargo: fProg.decano.cargo,
              firmaId: fProg.decano.firmaId
            }
          }
        };
      });

      const loteNum = (db.lotesEmision || []).length + 1;
      const sufijo = programaId === 'TODOS' ? 'ALL' : programaId.replace('PROG-', '');
      const loteId = `LOTE-${periodo}-${sufijo}-${String(loteNum).padStart(2, '0')}`;
      const now = new Date();
      const fechaGeneracion = now.toLocaleDateString('es-PE', { day: '2-digit', month: '2-digit', year: 'numeric' })
        + ' ' + now.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' }) + ' hrs';

      const nuevoLoteActivo = {
        estado: 'en_firmas',
        id: loteId,
        origen: config.origen || 'manual',
        programacionId: config.programacionId || null,
        programacionNombre: config.programacionNombre || null,
        programaId,
        programaNombre: programaId === 'TODOS'
          ? 'Todos los programas académicos'
          : (progObj ? progObj.nombre : 'Ingeniería de Sistemas e Informática'),
        programasInvolucrados,
        firmantesResumen,
        subLotes,
        certificacionId,
        certificacionTitulo: (certificacionId === 'TODOS' || certificacionId === 'TODAS')
          ? `Todas las certificaciones (${evalRes.menciones.length} menciones)`
          : (certObj ? certObj.titulo : 'Certificación de Conocimiento'),
        periodo,
        modalidad: config.modalidad || 'todas',
        ciclo: config.ciclo || 'todos',
        reglas: {
          notaMinima: config.notaMinima != null ? Number(config.notaMinima) : 14.0,
          exigirSinDeuda: config.exigirSinDeuda !== false,
          omitirYaEmitidos: config.omitirYaEmitidos !== false,
          despachoCorreo: config.despachoCorreo !== false
        },
        fechaGeneracion,
        fechaEnvio: null,
        totalDocumentos: evalRes.totalDocumentos,
        totalEstudiantes: evalRes.totalEstudiantes,
        menciones: evalRes.menciones,
        documentos: evalRes.documentos
      };

      db.loteActivoCertificaciones = nuevoLoteActivo;
      db.workflowFirmas = subLotes[0] ? Object.assign({}, subLotes[0].firmas) : seed().workflowFirmas;

      save(db);
      return { ok: true, lote: nuevoLoteActivo, wf: db.workflowFirmas };
    },
    enviarLoteFirmado(programaIdOpcional = null) {
      const db = load();
      const lote = db.loteActivoCertificaciones;

      if (!lote || !Array.isArray(lote.subLotes) || lote.subLotes.length === 0) {
        return { ok: false, error: 'No existe un lote activo listo para enviar.' };
      }

      const subLotesListos = lote.subLotes.filter(sl =>
        sl.estado === 'listo_envio' && (!programaIdOpcional || sl.programaId === programaIdOpcional)
      );

      if (subLotesListos.length === 0) {
        return { ok: false, error: 'Ningún programa cuenta aún con las 3 firmas completas para ser enviado.' };
      }

      const fechaNow = new Date().toISOString().slice(0, 10);
      const fechaHoraNow = new Date().toLocaleDateString('es-PE', { day: '2-digit', month: '2-digit', year: 'numeric' })
        + ' ' + new Date().toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' }) + ' hrs';

      const readyProgIds = new Set(subLotesListos.map(sl => sl.programaId));
      const docsAEnviar = (lote.documentos || []).filter(d => readyProgIds.has(d.programaId));
      const emitidos = [];

      docsAEnviar.forEach((docItem, idx) => {
        const sl = subLotesListos.find(x => x.programaId === docItem.programaId);
        const fSl = sl.firmas;
        const fechaAdm = fSl.administrativo.fecha + (fSl.administrativo.hora ? ' ' + fSl.administrativo.hora : '');
        const fechaDir = fSl.director.fecha + (fSl.director.hora ? ' ' + fSl.director.hora : '');
        const fechaDec = fSl.decano.fecha + (fSl.decano.hora ? ' ' + fSl.decano.hora : '');

        const alumno = (db.usuarios || []).find(u => u.id === docItem.alumnoId);
        const firmasDoc = [
          { orden: 1, rol: 'Administrativo', nombre: fSl.administrativo.usuario, cargo: fSl.administrativo.cargo, fecha: fechaAdm, firmado: true, firmaId: fSl.administrativo.firmaId },
          { orden: 2, rol: 'Director de Carrera', nombre: fSl.director.usuario, cargo: fSl.director.cargo, fecha: fechaDir, firmado: true, firmaId: fSl.director.firmaId },
          { orden: 3, rol: 'Decano', nombre: fSl.decano.usuario, cargo: fSl.decano.cargo, fecha: fechaDec, firmado: true, firmaId: fSl.decano.firmaId }
        ];
        const solId = '2026.' + String(81000 + Math.floor(Math.random() * 18000) + idx);
        const nuevaSol = {
          id: solId,
          ticket: solId,
          sedeCodigo: '7803-2',
          sede: '7803-2 - Jr. Larrabure y Unanue 110 Santa Beatriz, Lima',
          institucion: 'Universidad Norbert Wiener',
          tramiteId: 'T-010',
          tramiteNombre: 'Certificación de Conocimiento: ' + docItem.certificacionTitulo,
          certificacionId: docItem.certificacionId,
          certificacionTitulo: docItem.certificacionTitulo,
          cicloOtorgamiento: docItem.cicloOtorgamiento || 'Ciclo VI',
          carrera: docItem.programa,
          periodo: lote.periodo,
          seccion: (docItem.ciclo || 8) + 'SI01',
          alumnoId: docItem.alumnoId,
          alumnoCodigo: docItem.codigo,
          alumnoNombre: docItem.nombre,
          alumnoDni: docItem.dni || (alumno && alumno.dni) || '',
          alumnoEmail: docItem.email,
          alumnoTelefono: (alumno && alumno.telefono) || '945112233',
          alumnoCelular: (alumno && alumno.celular) || '51945112233',
          estado: 'Emitido',
          activo: true,
          fecha: fechaNow,
          fechaHora: fechaHoraNow,
          costo: 0.00,
          conceptoCodigo: '01020120',
          origen: lote.origen === 'programada' ? 'Emisión Masiva Programada - Gratuita' : 'Emisión Masiva Admin - Gratuita',
          loteId: lote.id,
          firmas: firmasDoc,
          pago: {
            estado: 'exonerado',
            obligacionGenerada: false,
            monto: 0.00,
            metodo: 'Gratuito - Emisión Institucional Masiva',
            carrera: docItem.programa,
            nroDocumento: 'GRATUITO-MASIVO-' + solId,
            operacion: 'INST-2026-CP-' + solId
          },
          detalle: `Emisión masiva institucional gratuita de Certificación de Conocimiento (${docItem.certificacionTitulo}) por cierre de ciclo ${lote.periodo}.`,
          requisitos: [],
          proceso: [
            { orden: 1, area: 'Registros Académicos', plazoHoras: 0, diasRetraso: 0, observacionInterna: `Emisión masiva refrendada por ${fSl.administrativo.usuario}, ${fSl.director.usuario} y ${fSl.decano.usuario}.`, estado: 'Atendido', fechaAtencion: fechaNow }
          ],
          mensajeSolicitante: `Tu ${docItem.certificacionTitulo} ha sido emitida de forma gratuita institucional por cierre de ciclo con firma digital refrendada por Administrativo, Director de Carrera y Decano de Facultad, y enviada a tu correo institucional ${docItem.email}. Ya puedes visualizarla y descargarla en 'Mis documentos'.`,
          historial: [
            {
              fecha: fechaHoraNow,
              estado: 'Emitido',
              nota: `Emisión masiva institucional gratuita de Certificación de Conocimiento (${docItem.certificacionTitulo}) por cierre de ciclo ${lote.periodo}. Firmas refrendadas: ${fSl.administrativo.usuario}, ${fSl.director.usuario} y ${fSl.decano.usuario}. Notificado a correo institucional ${docItem.email}.`,
              usuario: fSl.administrativo.usuario + ' (Registros Académicos)'
            }
          ]
        };
        db.solicitudes.unshift(nuevaSol);
        emitidos.push(nuevaSol);
      });

      if (!db.lotesEmision) db.lotesEmision = [];
      const uniqueEstEnviados = new Set(docsAEnviar.map(d => d.alumnoId)).size;
      const isSingleProgDispatch = subLotesListos.length === 1;
      const slRef = subLotesListos[0];
      const loteRegistroId = (lote.subLotes.length > 1 && isSingleProgDispatch)
        ? `${lote.id}-${slRef.programaId.replace('PROG-', '')}`
        : (lote.subLotes.length > 1 && subLotesListos.length < lote.subLotes.length ? `${lote.id}-P${subLotesListos.length}` : lote.id);

      const firmasHist = isSingleProgDispatch ? [
        { orden: 1, rol: 'Administrativo', nombre: slRef.firmas.administrativo.usuario, cargo: slRef.firmas.administrativo.cargo, fecha: slRef.firmas.administrativo.fecha, firmado: true, firmaId: slRef.firmas.administrativo.firmaId },
        { orden: 2, rol: 'Director de Carrera', nombre: slRef.firmas.director.usuario, cargo: slRef.firmas.director.cargo, fecha: slRef.firmas.director.fecha, firmado: true, firmaId: slRef.firmas.director.firmaId },
        { orden: 3, rol: 'Decano', nombre: slRef.firmas.decano.usuario, cargo: slRef.firmas.decano.cargo, fecha: slRef.firmas.decano.fecha, firmado: true, firmaId: slRef.firmas.decano.firmaId }
      ] : [
        { orden: 1, rol: 'Administrativo', nombre: slRef.firmas.administrativo.usuario, cargo: slRef.firmas.administrativo.cargo, fecha: slRef.firmas.administrativo.fecha, firmado: true, firmaId: slRef.firmas.administrativo.firmaId },
        { orden: 2, rol: 'Directores de Carrera', nombre: subLotesListos.map(s => s.firmas.director.usuario).join(' / '), cargo: `${subLotesListos.length} Programas Académicos`, fecha: fechaHoraNow, firmado: true, firmaId: `FDM-DIR-MULTI-${subLotesListos.length}` },
        { orden: 3, rol: 'Decanos de Facultad', nombre: Array.from(new Set(subLotesListos.map(s => s.firmas.decano.usuario))).join(' / '), cargo: 'Decanatos de Facultad', fecha: fechaHoraNow, firmado: true, firmaId: `FDM-DEC-MULTI` }
      ];

      const mencionesEnviadas = subLotesListos.reduce((acc, s) => acc.concat(s.menciones || []), []);
      const nuevoLote = {
        id: loteRegistroId,
        fecha: new Date().toISOString().slice(0, 19).replace('T', ' '),
        fechaFormato: fechaHoraNow,
        programa: isSingleProgDispatch ? slRef.programaNombre : subLotesListos.map(s => s.programaNombre).join(', '),
        programaId: isSingleProgDispatch ? slRef.programaId : 'TODOS',
        certificacionId: mencionesEnviadas.length === 1 ? mencionesEnviadas[0].id : 'TODOS',
        certificacionTitulo: mencionesEnviadas.length === 1 ? mencionesEnviadas[0].titulo : `Todas las certificaciones (${mencionesEnviadas.length} menciones)`,
        cicloOtorgamiento: mencionesEnviadas.length === 1 ? mencionesEnviadas[0].cicloOtorgamiento : `${mencionesEnviadas.length} menciones`,
        periodo: lote.periodo,
        totalAlumnos: uniqueEstEnviados,
        totalDocumentos: emitidos.length,
        tasaEntrega: `100% (${emitidos.length}/${emitidos.length})`,
        canalDespacho: 'Correo Institucional (@uwiener.edu.pe)',
        estado: 'Despachado',
        usuario: slRef.firmas.administrativo.usuario + ' (Registros Académicos)',
        tipo: lote.origen === 'programada' ? 'Cierre Programado Masivo Gratuito' : 'Cierre de Ciclo Masivo Gratuito',
        menciones: mencionesEnviadas,
        firmas: firmasHist,
        alumnosEmitidos: emitidos.map(e => ({
          codigo: e.alumnoCodigo,
          nombre: e.alumnoNombre,
          email: e.alumnoEmail,
          programa: e.carrera,
          certificacionTitulo: e.certificacionTitulo,
          folio: e.id,
          fecha: fechaHoraNow
        }))
      };
      db.lotesEmision.unshift(nuevoLote);

      // Marcar solo los subLotes listos como enviados
      subLotesListos.forEach(sl => {
        sl.estado = 'enviado';
        sl.fechaEnvio = fechaHoraNow;
      });

      const pendientes = lote.subLotes.filter(sl => sl.estado !== 'enviado');
      const aunListos = lote.subLotes.filter(sl => sl.estado === 'listo_envio');

      if (pendientes.length === 0) {
        lote.estado = 'enviado';
        lote.fechaEnvio = fechaHoraNow;
        if (lote.programacionId && Array.isArray(db.programacionesEmision)) {
          const prog = db.programacionesEmision.find(p => p.id === lote.programacionId);
          if (prog) {
            prog.estado = 'Completado';
            prog.fechaUltimaEjecucion = fechaHoraNow;
            prog.ultimoLoteId = lote.id;
          }
        }
      } else {
        lote.estado = aunListos.length > 0 ? 'listo_envio' : 'en_firmas';
        db.workflowFirmas = Object.assign({}, pendientes[0].firmas);
      }

      save(db);
      return {
        ok: true,
        loteId: loteRegistroId,
        nuevoLote,
        emitidos,
        totalDocumentos: emitidos.length,
        totalEstudiantes: uniqueEstEnviados,
        programasEnviados: subLotesListos.map(s => s.programaNombre),
        programasRestantes: pendientes.length
      };
    },
    resetCertificaciones() {
      const db = load();
      db.solicitudes = (db.solicitudes || []).filter(s => {
        if (s.id === '2026.11024') return true;
        if ((s.origen === 'Emisión Masiva Admin - Gratuita' || s.origen === 'Emisión Masiva Programada - Gratuita') && !s.loteId?.startsWith('LOTE-2026-I-ISI-')) return false;
        return true;
      });
      const base = seed();
      db.lotesEmision = base.lotesEmision;
      db.programacionesEmision = base.programacionesEmision;
      db.workflowFirmas = base.workflowFirmas;
      db.loteActivoCertificaciones = base.loteActivoCertificaciones;
      save(db);
      return { ok: true, message: 'Data de emisión masiva reiniciada a Fase 1 (valores base)' };
    },
    workflowFirmas() {
      const db = load();
      if (!db.workflowFirmas) {
        db.workflowFirmas = seed().workflowFirmas;
        save(db);
      }
      return db.workflowFirmas;
    },
    aprobarPasoWorkflow(rol, opts = {}) {
      const db = load();
      const lote = db.loteActivoCertificaciones;

      if (!lote || lote.estado === 'sin_ejecutar' || !Array.isArray(lote.subLotes) || lote.subLotes.length === 0) {
        return { ok: false, error: 'Primero debe ejecutar la emisión (manual o programada) para generar los documentos y habilitar las firmas.' };
      }
      if (lote.estado === 'enviado') {
        return { ok: false, error: 'Este lote ya fue firmado y enviado a los estudiantes.' };
      }

      const targetProgId = opts && opts.programaId;
      const subLote = targetProgId
        ? lote.subLotes.find(sl => sl.programaId === targetProgId)
        : (lote.subLotes.find(sl => sl.estado === 'en_firmas') || lote.subLotes[0]);

      if (!subLote) {
        return { ok: false, error: 'Programa académico no encontrado en el lote activo.' };
      }
      if (subLote.estado === 'enviado') {
        return { ok: false, error: `Las certificaciones de ${subLote.programaNombre} ya fueron enviadas.` };
      }

      const wf = subLote.firmas;
      if (rol === 'director' && !wf.administrativo?.aprobado) {
        return { ok: false, error: `El Administrativo debe aprobar y refrendar primero ${subLote.programaNombre} (Paso 1).` };
      }
      if (rol === 'decano' && !wf.director?.aprobado) {
        return { ok: false, error: `El Director de Carrera de ${subLote.programaNombre} debe firmar antes del Decano (Paso 2).` };
      }

      const now = new Date();
      const fechaStr = now.toLocaleDateString('es-PE', { day: '2-digit', month: '2-digit', year: 'numeric' });
      const horaStr = now.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });

      if (wf[rol]) {
        wf[rol].aprobado = true;
        wf[rol].fecha = fechaStr;
        wf[rol].hora = horaStr;

        if (wf.administrativo?.aprobado && wf.director?.aprobado && wf.decano?.aprobado) {
          subLote.estado = 'listo_envio';
        }

        // Recalcular estado global del lote (Opción A: listo_envio en cuanto >= 1 programa llega a 3/3)
        const hayListos = lote.subLotes.some(sl => sl.estado === 'listo_envio');
        lote.estado = hayListos ? 'listo_envio' : 'en_firmas';
        db.workflowFirmas = Object.assign({}, subLote.firmas);

        save(db);
        return { ok: true, wf: subLote.firmas, subLote, lote };
      }
      return { ok: false, error: 'Rol no válido en el workflow.' };
    },
    reiniciarWorkflowFirmas(programaIdOpcional = null) {
      const db = load();
      const lote = db.loteActivoCertificaciones;
      if (lote && Array.isArray(lote.subLotes) && lote.subLotes.length > 0) {
        lote.subLotes.forEach(sl => {
          if (sl.estado === 'enviado') return;
          if (programaIdOpcional && sl.programaId !== programaIdOpcional) return;
          sl.estado = 'en_firmas';
          ['administrativo', 'director', 'decano'].forEach(r => {
            if (sl.firmas && sl.firmas[r]) {
              sl.firmas[r].aprobado = false;
              sl.firmas[r].fecha = null;
              sl.firmas[r].hora = null;
            }
          });
        });
        const hayListos = lote.subLotes.some(sl => sl.estado === 'listo_envio');
        const todosEnviados = lote.subLotes.every(sl => sl.estado === 'enviado');
        lote.estado = todosEnviados ? 'enviado' : (hayListos ? 'listo_envio' : 'en_firmas');
        const firstActive = lote.subLotes.find(sl => sl.estado !== 'enviado') || lote.subLotes[0];
        db.workflowFirmas = Object.assign({}, firstActive.firmas);
      } else {
        db.workflowFirmas = seed().workflowFirmas;
      }
      save(db);
      return db.workflowFirmas;
    }
  };

  window.resetCertificaciones = () => DB.resetCertificaciones();
})();
