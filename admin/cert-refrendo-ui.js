/* admin/cert-refrendo-ui.js
   Componente compartido para:
   - Cintillo sincronizado por Programa Académico y Rol (oculto cuando no hay lote activo)
   - Tablita desplegable de estudiantes con búsqueda rápida y filtro por mención
   - Modal Wide de Refrendo con circuitos independientes por Programa y cambio de roles en vivo
   - Vista previa DEDICADA de Certificaciones de Conocimiento (independiente de js/doc.js)
*/
(function () {
  const STATE = {
    cintilloTableExpanded: false,
    cintilloMencionFilter: 'TODAS',
    cintilloSearchQuery: '',
    modalTableExpanded: false,
    lastSlotId: null,
    lastOptions: {},
    selectedProgId: null,
    previewMencionId: null,
    previewDocTempId: null,
    previewProgId: null
  };

  const ROL_LABEL = {
    administrativo: 'Administrativo',
    director: 'Director de Carrera',
    decano: 'Decano de Facultad'
  };

  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

  function fechaLargaHoy() {
    const d = new Date();
    return `Lima, ${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shortProgName(name) {
    return String(name || '')
      .replace('Ingeniería de Sistemas e Informática', 'Ing. Sistemas')
      .replace('Ingeniería Industrial y de Gestión Empresarial', 'Ing. Industrial')
      .replace('Administración y Negocios Internacionales', 'Adm. y Neg. Int.')
      .replace('Contabilidad y Auditoría', 'Contabilidad')
      .replace('Derecho y Ciencia Política', 'Derecho');
  }

  function getCurrentUser() {
    const session = (window.APP && APP.getSession && APP.getSession()) || {};
    const allUsers = (window.DB && DB.usuarios && DB.usuarios()) || [];
    return allUsers.find(u => u.id === session.id || u.codigo === session.codigo) || session;
  }

  function getActor(user) {
    const u = user || getCurrentUser();
    if (!u) return 'administrativo';
    const subrol = (u.subrol || '').toLowerCase();
    const rol = (u.rol || '').toLowerCase();
    const cargo = (u.cargo || '').toLowerCase();
    if (subrol === 'decano' || cargo.includes('decano')) return 'decano';
    if (rol === 'director' || subrol === 'director' || cargo.includes('director')) return 'director';
    if (rol === 'administrativo') return 'administrativo';
    return null;
  }

  function resolveSubLote(lote, preferredProgId) {
    const subLotes = (lote && Array.isArray(lote.subLotes)) ? lote.subLotes : [];
    if (subLotes.length === 0) return null;
    if (preferredProgId) {
      const found = subLotes.find(s => s.programaId === preferredProgId);
      if (found) return found;
    }
    return subLotes.find(s => s.estado !== 'enviado') || subLotes[0];
  }

  function getSubLoteStatusBadge(sl) {
    if (sl.estado === 'enviado') return 'Enviado';
    const f = sl.firmas || {};
    const c = (f.administrativo?.aprobado ? 1 : 0) + (f.director?.aprobado ? 1 : 0) + (f.decano?.aprobado ? 1 : 0);
    return c === 3 ? '3/3 Listo' : `${c}/3`;
  }

  function getConteoCertsPorAlumno(documentos) {
    const counts = {};
    (documentos || []).forEach(d => {
      counts[d.alumnoId] = (counts[d.alumnoId] || 0) + 1;
    });
    return counts;
  }

  function buildUXSubtext(lote, sl, actor) {
    const f = sl.firmas || {};
    const signerInfo = f[actor] || {};
    const nombre = escapeHtml(signerInfo.usuario || 'Autoridad Institucional');
    const rolCorto = ROL_LABEL[actor] || 'Autoridad';
    const totalDocs = sl.totalDocumentos || 0;
    const totalEst = sl.totalEstudiantes || 0;
    const docWord = totalDocs === 1 ? 'documento' : 'documentos';
    const estWord = totalEst === 1 ? 'estudiante apto' : 'estudiantes aptos';
    const multiNote = totalDocs > totalEst ? ' (incluye estudiantes con más de una mención)' : '';
    const progTxt = escapeHtml(sl.programaNombre);

    const admOk = !!f.administrativo?.aprobado;
    const dirOk = !!f.director?.aprobado;
    const decOk = !!f.decano?.aprobado;
    const currentTurno = !admOk ? 'administrativo' : (!dirOk ? 'director' : (!decOk ? 'decano' : 'completado'));
    const esMiTurno = sl.estado === 'en_firmas' && (actor === currentTurno);
    const yaFirme = (actor === 'administrativo' && admOk) || (actor === 'director' && dirOk) || (actor === 'decano' && decOk);

    if (sl.estado === 'enviado') {
      return `<b>${nombre} (${rolCorto})</b>, los <b>${totalDocs} ${docWord} de certificación de conocimiento</b> de <b>${progTxt}</b> (${totalEst} ${estWord}) ya fueron firmados (3/3) y enviados el ${escapeHtml(sl.fechaEnvio || '')}.`;
    }

    if (sl.estado === 'listo_envio' || currentTurno === 'completado') {
      if (actor === 'administrativo') {
        return `<b>${nombre} (${rolCorto})</b>, las 3 firmas de <b>${progTxt}</b> están completas para los <b>${totalDocs} ${docWord} de certificación de conocimiento</b> correspondientes a <b>${totalEst} ${estWord}</b>${multiNote}. Ya puede despachar con el botón <b>Enviar Certificaciones</b>.`;
      }
      return `<b>${nombre} (${rolCorto})</b>, las 3 firmas de <b>${progTxt}</b> están completas para los <b>${totalDocs} ${docWord} de certificación de conocimiento</b> correspondientes a <b>${totalEst} ${estWord}</b>${multiNote}. Pendiente de envío oficial por el perfil Administrativo.`;
    }

    if (esMiTurno) {
      return `<b>${nombre} (${rolCorto})</b>, le corresponde firmar <b>${totalDocs} ${docWord} de certificación de conocimiento</b> de <b>${progTxt}</b> que corresponden a <b>${totalEst} ${estWord}</b>${multiNote}. Revise la vista previa y el listado antes de refrendar.`;
    }

    if (yaFirme) {
      return `<b>${nombre} (${rolCorto})</b>, su firma para <b>${progTxt}</b> ya quedó registrada en los <b>${totalDocs} ${docWord} de certificación de conocimiento</b> (${totalEst} ${estWord})${multiNote}. Pendiente la firma de <b>${ROL_LABEL[currentTurno]}</b>.`;
    }

    return `<b>${nombre} (${rolCorto})</b>, el programa <b>${progTxt}</b> incluye <b>${totalDocs} ${docWord} de certificación de conocimiento</b> correspondientes a <b>${totalEst} ${estWord}</b>${multiNote}. Su firma se habilitará al completarse el refrendo de <b>${ROL_LABEL[currentTurno]}</b>.`;
  }

  function renderStudentsTableHTML(docsScope, mencionesScope, totalEstScope, filterMencionId, showControls, searchQuery, progIdScope) {
    const docs = docsScope || [];
    const menciones = mencionesScope || [];
    const countsByAlu = getConteoCertsPorAlumno(docs);
    const activeFilter = (filterMencionId && menciones.some(m => m.id === filterMencionId)) ? filterMencionId : 'TODAS';
    const q = (searchQuery || '').trim().toLowerCase();

    const filteredDocs = docs.filter(d => {
      if (activeFilter !== 'TODAS' && d.certificacionId !== activeFilter) return false;
      if (q) {
        const matchCode = (d.codigo || '').toLowerCase().includes(q);
        const matchName = (d.nombre || '').toLowerCase().includes(q);
        const matchProg = (d.programa || '').toLowerCase().includes(q);
        const matchCert = (d.certificacionTitulo || '').toLowerCase().includes(q);
        if (!matchCode && !matchName && !matchProg && !matchCert) return false;
      }
      return true;
    });

    return `
      ${showControls ? `
        <div class="cintillo-search-row">
          <div class="cintillo-students-title">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0F848F" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
            <span>Listado de estudiantes y certificaciones por emitir (${filteredDocs.length} de ${docs.length} docs · ${totalEstScope} alumnos)</span>
          </div>
          <div class="cintillo-search-input-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <input type="text" id="cintillo-student-search" class="cintillo-search-input" placeholder="Buscar por código o nombre..." value="${escapeHtml(searchQuery || '')}" oninput="CERT_UI.setCintilloSearch(this.value)">
          </div>
        </div>
        ${menciones.length > 1 ? `
          <div class="cintillo-students-head">
            <div class="cintillo-filter-pills">
              <button type="button" class="cintillo-filter-pill ${activeFilter === 'TODAS' ? 'active' : ''}" onclick="CERT_UI.setCintilloMencionFilter('TODAS')">
                Todas (${docs.length})
              </button>
              ${menciones.map(m => `
                <button type="button" class="cintillo-filter-pill ${activeFilter === m.id ? 'active' : ''}" onclick="CERT_UI.setCintilloMencionFilter('${escapeHtml(m.id)}')">
                  ${escapeHtml(m.cicloOtorgamiento)} - ${escapeHtml(m.titulo.replace(/^Certificación en\s*/i, ''))} (${m.cantidadDocumentos})
                </button>
              `).join('')}
            </div>
          </div>
        ` : ''}
      ` : ''}

      <div class="cintillo-students-scroll">
        <table class="cintillo-students-table">
          <thead>
            <tr>
              <th style="width:110px;">Código</th>
              <th>Estudiante</th>
              <th>Programa Académico</th>
              <th>Certificación a Emitir</th>
              <th style="width:90px;text-align:center;">Ciclo</th>
              <th style="width:120px;text-align:center;">Vista Previa</th>
            </tr>
          </thead>
          <tbody>
            ${filteredDocs.length === 0 ? `
              <tr>
                <td colspan="6" style="text-align:center;padding:20px;color:#64748B;">No se encontraron estudiantes para el filtro ingresado.</td>
              </tr>
            ` : filteredDocs.map(d => {
              const cantAlu = countsByAlu[d.alumnoId] || 1;
              return `
                <tr>
                  <td><span class="cintillo-code-mono">${escapeHtml(d.codigo)}</span></td>
                  <td>
                    <b>${escapeHtml(d.nombre)}</b>
                    ${cantAlu > 1 ? `<span class="cintillo-multi-badge" title="Este estudiante recibirá ${cantAlu} certificaciones en este lote">${cantAlu} menciones</span>` : ''}
                  </td>
                  <td style="color:#475569;font-size:12px;">${escapeHtml(d.programa)}</td>
                  <td>
                    <span class="cintillo-cert-badge">${escapeHtml(d.certificacionTitulo)}</span>
                  </td>
                  <td style="text-align:center;white-space:nowrap;color:#475569;">${escapeHtml(d.cicloOtorgamiento || ('Ciclo ' + d.ciclo))}</td>
                  <td style="text-align:center;white-space:nowrap;">
                    <button type="button" class="btn-cintillo-tool" style="padding:4px 9px;font-size:11.5px;" onclick="CERT_UI.abrirVistaPrevia('${escapeHtml(d.certificacionId)}','${escapeHtml(d.docTempId)}','${escapeHtml(progIdScope || d.programaId)}')">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                      <span>Ver doc</span>
                    </button>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderCintillo(slotId, opts = {}) {
    const container = document.getElementById(slotId);
    if (!container) return;

    STATE.lastSlotId = slotId;
    STATE.lastOptions = opts;

    const user = getCurrentUser();
    const sessionActor = getActor(user);
    const actor = opts.simulatedRole || sessionActor;
    if (!actor) {
      container.innerHTML = '';
      container.style.display = 'none';
      return;
    }

    const lote = DB.loteActivoCertificaciones();
    if (!lote || lote.estado === 'sin_ejecutar' || lote.estado === 'enviado' || !Array.isArray(lote.subLotes) || lote.subLotes.length === 0) {
      container.innerHTML = '';
      container.style.display = 'none';
      return;
    }

    const subLotes = lote.subLotes;
    const sl = resolveSubLote(lote, opts.selectedProgId || STATE.selectedProgId);
    if (!sl) {
      container.innerHTML = '';
      container.style.display = 'none';
      return;
    }
    STATE.selectedProgId = sl.programaId;

    container.style.display = '';
    const f = sl.firmas || {};
    const context = opts.context || 'certificaciones';
    const isSlEnFirmas = sl.estado === 'en_firmas';
    const isSlListo = sl.estado === 'listo_envio';
    const isSlEnviado = sl.estado === 'enviado';

    const admOk = !!f.administrativo?.aprobado;
    const dirOk = !!f.director?.aprobado;
    const decOk = !!f.decano?.aprobado;
    const firmasCount = (admOk ? 1 : 0) + (dirOk ? 1 : 0) + (decOk ? 1 : 0);

    const currentTurno = !admOk ? 'administrativo' : (!dirOk ? 'director' : (!decOk ? 'decano' : 'completado'));
    const esMiTurno = isSlEnFirmas && (actor === currentTurno);

    const hayListosGlobal = subLotes.some(s => s.estado === 'listo_envio');
    const docsProg = (lote.documentos || []).filter(d => d.programaId === sl.programaId);
    const mencionesProg = sl.menciones || [];

    const svgCheck = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
    const svgActive = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`;
    const svgWait = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="2"></circle></svg>`;
    const svgArrow = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>`;

    let cardClass = 'home-cintillo-card is-stack';
    if (esMiTurno) cardClass += ' is-urgent';
    else if (isSlListo || isSlEnviado) cardClass += ' is-complete';

    let statusPill = '';
    if (isSlEnviado) {
      statusPill = `<span class="cintillo-ok-pill">Programa Enviado</span>`;
    } else if (esMiTurno) {
      statusPill = `<span class="cintillo-urgent-pill">Firma Requerida (${firmasCount}/3)</span>`;
    } else if (isSlEnFirmas) {
      statusPill = `<span class="cintillo-progress-pill">En firmas (${firmasCount}/3)</span>`;
    } else if (isSlListo) {
      statusPill = `<span class="cintillo-ok-pill">3/3 Firmas - Listo para envío</span>`;
    }

    let actionHTML = '';
    if (esMiTurno) {
      actionHTML = `
        <button type="button" class="btn btn-primary btn-cintillo-cta" onclick="CERT_UI.abrirModalRefrendo('${actor}','${escapeHtml(sl.programaId)}')">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
          <span>Aprobar y Firmar</span>
        </button>
      `;
    } else if (hayListosGlobal && actor === 'administrativo' && (isSlListo || context === 'inicio')) {
      if (context === 'inicio') {
        actionHTML = `
          <a href="certificaciones.html#config-action-banner" class="btn btn-primary btn-cintillo-cta btn-cintillo-send" style="text-decoration:none;">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
            <span>Ir a Enviar Certificaciones</span>
          </a>
        `;
      } else {
        actionHTML = `
          <button type="button" class="btn btn-primary btn-cintillo-cta btn-cintillo-send" onclick="CERT_UI.scrollToSendBanner()">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
            <span>Ir a Enviar</span>
          </button>
        `;
      }
    } else {
      actionHTML = `
        <button type="button" class="btn btn-outline btn-cintillo-cta" onclick="CERT_UI.abrirModalRefrendo('${actor}','${escapeHtml(sl.programaId)}')">
          <span>${isSlListo || isSlEnviado ? 'Ver Firmas (3/3)' : 'Ver Estado'}</span>
        </button>
      `;
    }

    container.innerHTML = `
      <div class="${cardClass}">
        <div class="cintillo-top-row">
          <div class="home-cintillo-left">
            <div class="cintillo-radar-pulse" title="Flujo de Refrendo Activo">
              <span class="crp-ring"></span>
              <span class="crp-dot"></span>
            </div>
            <div class="home-cintillo-icon" title="Circuito Oficial de Refrendos">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
                <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
                <path d="m9 14 2 2 4-4"></path>
              </svg>
            </div>
            <div class="home-cintillo-info">
              <div class="home-cintillo-title">
                <span class="cintillo-title-main">Refrendo Oficial: ${escapeHtml(sl.programaNombre)}</span>
                <span class="cintillo-title-lot-wrap">
                  <span class="cintillo-title-lot">(${escapeHtml(lote.id)} · ${escapeHtml(lote.periodo)})</span>
                  ${statusPill}
                </span>
              </div>
              <div class="home-cintillo-sub">
                ${buildUXSubtext(lote, sl, actor)}
              </div>
            </div>
          </div>

          <div class="home-cintillo-right">
            <div class="home-cintillo-stepper">
              <div class="hc-step ${admOk ? 'done' : (currentTurno === 'administrativo' ? 'active' : '')}">
                <span class="hc-step-icon">${admOk ? svgCheck : (currentTurno === 'administrativo' ? svgActive : svgWait)}</span>
                <span>1. Administrativo</span>
              </div>
              <span class="hc-step-sep">${svgArrow}</span>
              <div class="hc-step ${dirOk ? 'done' : (currentTurno === 'director' ? 'active' : '')}">
                <span class="hc-step-icon">${dirOk ? svgCheck : (currentTurno === 'director' ? svgActive : svgWait)}</span>
                <span>2. Director de Carrera</span>
              </div>
              <span class="hc-step-sep">${svgArrow}</span>
              <div class="hc-step ${decOk ? 'done' : (currentTurno === 'decano' ? 'active' : '')}">
                <span class="hc-step-icon">${decOk ? svgCheck : (currentTurno === 'decano' ? svgActive : svgWait)}</span>
                <span>3. Decano</span>
              </div>
            </div>

            <div class="home-cintillo-actions">
              ${actionHTML}
            </div>
          </div>
        </div>

        <div class="cintillo-meta-bar">
          <div class="cintillo-meta-chips">
            <span class="cintillo-metric-chip primary">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
              ${sl.totalDocumentos} ${sl.totalDocumentos === 1 ? 'certificación' : 'certificaciones'}
            </span>
            <span class="cintillo-metric-chip">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle></svg>
              ${sl.totalEstudiantes} ${sl.totalEstudiantes === 1 ? 'estudiante apto' : 'estudiantes aptos'}
            </span>
            <span class="cintillo-metric-chip">
              ${mencionesProg.length} ${mencionesProg.length === 1 ? 'mención' : 'menciones'} · ${escapeHtml(sl.facultad)}
            </span>
            ${subLotes.length > 1 ? `
              <span class="cintillo-metric-chip">
                Lote multi-programa (${subLotes.filter(s => s.estado === 'listo_envio' || s.estado === 'enviado').length}/${subLotes.length} con 3/3)
              </span>
            ` : ''}
          </div>

          <div class="cintillo-meta-tools">
            <button type="button" class="btn-cintillo-tool ${STATE.cintilloTableExpanded ? 'active' : ''}" onclick="CERT_UI.toggleCintilloTable()">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
              <span>${STATE.cintilloTableExpanded ? 'Ocultar listado de alumnos' : `Ver listado de alumnos (${sl.totalEstudiantes})`}</span>
              <svg class="tool-chevron" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </button>

            <button type="button" class="btn-cintillo-tool" onclick="CERT_UI.abrirVistaPrevia(null, null, '${escapeHtml(sl.programaId)}')">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              <span>Vista previa de documentos (${mencionesProg.length})</span>
            </button>
          </div>
        </div>

        ${STATE.cintilloTableExpanded ? `
          <div class="cintillo-students-panel">
            ${renderStudentsTableHTML(docsProg, mencionesProg, sl.totalEstudiantes, STATE.cintilloMencionFilter, true, STATE.cintilloSearchQuery, sl.programaId)}
          </div>
        ` : ''}
      </div>
    `;
  }

  function rerenderCurrentCintillo(focusSearchId) {
    const pos = focusSearchId && document.activeElement && document.activeElement.id === focusSearchId
      ? document.activeElement.selectionStart
      : null;
    if (STATE.lastSlotId) {
      renderCintillo(STATE.lastSlotId, STATE.lastOptions);
    }
    if (focusSearchId) {
      const inp = document.getElementById(focusSearchId);
      if (inp) {
        inp.focus();
        if (pos !== null && typeof inp.setSelectionRange === 'function') {
          inp.setSelectionRange(pos, pos);
        }
      }
    }
  }

  function toggleCintilloTable() {
    STATE.cintilloTableExpanded = !STATE.cintilloTableExpanded;
    rerenderCurrentCintillo();
  }

  function setCintilloMencionFilter(mencionId) {
    STATE.cintilloMencionFilter = mencionId || 'TODAS';
    rerenderCurrentCintillo();
  }

  function setCintilloSearch(val) {
    STATE.cintilloSearchQuery = val || '';
    rerenderCurrentCintillo('cintillo-student-search');
  }

  function scrollToConfig() {
    const el = document.getElementById('config-card-anchor');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function scrollToSendBanner() {
    const el = document.getElementById('config-action-banner');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('banner-highlight-pulse');
      setTimeout(() => el.classList.remove('banner-highlight-pulse'), 1800);
    }
  }

  // =========================================================================
  // VISTA PREVIA DEDICADA (EXCLUSIVA PARA CERTIFICACIONES DE CONOCIMIENTO)
  // Refleja las firmas independientes del Programa Académico del estudiante
  // =========================================================================
  function buildPreviewSheetHTML(lote, mencion, docItem, slFirmas) {
    const progId = (docItem && docItem.programaId) || (mencion && mencion.programaId) || 'PROG-ISI';
    const fProg = DB.getFirmantesPorPrograma ? DB.getFirmantesPorPrograma(progId) : null;
    const wf = slFirmas || {};

    const renderSlot = (stateInfo, signerMeta, rolLabel) => {
      const st = stateInfo || {};
      const signed = !!st.aprobado;
      const nombre = (signerMeta && signerMeta.usuario) || st.usuario || '';
      const cargo = (signerMeta && signerMeta.cargo) || st.cargo || '';
      const firmaId = (signerMeta && signerMeta.firmaId) || st.firmaId || '';
      return `
        <div class="cdoc-sign-slot ${signed ? 'signed' : 'pending'}">
          <span class="cdoc-sign-status">
            ${signed
              ? `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"></polyline></svg> Firma Digital`
              : `Pendiente de firma`
            }
          </span>
          ${signed ? `
            <div class="cdoc-sign-stamp">
              Refrendado: ${escapeHtml(st.fecha || '')} ${escapeHtml(st.hora || '')}<br>
              ID: ${escapeHtml(firmaId)}
            </div>
          ` : `
            <div class="cdoc-sign-placeholder">Espacio reservado (${rolLabel})</div>
          `}
          <div>
            <div class="cdoc-sign-line"></div>
            <div class="cdoc-sign-name">${escapeHtml(nombre)}</div>
            <div class="cdoc-sign-cargo">${escapeHtml(cargo)}</div>
          </div>
        </div>
      `;
    };

    const cursos = (docItem && docItem.cursosDetalle && docItem.cursosDetalle.length)
      ? docItem.cursosDetalle
      : (mencion.cursos || []);

    const folioPreview = docItem ? `${lote.id}-${docItem.docTempId.replace('DOC-PREV-', 'F')}` : `${lote.id}-PREV`;

    return `
      <div class="cdoc-sheet">
        <div class="cdoc-sheet-inner">
          <div class="cdoc-watermark">WIENER</div>

          <header class="cdoc-sheet-head">
            <div class="cdoc-brand">
              <div class="cdoc-crest">W</div>
              <div>
                <div class="cdoc-org-name">UNIVERSIDAD PRIVADA NORBERT WIENER</div>
                <div class="cdoc-org-sub">${escapeHtml((fProg && fProg.facultad) || 'Facultad Académica')} - Certificación de Conocimiento</div>
              </div>
            </div>
            <div class="cdoc-folio-box">
              <span>Referencia de Lote</span>
              <b>${escapeHtml(folioPreview)}</b>
              <span>Periodo ${escapeHtml(lote.periodo || '2026-II')}</span>
            </div>
          </header>

          <div class="cdoc-title-block">
            <span class="cdoc-ribbon">Certificación de Conocimiento - ${escapeHtml(mencion.cicloOtorgamiento || 'Módulo Formativo')}</span>
            <h2 class="cdoc-main-title">${escapeHtml(mencion.titulo)}</h2>
            ${mencion.competencia ? `<div class="cdoc-sub-competencia">Competencia acreditada: ${escapeHtml(mencion.competencia)}</div>` : ''}
          </div>

          <div class="cdoc-student-banner">
            <div class="cdoc-granted-lbl">Se otorga la presente certificación a:</div>
            <div class="cdoc-student-name">${escapeHtml((docItem && docItem.nombre) || 'Estudiante Apto')}</div>
            <div class="cdoc-student-meta">
              Código de matrícula: <b>${escapeHtml((docItem && docItem.codigo) || '')}</b>
              &nbsp;·&nbsp; Programa: <b>${escapeHtml((docItem && docItem.programa) || mencion.programa || '')}</b>
              &nbsp;·&nbsp; Modalidad: <b>${escapeHtml((docItem && docItem.modalidad) || 'Presencial')}</b>
            </div>
          </div>

          <p class="cdoc-body-text">
            Por haber culminado y aprobado satisfactoriamente el 100% de las asignaturas correspondientes a la mención
            <b>${escapeHtml(mencion.titulo)}</b> del plan de estudios vigente en la carrera de
            <b>${escapeHtml((docItem && docItem.programa) || mencion.programa || '')}</b>, cumpliendo con el rendimiento académico
            exigido por el Reglamento General de Certificaciones de Conocimiento (promedio obtenido: <b>${escapeHtml((docItem && docItem.promedio) || '16.5')}</b>)
            y encontrándose al día en sus obligaciones institucionales al cierre del periodo lectivo <b>${escapeHtml(lote.periodo || '2026-II')}</b>.
          </p>

          ${cursos.length > 0 ? `
            <div class="cdoc-courses-box">
              <div class="cdoc-courses-title">Asignaturas acreditadas en esta mención (${cursos.length})</div>
              <div class="cdoc-courses-grid">
                ${cursos.map(c => `
                  <span class="cdoc-course-chip">
                    <b>${escapeHtml(c.codigo || '')}</b> ${escapeHtml(c.nombre || '')}${c.nota != null ? ` (Nota: ${c.nota})` : ''}
                  </span>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <div class="cdoc-date-line">${fechaLargaHoy()}</div>

          <div class="cdoc-signs-grid">
            ${renderSlot(wf.administrativo, fProg ? fProg.administrativo : null, 'Paso 1 - Administrativo')}
            ${renderSlot(wf.director, fProg ? fProg.director : null, 'Paso 2 - Director de Carrera')}
            ${renderSlot(wf.decano, fProg ? fProg.decano : null, 'Paso 3 - Decano de Facultad')}
          </div>

          <footer class="cdoc-sheet-foot">
            Documento digital institucional de emisión gratuita (S/ 0.00) - Universidad Privada Norbert Wiener S.A. - Lote ${escapeHtml(lote.id)}
          </footer>
        </div>
      </div>
    `;
  }

  function closeVistaPrevia() {
    if (window.APP && APP.closeAllDropdowns) APP.closeAllDropdowns();
    const existing = document.getElementById('cert-preview-overlay');
    if (existing) existing.remove();
    document.removeEventListener('keydown', onPreviewEsc);
  }

  function onPreviewEsc(e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeVistaPrevia();
    }
  }

  function abrirVistaPrevia(mencionId, docTempId, progIdScope) {
    const lote = DB.loteActivoCertificaciones();
    if (!lote || lote.estado === 'sin_ejecutar' || !(lote.documentos && lote.documentos.length)) {
      if (window.APP && APP.toast) {
        APP.toast({ icon: 'warn', title: 'Sin documentos generados', body: 'Primero ejecute una emisión masiva para previsualizar los documentos.' });
      }
      return;
    }

    const activeProgId = progIdScope || STATE.selectedProgId;
    const subLote = resolveSubLote(lote, activeProgId);
    const mencionesScope = subLote ? (subLote.menciones || []) : (lote.menciones || []);
    const docsScope = subLote
      ? (lote.documentos || []).filter(d => d.programaId === subLote.programaId)
      : (lote.documentos || []);

    const selectedMencion = mencionesScope.find(m => m.id === mencionId) || mencionesScope[0];
    if (!selectedMencion) return;

    const docsDeMencion = docsScope.filter(d => d.certificacionId === selectedMencion.id);
    const selectedDoc = docsDeMencion.find(d => d.docTempId === docTempId) || docsDeMencion[0];
    const slFirmas = subLote ? subLote.firmas : DB.workflowFirmas();

    STATE.previewMencionId = selectedMencion.id;
    STATE.previewDocTempId = selectedDoc ? selectedDoc.docTempId : null;
    STATE.previewProgId = subLote ? subLote.programaId : null;

    closeVistaPrevia();

    const overlay = document.createElement('div');
    overlay.id = 'cert-preview-overlay';
    overlay.className = 'cdoc-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Vista previa de Certificaciones de Conocimiento');

    const firmasCount = (slFirmas.administrativo?.aprobado ? 1 : 0) + (slFirmas.director?.aprobado ? 1 : 0) + (slFirmas.decano?.aprobado ? 1 : 0);

    overlay.innerHTML = `
      <div class="cdoc-modal">
        <div class="cdoc-modal-head">
          <div class="cdoc-modal-head-left">
            <div class="cdoc-modal-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
              </svg>
            </div>
            <div>
              <span class="cdoc-modal-kicker">Vista Previa Oficial - ${escapeHtml(subLote ? subLote.programaNombre : lote.programaNombre)} (${subLote ? subLote.totalDocumentos : lote.totalDocumentos} docs / ${subLote ? subLote.totalEstudiantes : lote.totalEstudiantes} alumnos)</span>
              <h3 class="cdoc-modal-title">Documento de Certificación de Conocimiento (${firmasCount}/3 firmas)</h3>
            </div>
          </div>
          <button type="button" class="cdoc-close-btn" onclick="CERT_UI.closeVistaPrevia()" aria-label="Cerrar vista previa">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>

        <div class="cdoc-controls-bar">
          ${mencionesScope.length > 1 ? `
            <div class="cdoc-mencion-tabs">
              ${mencionesScope.map(m => `
                <button type="button" class="cdoc-mencion-tab ${m.id === selectedMencion.id ? 'active' : ''}" onclick="CERT_UI.abrirVistaPrevia('${escapeHtml(m.id)}', null, '${escapeHtml(subLote ? subLote.programaId : '')}')">
                  <span>${escapeHtml(m.cicloOtorgamiento)} - ${escapeHtml(m.titulo.replace(/^Certificación en\s*/i, ''))}</span>
                  <span class="cdoc-mencion-count">${m.cantidadDocumentos}</span>
                </button>
              `).join('')}
            </div>
          ` : ''}

          <div class="cdoc-student-picker-row">
            <div class="cdoc-student-picker-wrap">
              <label for="cdoc-student-select">Estudiante en vista previa:</label>
              <div class="custom-select-container cdoc-custom-select-wrap">
                <select id="cdoc-student-select" onchange="CERT_UI.abrirVistaPrevia('${escapeHtml(selectedMencion.id)}', this.value, '${escapeHtml(subLote ? subLote.programaId : '')}')">
                  ${docsDeMencion.map(d => `
                    <option value="${escapeHtml(d.docTempId)}" ${selectedDoc && d.docTempId === selectedDoc.docTempId ? 'selected' : ''}>
                      ${escapeHtml(d.codigo)} - ${escapeHtml(d.nombre)}
                    </option>
                  `).join('')}
                </select>
              </div>
            </div>
            <span class="pill ${firmasCount === 3 ? 'ok' : 'info'}" style="font-size:11px;">
              ${firmasCount === 3 ? '3/3 Firmas digitales estampadas' : `${firmasCount}/3 Firmas registradas`}
            </span>
          </div>
        </div>

        <div class="cdoc-stage">
          ${buildPreviewSheetHTML(lote, selectedMencion, selectedDoc, slFirmas)}
        </div>

        <div class="cdoc-modal-foot">
          <div class="cdoc-foot-note">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0F848F" stroke-width="2.2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
            <span>Cada documento refleja exactamente al Director de Carrera y Decano de Facultad del Programa Académico correspondiente.</span>
          </div>
          <button type="button" class="btn btn-outline" onclick="CERT_UI.closeVistaPrevia()">Cerrar vista previa</button>
        </div>
      </div>
    `;

    overlay.addEventListener('click', e => {
      if (e.target === overlay) closeVistaPrevia();
    });

    document.body.appendChild(overlay);
    document.addEventListener('keydown', onPreviewEsc);

    if (window.APP && APP.initCustomSelects) {
      APP.initCustomSelects(overlay);
    }
  }

  // =========================================================================
  // MODAL WIDE DE REFRENDO (CAMBIO DE ROLES Y PROGRAMAS EN VIVO)
  // =========================================================================
  function toggleModalTable(rol, progId) {
    STATE.modalTableExpanded = !STATE.modalTableExpanded;
    abrirModalRefrendo(rol, progId);
  }

  function abrirModalRefrendo(rolParam, progIdParam) {
    const lote = DB.loteActivoCertificaciones();
    if (!lote || lote.estado === 'sin_ejecutar' || !Array.isArray(lote.subLotes) || lote.subLotes.length === 0) {
      APP.toast({
        icon: 'warn',
        title: 'Lote pendiente de ejecución',
        body: 'Primero debe ejecutar una emisión masiva (manual o programada) para habilitar el proceso de firmas.'
      });
      return;
    }

    const user = getCurrentUser();
    const rol = rolParam || STATE.lastOptions.simulatedRole || getActor(user) || 'administrativo';
    const sl = resolveSubLote(lote, progIdParam || STATE.selectedProgId);
    if (!sl) return;

    STATE.selectedProgId = sl.programaId;
    if (STATE.lastOptions && typeof STATE.lastOptions.onContextChange === 'function') {
      STATE.lastOptions.onContextChange(rol, sl.programaId);
    }

    const f = sl.firmas || {};
    const admOk = !!f.administrativo?.aprobado;
    const dirOk = !!f.director?.aprobado;
    const decOk = !!f.decano?.aprobado;
    const currentTurno = !admOk ? 'administrativo' : (!dirOk ? 'director' : (!decOk ? 'decano' : 'completado'));
    const esMiTurno = (sl.estado === 'en_firmas') && (rol === currentTurno);
    const yaFirme = (rol === 'administrativo' && admOk) || (rol === 'director' && dirOk) || (rol === 'decano' && decOk);

    const docsProg = (lote.documentos || []).filter(d => d.programaId === sl.programaId);
    const mencionesProg = sl.menciones || [];
    const subLotes = lote.subLotes;

    const renderStepCard = (stepRol, stepNumLabel, roleHeading, isDone, prevDone, signerObj) => {
      const isViewed = (rol === stepRol);
      const isTurn = (sl.estado === 'en_firmas') && (currentTurno === stepRol);
      let boxCls = 'modal-refrendo-step-box';
      if (isDone) boxCls += ' done';
      else if (isTurn) boxCls += ' active';
      else boxCls += ' locked';
      if (isViewed) boxCls += ' is-viewed-role';

      let pillCls = 'paused';
      let pillTxt = 'En Espera';
      if (isDone) {
        pillCls = 'ok';
        pillTxt = 'Refrendado';
      } else if (isTurn) {
        pillCls = 'warn';
        pillTxt = isViewed ? 'Tu Turno' : 'En Turno';
      }

      let bodyStatus = '';
      if (isDone) {
        bodyStatus = `
          <div style="font-size:10px;color:#166534;background:#DCFCE7;padding:5px 8px;border-radius:4px;line-height:1.4;">
            <b>Firma Digital Registrada</b><br>Refrendado el ${escapeHtml(signerObj.fecha)} · ID: ${escapeHtml(signerObj.firmaId)}
          </div>
        `;
      } else if (isTurn) {
        bodyStatus = `
          <div style="font-size:10.5px;color:#0F848F;font-weight:600;">
            ${isViewed ? 'Habilitado para firmar ahora' : `En espera de firma de ${ROL_LABEL[stepRol]}`}
          </div>
        `;
      } else {
        bodyStatus = `
          <div style="font-size:10.5px;color:#64748B;">
            ${isViewed ? 'Tu perfil - Requiere paso previo completado' : 'Requiere paso anterior completado'}
          </div>
        `;
      }

      return `
        <div class="${boxCls}">
          ${isViewed ? `<span class="modal-step-viewed-badge">Perfil activo</span>` : ''}
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:11px;font-weight:700;color:#64748B;">${stepNumLabel}</span>
            <span class="pill ${pillCls}" style="font-size:10px;">${pillTxt}</span>
          </div>
          <div>
            <div style="font-size:10.5px;font-weight:700;color:#0F848F;">${roleHeading}</div>
            <div style="font-size:12.5px;font-weight:700;color:#0F172A;">${escapeHtml(signerObj.usuario)}</div>
            <div style="font-size:10.5px;color:#64748B;">${escapeHtml(signerObj.cargo)}</div>
          </div>
          ${bodyStatus}
        </div>
      `;
    };

    APP.openModal(`
      <div class="modal-head">
        <div class="modal-refrendo-header">
          <div class="modal-refrendo-icon" title="Refrendo Oficial de Certificaciones">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
              <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
              <path d="m9 14 2 2 4-4"></path>
            </svg>
          </div>
          <div>
            <span style="font-size:11px;font-weight:700;color:#0F848F;text-transform:uppercase;letter-spacing:0.04em;">Aprobación Oficial y Refrendo Digital</span>
            <h3 style="font-family:'Lato',sans-serif;font-size:16.5px;font-weight:700;color:#0F172A;margin:2px 0 0 0;">
              ${escapeHtml(sl.programaNombre)} · ${escapeHtml(lote.periodo)}
            </h3>
          </div>
        </div>
        <button class="modal-close" onclick="APP.closeModal()">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>

      <div class="modal-body">
        <!-- Simulador interactivo de Rol (actualiza estados, cards y botón de acción en vivo) -->
        <div class="modal-refrendo-sim-bar">
          <span style="font-size:11.5px;color:#475569;font-weight:600;">Simular acceso / rol:</span>
          <div class="modal-refrendo-sim-btns">
            <button type="button" class="btn btn-sm ${rol === 'administrativo' ? 'btn-primary' : 'btn-outline'}" onclick="CERT_UI.abrirModalRefrendo('administrativo','${escapeHtml(sl.programaId)}')" style="padding:3px 10px;font-size:11.5px;">Administrativo</button>
            <button type="button" class="btn btn-sm ${rol === 'director' ? 'btn-primary' : 'btn-outline'}" onclick="CERT_UI.abrirModalRefrendo('director','${escapeHtml(sl.programaId)}')" style="padding:3px 10px;font-size:11.5px;">Director de Carrera</button>
            <button type="button" class="btn btn-sm ${rol === 'decano' ? 'btn-primary' : 'btn-outline'}" onclick="CERT_UI.abrirModalRefrendo('decano','${escapeHtml(sl.programaId)}')" style="padding:3px 10px;font-size:11.5px;">Decano</button>
            ${sl.estado !== 'enviado' ? `
              <button type="button" class="btn btn-sm btn-ghost" onclick="CERT_UI.reiniciarFirmasDesdeModal('${escapeHtml(sl.programaId)}')" title="Reiniciar firmas de este programa" style="padding:3px 8px;font-size:11px;color:#64748B;">Reiniciar firmas</button>
            ` : ''}
          </div>
        </div>

        <!-- Selector independiente por Programa Académico (solo en lotes multi-programa) -->
        ${subLotes.length > 1 ? `
          <div class="prog-sublote-bar">
            <span class="prog-sublote-lbl">Programa Académico:</span>
            ${subLotes.map(item => `
              <button type="button" class="prog-sublote-chip ${item.programaId === sl.programaId ? 'active' : ''} ${item.estado === 'listo_envio' ? 'is-ready' : (item.estado === 'enviado' ? 'is-sent' : '')}" onclick="CERT_UI.abrirModalRefrendo('${rol}','${escapeHtml(item.programaId)}')">
                <span>${escapeHtml(shortProgName(item.programaNombre))}</span>
                <span class="prog-sublote-badge">${getSubLoteStatusBadge(item)}</span>
              </button>
            `).join('')}
          </div>
        ` : ''}

        <div class="modal-refrendo-summary-grid">
          <div class="modal-refrendo-summary-card">
            <div class="modal-refrendo-summary-lbl">Documentos a Firmar</div>
            <div class="modal-refrendo-summary-val" style="color:#0F848F;">${sl.totalDocumentos} certificaciones</div>
          </div>
          <div class="modal-refrendo-summary-card">
            <div class="modal-refrendo-summary-lbl">Estudiantes Aptos</div>
            <div class="modal-refrendo-summary-val">${sl.totalEstudiantes} alumnos</div>
          </div>
          <div class="modal-refrendo-summary-card">
            <div class="modal-refrendo-summary-lbl">Menciones Incluidas</div>
            <div class="modal-refrendo-summary-val">${mencionesProg.length} ${mencionesProg.length === 1 ? 'mención' : 'menciones'}</div>
          </div>
          <div class="modal-refrendo-summary-card">
            <div class="modal-refrendo-summary-lbl">Facultad / Costo</div>
            <div class="modal-refrendo-summary-val" style="font-size:11.5px;">${escapeHtml(sl.facultad)} · S/ 0.00</div>
          </div>
        </div>

        <div class="modal-refrendo-tools-bar">
          <div style="font-size:12.5px;color:#0F172A;font-weight:600;">
            Verificación previa para <b>${escapeHtml(sl.programaNombre)}</b> (${sl.totalDocumentos} docs / ${sl.totalEstudiantes} estudiantes):
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn-cintillo-tool ${STATE.modalTableExpanded ? 'active' : ''}" onclick="CERT_UI.toggleModalTable('${rol}','${escapeHtml(sl.programaId)}')">
              <span>${STATE.modalTableExpanded ? 'Ocultar listado de alumnos' : 'Ver listado de alumnos'}</span>
              <svg class="tool-chevron" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </button>
            <button type="button" class="btn-cintillo-tool" onclick="CERT_UI.abrirVistaPrevia(null, null, '${escapeHtml(sl.programaId)}')">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              <span>Vista previa de documentos (${mencionesProg.length})</span>
            </button>
          </div>
        </div>

        ${STATE.modalTableExpanded ? `
          <div class="modal-refrendo-students-wrap">
            ${renderStudentsTableHTML(docsProg, mencionesProg, sl.totalEstudiantes, 'TODAS', false, '', sl.programaId)}
          </div>
        ` : ''}

        <div style="font-size:12px;font-weight:700;color:#0F172A;margin:12px 0 6px 0;">
          Flujo Secuencial de Refrendos - ${escapeHtml(sl.programaNombre)}:
        </div>
        <div class="modal-refrendo-stepper">
          ${renderStepCard('administrativo', 'PASO 1 · OPERADOR', 'Perfil Administrativo', admOk, true, f.administrativo)}
          ${renderStepCard('director', 'PASO 2 · CARRERA', 'Director de Carrera', dirOk, admOk, f.director)}
          ${renderStepCard('decano', 'PASO 3 · DECANATO', 'Decano de Facultad', decOk, dirOk, f.decano)}
        </div>
      </div>

      <div class="modal-foot">
        <button class="btn btn-outline" onclick="APP.closeModal()">Cerrar</button>
        ${esMiTurno ? `
          <button class="btn btn-primary" onclick="CERT_UI.ejecutarFirma('${rol}','${escapeHtml(sl.programaId)}')" style="display:inline-flex;align-items:center;gap:6px;font-weight:700;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
            <span>Aprobar y Refrendar Firma Digital (${ROL_LABEL[rol]})</span>
          </button>
        ` : (sl.estado === 'enviado' ? `
          <span class="pill ok" style="font-size:12px;padding:6px 14px;">Certificaciones de este programa ya enviadas</span>
        ` : (sl.estado === 'listo_envio' ? `
          <span class="pill ok" style="font-size:12px;padding:6px 14px;">3/3 Firmas completas - Listo para envío por Administrativo</span>
        ` : (yaFirme ? `
          <span class="pill ok" style="font-size:12px;padding:6px 14px;">Tu firma ya está registrada en este programa</span>
        ` : `
          <span class="pill info" style="font-size:12px;padding:6px 14px;">En turno de ${ROL_LABEL[currentTurno]} (cambia de rol arriba para simular)</span>
        `)))}
      </div>
    `, { wide: true });
  }

  function ejecutarFirma(rol, progId) {
    const res = DB.aprobarPasoWorkflow(rol, { programaId: progId });
    if (!res.ok) {
      APP.toast({ icon: 'warn', title: 'Orden de Refrendo Requerido', body: res.error });
      return;
    }

    const sl = res.subLote;
    const cargoTxt = (res.wf && res.wf[rol] && res.wf[rol].cargo) || ROL_LABEL[rol];
    const slReady = sl && sl.estado === 'listo_envio';
    APP.toast({
      icon: 'ok',
      title: slReady ? `3/3 Firmas Completas - ${shortProgName(sl.programaNombre)}` : 'Firma Digital Registrada',
      body: slReady
        ? `Firma de ${cargoTxt} registrada. El perfil Administrativo ya puede enviar las ${sl.totalDocumentos} certificaciones de ${sl.programaNombre}.`
        : `Se ha registrado el refrendo oficial de ${cargoTxt} para ${sl.programaNombre}.`
    });

    const nextRol = rol === 'administrativo' ? 'director' : (rol === 'director' ? 'decano' : 'administrativo');
    if (STATE.lastOptions && typeof STATE.lastOptions.onContextChange === 'function') {
      STATE.lastOptions.onContextChange(nextRol, sl.programaId);
    }
    if (STATE.lastOptions && typeof STATE.lastOptions.onUpdated === 'function') {
      STATE.lastOptions.onUpdated();
    } else {
      rerenderCurrentCintillo();
    }
    // Mantener el modal actualizado mostrando el siguiente paso / estado listo
    abrirModalRefrendo(nextRol, sl.programaId);
  }

  function reiniciarFirmasDesdeModal(progId) {
    DB.reiniciarWorkflowFirmas(progId);
    APP.toast({
      icon: 'info',
      title: 'Firmas del Programa Reiniciadas',
      body: 'El flujo de firmas de este programa volvió al Paso 1 (Administrativo).'
    });
    if (STATE.lastOptions && typeof STATE.lastOptions.onUpdated === 'function') {
      STATE.lastOptions.onUpdated();
    }
    abrirModalRefrendo('administrativo', progId);
  }

  window.CERT_UI = {
    getActor,
    getCurrentUser,
    shortProgName,
    getSubLoteStatusBadge,
    renderCintillo,
    toggleCintilloTable,
    setCintilloMencionFilter,
    setCintilloSearch,
    scrollToConfig,
    scrollToSendBanner,
    abrirVistaPrevia,
    closeVistaPrevia,
    abrirModalRefrendo,
    toggleModalTable,
    ejecutarFirma,
    reiniciarFirmasDesdeModal
  };
})();
