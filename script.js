/* ==========================================================================
   PETROPERÚ CONECTA - LÓGICA DE INTERFAZ, SIMULACIÓN Y PERSISTENCIA
========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  // ------------------------------------------------------------------------
  // 1. DATOS DE REFERENCIA DEL PROTOTIPO
  // ------------------------------------------------------------------------
  const SEGMENT_PROFILES = {
    conductores: {
      label: 'Conductores particulares',
      userName: 'Carlos Mendoza',
      userRole: 'Conductor Particular · Lima'
    },
    transportistas: {
      label: 'Transportistas independientes',
      userName: 'Jorge Quispe',
      userRole: 'Transportista de Carga · Flota Pesada'
    },
    empresas: {
      label: 'Empresas industriales y mayoristas',
      userName: 'María Fernanda Vega',
      userRole: 'Jefa de Compras · Industrias del Sur'
    }
  };

  const STATIONS_DATA = [
    {
      id: 'st-1',
      name: 'E.S. PETROPERÚ Javier Prado',
      district: 'San Isidro',
      address: 'Av. Javier Prado Este 1420',
      prices: { 'Gasohol Premium': 17.89, 'Gasohol Regular': 16.15, 'Diésel B5 S-50 UV': 15.69 },
      status: 'Disponible',
      heavyTruck: false,
      services: ['Tienda Listo', 'Aire y Agua', 'Atención 24h']
    },
    {
      id: 'st-2',
      name: 'E.S. PETROPERÚ Benavides',
      district: 'Miraflores',
      address: 'Av. Alfredo Benavides 2150',
      prices: { 'Gasohol Premium': 17.95, 'Gasohol Regular': 16.25, 'Diésel B5 S-50 UV': 15.79 },
      status: 'Disponible',
      heavyTruck: false,
      services: ['Lavado rápido', 'Aire y Agua', 'Pago QR']
    },
    {
      id: 'st-3',
      name: 'E.S. PETROPERÚ Caminos del Inca',
      district: 'Surco',
      address: 'Av. Caminos del Inca 890',
      prices: { 'Gasohol Premium': 17.65, 'Gasohol Regular': 15.98, 'Diésel B5 S-50 UV': 15.55 },
      status: 'Disponible',
      heavyTruck: false,
      services: ['Minimarket', 'Lubricantes', 'Atención 24h']
    },
    {
      id: 'st-4',
      name: 'E.S. PETROPERÚ La Fontana',
      district: 'La Molina',
      address: 'Av. La Fontana 640',
      prices: { 'Gasohol Premium': 17.79, 'Gasohol Regular': 16.10, 'Diésel B5 S-50 UV': 15.65 },
      status: 'Stock limitado',
      heavyTruck: false,
      services: ['Aire y Agua', 'Pago con tarjeta']
    },
    {
      id: 'st-5',
      name: 'E.S. PETROPERÚ Aviación',
      district: 'San Borja',
      address: 'Av. Aviación 3120',
      prices: { 'Gasohol Premium': 17.72, 'Gasohol Regular': 16.05, 'Diésel B5 S-50 UV': 15.60 },
      status: 'Disponible',
      heavyTruck: false,
      services: ['Minimarket', 'Atención 24h']
    },
    {
      id: 'st-6',
      name: 'E.S. Ruta Sur Km 38 - Lurín',
      district: 'Lurín',
      address: 'Antigua Panamericana Sur Km 38',
      prices: { 'Gasohol Premium': 17.45, 'Gasohol Regular': 15.80, 'Diésel B5 S-50 UV': 15.29 },
      status: 'Disponible',
      heavyTruck: true,
      services: ['Patio de maniobras', 'Surtidor alto caudal', 'Duchas y comedor']
    },
    {
      id: 'st-7',
      name: 'E.S. Parador Chincha Alta',
      district: 'Chincha',
      address: 'Panamericana Sur Km 198',
      prices: { 'Gasohol Premium': 17.50, 'Gasohol Regular': 15.85, 'Diésel B5 S-50 UV': 15.35 },
      status: 'Disponible',
      heavyTruck: true,
      services: ['Surtidor alto caudal', 'Vigilancia 24h', 'Llantería']
    }
  ];

  const FUELS_CATALOG = [
    {
      name: 'Gasohol Premium (95/97 Octanos)',
      badge: 'Alto desempeño',
      desc: 'Formulado con aditivos detergentes de última generación para motores modernos de inyección directa o multipunto.',
      benefits: ['Maximiza potencia y respuesta del motor', 'Reduce depósitos en válvulas e inyectores', 'Menor emisión de gases contaminantes']
    },
    {
      name: 'Gasohol Regular (90 Octanos)',
      badge: 'Uso diario eficiente',
      desc: 'Equilibrio óptimo entre rendimiento y economía para vehículos ligeros de compresión estándar.',
      benefits: ['Excelente relación costo-kilómetro', 'Combustión estable en tráfico urbano', 'Cumple normativa ambiental vigente']
    },
    {
      name: 'Diésel B5 S-50 UV',
      badge: 'Bajo azufre (< 50 ppm)',
      desc: 'Combustible limpio diseñado para camionetas diésel, buses interprovinciales y transporte de carga pesada.',
      benefits: ['Protege sistemas de inyección Common Rail', 'Mayor vida útil de filtros de partículas', 'Alto torque en pendientes y carretera']
    },
    {
      name: 'Petróleo Industrial N° 6 / N° 500',
      badge: 'Uso Industrial B2B',
      desc: 'Combustible residual de alto poder calorífico para calderas, hornos industriales y generación térmica.',
      benefits: ['Suministro directo en cisterna a planta', 'Control riguroso de viscosidad y azufre', 'Respaldo técnico de ingeniería PETROPERÚ']
    }
  ];

  const EXTRA_ROUTE_STOPS_POOL = [
    { id: 'stop-chilca', name: 'E.S. PETROPERÚ Chilca Km 64', kmOffset: 'Km 64 · A 0.2 km de ruta', status: 'Disponible', x: 235, y: 145 },
    { id: 'stop-canete', name: 'E.S. PETROPERÚ Cañete Sur', kmOffset: 'Km 144 · A 0.5 km de ruta', status: 'Stock limitado', x: 278, y: 235 },
    { id: 'stop-chincha', name: 'E.S. Parador Chincha Alta', kmOffset: 'Km 198 · A 0.1 km de ruta', status: 'Disponible', x: 338, y: 295 },
    { id: 'stop-pisco', name: 'E.S. Cruce Pisco - Paracas', kmOffset: 'Km 236 · A 0.8 km de ruta', status: 'Disponible', x: 382, y: 342 }
  ];

  // ------------------------------------------------------------------------
  // 2. ESTADO DE LA APLICACIÓN Y LOCALSTORAGE
  // ------------------------------------------------------------------------
  let currentSegment = 'conductores';
  let mapZoomLevel = 1;

  let currentRoute = {
    id: 'route-default',
    origin: 'Lima (Terminal Callao)',
    dest: 'Ica (Panamericana Sur)',
    distanceKm: 304,
    durationText: '4 h 25 min',
    stops: [
      { id: 'stop-chilca', name: 'E.S. PETROPERÚ Chilca Km 64', kmOffset: 'Km 64 · A 0.2 km de ruta', status: 'Disponible', x: 235, y: 145 },
      { id: 'stop-canete', name: 'E.S. PETROPERÚ Cañete Sur', kmOffset: 'Km 144 · A 0.5 km de ruta', status: 'Stock limitado', x: 278, y: 235 },
      { id: 'stop-chincha', name: 'E.S. Parador Chincha Alta', kmOffset: 'Km 198 · A 0.1 km de ruta', status: 'Disponible', x: 338, y: 295 }
    ]
  };

  let savedRoutes = JSON.parse(localStorage.getItem('pp_saved_routes')) || [
    { ...currentRoute, savedAt: '10/12/2026' }
  ];

  let enterpriseQuotes = JSON.parse(localStorage.getItem('pp_enterprise_quotes')) || [
    {
      code: 'PP-COT-2026-4812',
      company: 'Industrias Metalúrgicas del Sur S.A.C.',
      fuel: 'Diésel B5 S-50 Industrial',
      volume: 8000,
      date: '2026-12-18',
      place: 'Planta Industrial Lurín - Km 34',
      total: 'S/ 119,200.00',
      status: 'Aprobada · En programación'
    }
  ];

  let attachedDocs = {
    ruc: false,
    ficha: false,
    contrato: false,
    autorizacion: false
  };

  // ------------------------------------------------------------------------
  // 3. UTILIDADES UI (TOAST Y MODALES)
  // ------------------------------------------------------------------------
  const toastEl = document.getElementById('toast-notification');
  let toastTimeout;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.remove('hidden');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.add('hidden');
    }, 3200);
  }

  const appModal = document.getElementById('app-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalFooter = document.getElementById('modal-footer');

  function openModal(title, htmlContent, footerButtonsHtml = null) {
    modalTitle.textContent = title;
    modalBody.innerHTML = htmlContent;
    if (footerButtonsHtml) {
      modalFooter.innerHTML = footerButtonsHtml;
    } else {
      modalFooter.innerHTML = '<button type="button" class="btn btn-primary" id="modal-dynamic-close">Entendido</button>';
      document.getElementById('modal-dynamic-close').addEventListener('click', closeModal);
    }
    appModal.classList.remove('hidden');
  }

  function closeModal() {
    appModal.classList.add('hidden');
  }

  document.getElementById('modal-close-btn').addEventListener('click', closeModal);
  appModal.addEventListener('click', (e) => {
    if (e.target === appModal) closeModal();
  });

  // ------------------------------------------------------------------------
  // 4. NAVEGACIÓN ENTRE SEGMENTOS, VISTAS Y MENÚ MÓVIL
  // ------------------------------------------------------------------------
  const sidebar = document.getElementById('sidebar');
  const sidebarOverlay = document.getElementById('sidebar-overlay');
  const menuToggleBtn = document.getElementById('menu-toggle-btn');
  const closeSidebarBtn = document.getElementById('close-sidebar-btn');

  function openMobileSidebar() {
    sidebar.classList.add('open');
    sidebarOverlay.classList.add('active');
  }

  function closeMobileSidebar() {
    sidebar.classList.remove('open');
    sidebarOverlay.classList.remove('active');
  }

  menuToggleBtn.addEventListener('click', openMobileSidebar);
  closeSidebarBtn.addEventListener('click', closeMobileSidebar);
  sidebarOverlay.addEventListener('click', closeMobileSidebar);

  function switchSegment(segmentKey) {
    currentSegment = segmentKey;

    // Actualizar tabs superiores
    document.querySelectorAll('.segment-tab').forEach((tab) => {
      const isMatch = tab.dataset.targetSegment === segmentKey;
      tab.classList.toggle('active', isMatch);
      tab.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });

    // Actualizar menús laterales
    document.querySelectorAll('.sidebar-nav').forEach((nav) => nav.classList.remove('active'));
    const targetNav = document.getElementById(`nav-${segmentKey}`);
    if (targetNav) targetNav.classList.add('active');

    // Actualizar contenedores principales
    document.querySelectorAll('.segment-container').forEach((sec) => sec.classList.remove('active'));
    const targetSec = document.getElementById(`segment-${segmentKey}`);
    if (targetSec) targetSec.classList.add('active');

    // Actualizar etiqueta lateral y perfil superior
    const profile = SEGMENT_PROFILES[segmentKey];
    document.getElementById('sidebar-segment-label').textContent = profile.label;
    document.getElementById('header-profile-name').textContent = profile.userName;
    document.getElementById('dropdown-user-name').textContent = profile.userName;
    document.getElementById('dropdown-user-role').textContent = profile.userRole;

    closeMobileSidebar();
  }

  function switchView(segmentKey, viewId) {
    if (currentSegment !== segmentKey) {
      switchSegment(segmentKey);
    }

    // Marcar botón activo en el menú lateral correspondiente
    const nav = document.getElementById(`nav-${segmentKey}`);
    if (nav) {
      nav.querySelectorAll('.nav-item').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.view === viewId);
      });
    }

    // Mostrar la vista correspondiente dentro del segmento
    const segmentContainer = document.getElementById(`segment-${segmentKey}`);
    if (segmentContainer) {
      segmentContainer.querySelectorAll('.view-section').forEach((view) => {
        view.classList.toggle('active', view.id === `view-${viewId}`);
      });
    }

    closeMobileSidebar();
  }

  // Listeners de cambio de segmento en topbar y dropdown perfil
  document.querySelectorAll('.segment-tab').forEach((tab) => {
    tab.addEventListener('click', () => switchSegment(tab.dataset.targetSegment));
  });

  document.querySelectorAll('[data-switch-seg]').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchSegment(btn.dataset.switchSeg);
      document.getElementById('profile-dropdown').classList.add('hidden');
    });
  });

  // Listeners de ítems del menú lateral
  document.querySelectorAll('.sidebar-nav .nav-item').forEach((item) => {
    item.addEventListener('click', () => {
      switchView(item.dataset.segment, item.dataset.view);
    });
  });

  // Dropdowns de notificaciones y perfil
  const notifBtn = document.getElementById('notifications-btn');
  const notifDropdown = document.getElementById('notifications-dropdown');
  const profileBtn = document.getElementById('profile-btn');
  const profileDropdown = document.getElementById('profile-dropdown');

  notifBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    notifDropdown.classList.toggle('hidden');
    profileDropdown.classList.add('hidden');
  });

  profileBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    profileDropdown.classList.toggle('hidden');
    notifDropdown.classList.add('hidden');
  });

  document.getElementById('mark-read-btn').addEventListener('click', () => {
    document.querySelectorAll('#notifications-list .dropdown-item').forEach((el) => el.classList.remove('unread'));
    document.getElementById('notif-count').textContent = '0';
    showToast('Notificaciones marcadas como leídas');
  });

  document.addEventListener('click', () => {
    notifDropdown.classList.add('hidden');
    profileDropdown.classList.add('hidden');
  });

  // ------------------------------------------------------------------------
  // 5. LÓGICA INTERFAZ 1: CONDUCTORES PARTICULARES
  // ------------------------------------------------------------------------
  const condSearchInput = document.getElementById('cond-search-input');
  const condClearBtn = document.getElementById('cond-clear-search');
  const condResultsBox = document.getElementById('cond-search-results-box');
  const condResultsList = document.getElementById('cond-search-results-list');

  function runConductorSearch() {
    const query = condSearchInput.value.trim().toLowerCase();
    const filtered = STATIONS_DATA.filter((st) => {
      if (!query) return true;
      return (
        st.district.toLowerCase().includes(query) ||
        st.address.toLowerCase().includes(query) ||
        st.name.toLowerCase().includes(query)
      );
    });

    document.getElementById('cond-search-results-title').textContent = query
      ? `Estaciones encontradas para "${condSearchInput.value.trim()}" (${filtered.length})`
      : `Estaciones cercanas disponibles (${filtered.length})`;

    if (filtered.length === 0) {
      condResultsList.innerHTML = '<p>No se encontraron estaciones en esa ubicación. Prueba con San Isidro, Miraflores, Surco o Lurín.</p>';
    } else {
      condResultsList.innerHTML = filtered
        .map(
          (st) => `
          <div class="station-mini-card">
            <h4>${st.name}</h4>
            <p>${st.address} · <strong>${st.district}</strong></p>
            <p>Gasohol Premium: <strong>S/ ${st.prices['Gasohol Premium'].toFixed(2)}</strong> · Regular: <strong>S/ ${st.prices['Gasohol Regular'].toFixed(2)}</strong></p>
            <span class="status-pill ${st.status === 'Disponible' ? 'ok' : 'warn'}">
              ${st.status === 'Disponible' ? '&#10003;' : '&#9888;'} ${st.status}
            </span>
          </div>
        `
        )
        .join('');
    }
    condResultsBox.classList.remove('hidden');
  }

  document.getElementById('cond-search-btn').addEventListener('click', runConductorSearch);
  condSearchInput.addEventListener('keyup', (e) => {
    condClearBtn.classList.toggle('hidden', condSearchInput.value.length === 0);
    if (e.key === 'Enter') runConductorSearch();
  });

  condClearBtn.addEventListener('click', () => {
    condSearchInput.value = '';
    condClearBtn.classList.add('hidden');
    condResultsBox.classList.add('hidden');
  });

  document.getElementById('close-cond-results').addEventListener('click', () => {
    condResultsBox.classList.add('hidden');
  });

  // Navegación desde las 3 tarjetas inferiores de Conductores
  document.querySelectorAll('.feature-card[data-nav-target]').forEach((card) => {
    card.addEventListener('click', () => switchView('conductores', card.dataset.navTarget));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        switchView('conductores', card.dataset.navTarget);
      }
    });
  });

  // Botón "Ver detalle" de PetroAsiste en Conductores
  document.getElementById('pa-cond-detail-btn').addEventListener('click', () => {
    const fuel = document.getElementById('pa-suggested-fuel').textContent;
    openModal(
      'Detalle de Recomendación PetroAsiste (Simulado)',
      `
        <p class="mb-16"><strong>Combustible recomendado:</strong> <span class="highlight-red">${fuel}</span></p>
        <p class="mb-16"><strong>¿Por qué sugerimos este combustible?</strong></p>
        <ul style="list-style: disc; padding-left: 20px; display: flex; flex-direction: column; gap: 8px;">
          <li>Evita el cascabeleo o autodetonación prematura en motores modernos con relación de compresión superior a 10:1.</li>
          <li>Incluye paquete de aditivos limpiadores que mantienen libres de carbonilla los inyectores electrónicos.</li>
          <li>Mejora el rendimiento por galón tanto en tráfico urbano como en carretera.</li>
        </ul>
      `
    );
  });

  // Cambiar tipo de vehículo rápido desde tarjeta PetroAsiste
  document.getElementById('pa-cond-change-vehicle-btn').addEventListener('click', () => {
    switchView('conductores', 'cond-petroasiste');
  });

  // Renderizar Catálogo de Combustibles
  function renderFuelsCatalog() {
    const grid = document.getElementById('fuels-catalog-grid');
    grid.innerHTML = FUELS_CATALOG.map(
      (f) => `
      <div class="white-card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
          <h3>${f.name}</h3>
          <span class="status-pill ok">${f.badge}</span>
        </div>
        <p style="color:var(--text-muted); margin-bottom:14px;">${f.desc}</p>
        <ul style="list-style:disc; padding-left:18px; font-size:13px; display:flex; flex-direction:column; gap:6px;">
          ${f.benefits.map((b) => `<li>${b}</li>`).join('')}
        </ul>
      </div>
    `
    ).join('');
  }

  // Renderizar Estaciones de Conductores
  function renderConductorStations(districtFilter = 'TODOS') {
    const container = document.getElementById('cond-all-stations-list');
    const list = districtFilter === 'TODOS' ? STATIONS_DATA : STATIONS_DATA.filter((s) => s.district === districtFilter);

    container.innerHTML = list
      .map(
        (st) => `
        <div class="white-card">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; margin-bottom:8px;">
            <div>
              <h3>${st.name}</h3>
              <p style="font-size:13px; color:var(--text-muted);">${st.address} · <strong>${st.district}</strong></p>
            </div>
            <span class="status-pill ${st.status === 'Disponible' ? 'ok' : 'warn'}">
              ${st.status === 'Disponible' ? '&#10003;' : '&#9888;'} ${st.status}
            </span>
          </div>
          <div style="display:flex; gap:12px; flex-wrap:wrap; margin:12px 0; font-size:13px;">
            <span>Premium: <strong>S/ ${st.prices['Gasohol Premium'].toFixed(2)}</strong></span>
            <span>Regular: <strong>S/ ${st.prices['Gasohol Regular'].toFixed(2)}</strong></span>
            <span>Diésel B5: <strong>S/ ${st.prices['Diésel B5 S-50 UV'].toFixed(2)}</strong></span>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            ${st.services.map((srv) => `<span class="sim-tag">${srv}</span>`).join('')}
          </div>
        </div>
      `
      )
      .join('');
  }

  document.getElementById('cond-district-filter').addEventListener('change', (e) => {
    renderConductorStations(e.target.value);
  });

  // Tabla Comparador de Precios
  function renderCompareTable() {
    const selectedFuel = document.getElementById('compare-fuel-select').value;
    const gallons = Math.max(1, Number(document.getElementById('compare-gallons-input').value) || 1);
    const tbody = document.getElementById('compare-table-body');

    const sorted = [...STATIONS_DATA].sort((a, b) => a.prices[selectedFuel] - b.prices[selectedFuel]);

    tbody.innerHTML = sorted
      .map((st) => {
        const unitPrice = st.prices[selectedFuel];
        const total = unitPrice * gallons;
        return `
          <tr>
            <td><strong>${st.name}</strong></td>
            <td>${st.district}</td>
            <td>S/ ${unitPrice.toFixed(2)}</td>
            <td><strong class="highlight-red">S/ ${total.toFixed(2)}</strong></td>
            <td>
              <span class="status-pill ${st.status === 'Disponible' ? 'ok' : 'warn'}">
                ${st.status === 'Disponible' ? '&#10003;' : '&#9888;'} ${st.status}
              </span>
            </td>
          </tr>
        `;
      })
      .join('');
  }

  document.getElementById('compare-fuel-select').addEventListener('change', renderCompareTable);
  document.getElementById('compare-gallons-input').addEventListener('input', renderCompareTable);

  // Simulador PetroAsiste Conductores
  document.getElementById('run-cond-pa-sim').addEventListener('click', () => {
    const type = document.getElementById('sim-veh-type').value;
    const year = document.getElementById('sim-veh-year').value;
    const use = document.getElementById('sim-veh-use').value;

    let recommended = 'Gasohol 95 (Premium)';
    let reason = 'Ideal para mantener inyectores limpios y proteger motores modernos.';

    if (type === 'pickup') {
      recommended = 'Diésel B5 S-50 UV';
      reason = 'Combustible bajo en azufre diseñado para motores diésel de trabajo y alto torque.';
    } else if (type === 'turbo') {
      recommended = 'Gasohol 97 (Premium Alto Octanaje)';
      reason = 'Los motores turbocargados exigen mayor octanaje para evitar detonación temprana y aprovechar toda su potencia.';
    } else if (year === 'clasico' && use === 'ciudad') {
      recommended = 'Gasohol 90 (Regular)';
      reason = 'Para motores de compresión estándar fabricados antes de 2010, ofrece excelente eficiencia económica en ciudad.';
    }

    document.getElementById('pa-suggested-fuel').textContent = recommended;
    document.getElementById('cond-pa-sim-output').innerHTML = `
      <strong>Resultado de PetroAsiste (Simulado):</strong><br>
      Sugerimos abastecer con <span class="highlight-red"><strong>${recommended}</strong></span>.<br>
      <span style="color:var(--text-muted);">${reason}</span>
    `;
    showToast(`Recomendación actualizada: ${recommended}`);
  });

  // ------------------------------------------------------------------------
  // 6. LÓGICA INTERFAZ 2: TRANSPORTISTAS INDEPENDIENTES
  // ------------------------------------------------------------------------
  const originInput = document.getElementById('route-origin-input');
  const destInput = document.getElementById('route-dest-input');

  function renderRouteSummaryAndMap() {
    document.getElementById('route-display-title').innerHTML = `${currentRoute.origin} &rarr; ${currentRoute.dest}`;
    document.getElementById('route-total-km').textContent = `${currentRoute.distanceKm} km`;
    document.getElementById('route-total-time').textContent = currentRoute.durationText;
    document.getElementById('stops-count-label').textContent = `${currentRoute.stops.length} estaciones`;

    // Lista de paradas a la izquierda
    const stopsListEl = document.getElementById('route-stops-list');
    if (currentRoute.stops.length === 0) {
      stopsListEl.innerHTML = '<li class="stop-item"><span>No hay paradas seleccionadas. Usa "Editar paradas" para agregar.</span></li>';
    } else {
      stopsListEl.innerHTML = currentRoute.stops
        .map(
          (stop) => `
          <li class="stop-item">
            <div class="stop-info">
              <strong>${stop.name}</strong>
              <span>${stop.kmOffset}</span>
            </div>
            <span class="status-pill ${stop.status === 'Disponible' ? 'ok' : 'warn'}">
              ${stop.status === 'Disponible' ? '&#10003;' : '&#9888;'} ${stop.status}
            </span>
          </li>
        `
        )
        .join('');
    }

    // Actualizar etiquetas del mapa SVG
    const shortOrigin = currentRoute.origin.split('(')[0].trim().slice(0, 14);
    const shortDest = currentRoute.dest.split('(')[0].trim().slice(0, 14);
    document.getElementById('map-origin-label').textContent = `Origen: ${shortOrigin}`;
    document.getElementById('map-dest-label').textContent = `Destino: ${shortDest}`;

    // Dibujar marcadores de estaciones en el SVG
    const stationsLayer = document.getElementById('map-stations-layer');
    stationsLayer.innerHTML = currentRoute.stops
      .map(
        (st, idx) => `
        <g transform="translate(${st.x}, ${st.y})">
          <circle cx="0" cy="0" r="12" fill="#FFFFFF" stroke="#D51E2D" stroke-width="3"/>
          <text x="0" y="4" text-anchor="middle" fill="#D51E2D" font-size="11" font-weight="800" font-family="Inter, sans-serif">${idx + 1}</text>
          <rect x="15" y="-11" width="142" height="22" rx="4" fill="#FFFFFF" stroke="#E2E6EA" stroke-width="1"/>
          <text x="21" y="4" fill="#2D3134" font-size="10" font-weight="600" font-family="Inter, sans-serif">${st.name.replace('E.S. ', '').slice(0, 22)}</text>
        </g>
      `
      )
      .join('');
  }

  // Intercambiar origen y destino
  document.getElementById('swap-route-btn').addEventListener('click', () => {
    const temp = originInput.value;
    originInput.value = destInput.value;
    destInput.value = temp;
    showToast('Origen y destino intercambiados');
  });

  // Buscar / generar ruta
  document.getElementById('search-route-btn').addEventListener('click', () => {
    const orig = originInput.value.trim() || 'Lima';
    const dest = destInput.value.trim() || 'Ica';

    // Calcular distancia simulada consistente según texto
    const seed = (orig.length + dest.length) * 19;
    const km = Math.max(120, Math.min(980, seed + 180));
    const hours = Math.floor(km / 68);
    const mins = Math.round(((km / 68) - hours) * 60);

    currentRoute = {
      id: `route-${Date.now()}`,
      origin: orig,
      dest: dest,
      distanceKm: km,
      durationText: `${hours} h ${mins < 10 ? '0' + mins : mins} min`,
      stops: EXTRA_ROUTE_STOPS_POOL.slice(0, 3)
    };

    renderRouteSummaryAndMap();
    showToast(`Ruta actualizada: ${orig} → ${dest}`);
  });

  // Editar paradas (Modal interactivo)
  document.getElementById('edit-stops-btn').addEventListener('click', () => {
    const checkboxesHtml = EXTRA_ROUTE_STOPS_POOL.map((poolStop) => {
      const isChecked = currentRoute.stops.some((s) => s.id === poolStop.id);
      return `
        <label class="checkbox-label" style="padding:10px; border:1px solid var(--border-light); border-radius:8px; margin-bottom:8px;">
          <input type="checkbox" class="edit-stop-chk" value="${poolStop.id}" ${isChecked ? 'checked' : ''}>
          <div>
            <strong>${poolStop.name}</strong>
            <div style="font-size:12px; color:var(--text-muted);">${poolStop.kmOffset} · ${poolStop.status}</div>
          </div>
        </label>
      `;
    }).join('');

    openModal(
      'Editar paradas en ruta',
      `<p class="mb-16">Selecciona las estaciones PETROPERÚ donde deseas programar abastecimiento:</p>${checkboxesHtml}`,
      `
        <button type="button" class="btn btn-outline" id="cancel-edit-stops">Cancelar</button>
        <button type="button" class="btn btn-primary" id="apply-edit-stops">Aplicar cambios</button>
      `
    );

    document.getElementById('cancel-edit-stops').addEventListener('click', closeModal);
    document.getElementById('apply-edit-stops').addEventListener('click', () => {
      const selectedIds = Array.from(document.querySelectorAll('.edit-stop-chk:checked')).map((el) => el.value);
      currentRoute.stops = EXTRA_ROUTE_STOPS_POOL.filter((s) => selectedIds.includes(s.id));
      renderRouteSummaryAndMap();
      closeModal();
      showToast('Paradas de ruta actualizadas');
    });
  });

  // Guardar ruta en localStorage
  document.getElementById('save-route-btn').addEventListener('click', () => {
    const newSaved = {
      ...currentRoute,
      id: `route-${Date.now()}`,
      savedAt: new Date().toLocaleDateString('es-PE')
    };
    savedRoutes.unshift(newSaved);
    localStorage.setItem('pp_saved_routes', JSON.stringify(savedRoutes));
    renderSavedRoutes();
    showToast('Ruta guardada en "Mis rutas"');
  });

  // Renderizar Mis Rutas Guardadas
  function renderSavedRoutes() {
    const container = document.getElementById('saved-routes-container');
    if (savedRoutes.length === 0) {
      container.innerHTML = '<div class="white-card"><p>Aún no tienes rutas guardadas.</p></div>';
      return;
    }

    container.innerHTML = savedRoutes
      .map(
        (r, idx) => `
        <div class="white-card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <h3>${r.origin} &rarr; ${r.dest}</h3>
            <span class="sim-tag">Guardada: ${r.savedAt || 'Hoy'}</span>
          </div>
          <p style="font-size:13px; color:var(--text-muted); margin-bottom:14px;">
            Distancia: <strong>${r.distanceKm} km</strong> · Tiempo: <strong>${r.durationText}</strong> · ${r.stops.length} paradas
          </p>
          <div style="display:flex; gap:10px;">
            <button class="btn btn-primary btn-sm load-saved-route-btn" data-index="${idx}">Cargar en mapa</button>
            <button class="btn btn-outline btn-sm delete-saved-route-btn" data-index="${idx}">Eliminar</button>
          </div>
        </div>
      `
      )
      .join('');

    container.querySelectorAll('.load-saved-route-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const routeObj = savedRoutes[Number(btn.dataset.index)];
        currentRoute = JSON.parse(JSON.stringify(routeObj));
        originInput.value = currentRoute.origin;
        destInput.value = currentRoute.dest;
        renderRouteSummaryAndMap();
        switchView('transportistas', 'trans-inicio');
        showToast('Ruta cargada en el planificador');
      });
    });

    container.querySelectorAll('.delete-saved-route-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        savedRoutes.splice(Number(btn.dataset.index), 1);
        localStorage.setItem('pp_saved_routes', JSON.stringify(savedRoutes));
        renderSavedRoutes();
        showToast('Ruta eliminada');
      });
    });
  }

  // Controles de Zoom del Mapa SVG
  const mapTransformGroup = document.getElementById('map-transform-group');
  function updateMapZoom() {
    const offsetX = (640 - 640 * mapZoomLevel) / 2;
    const offsetY = (440 - 440 * mapZoomLevel) / 2;
    mapTransformGroup.setAttribute('transform', `translate(${offsetX}, ${offsetY}) scale(${mapZoomLevel})`);
    document.getElementById('map-zoom-reset').textContent = `${Math.round(mapZoomLevel * 100)}%`;
  }

  document.getElementById('map-zoom-in').addEventListener('click', () => {
    mapZoomLevel = Math.min(1.6, +(mapZoomLevel + 0.15).toFixed(2));
    updateMapZoom();
  });

  document.getElementById('map-zoom-out').addEventListener('click', () => {
    mapZoomLevel = Math.max(0.85, +(mapZoomLevel - 0.15).toFixed(2));
    updateMapZoom();
  });

  document.getElementById('map-zoom-reset').addEventListener('click', () => {
    mapZoomLevel = 1;
    updateMapZoom();
  });

  // Calculadora de autonomía en Planificar Ruta
  function updateTruckAutonomy() {
    const cap = Number(document.getElementById('truck-tank-cap').value) || 0;
    const eff = Number(document.getElementById('truck-efficiency').value) || 0;
    document.getElementById('truck-autonomy-output').textContent = `${(cap * eff).toLocaleString('es-PE')} km`;
  }

  document.getElementById('truck-tank-cap').addEventListener('input', updateTruckAutonomy);
  document.getElementById('truck-efficiency').addEventListener('input', updateTruckAutonomy);
  document.getElementById('apply-truck-settings-btn').addEventListener('click', () => {
    switchView('transportistas', 'trans-inicio');
    showToast('Parámetros de flota aplicados');
  });

  // Estaciones de carga pesada
  function renderHeavyStations() {
    const grid = document.getElementById('trans-stations-grid');
    const heavyList = STATIONS_DATA.filter((s) => s.heavyTruck);
    grid.innerHTML = heavyList
      .map(
        (st) => `
        <div class="white-card">
          <h3>${st.name}</h3>
          <p style="font-size:13px; color:var(--text-muted); margin:4px 0 12px;">${st.address} · ${st.district}</p>
          <p style="margin-bottom:12px;">Diésel B5 S-50 UV: <strong class="highlight-red">S/ ${st.prices['Diésel B5 S-50 UV'].toFixed(2)} / gal</strong></p>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            ${st.services.map((srv) => `<span class="sim-tag">${srv}</span>`).join('')}
          </div>
        </div>
      `
      )
      .join('');
  }

  // PetroAsiste Transportistas
  const CORRIDOR_TIPS = {
    sur: '<strong>Corredor Panamericana Sur:</strong> Stock óptimo de Diésel B5 S-50 UV en Lurín (Km 38) y Chincha (Km 198). Se recomienda repostar en Chincha antes del ascenso hacia Nazca.',
    norte: '<strong>Corredor Panamericana Norte:</strong> Alta disponibilidad en Ancón, Huacho y Chimbote. Surtidores de alto caudal activos las 24 horas.',
    centro: '<strong>Corredor Carretera Central:</strong> Se sugiere tanqueo completo en Santa Anita o Chosica antes de iniciar el ascenso a Ticlio (4,818 m s.n.m.).'
  };

  document.querySelectorAll('.corridor-sim-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById('trans-pa-sim-output').innerHTML = CORRIDOR_TIPS[btn.dataset.corridor];
    });
  });

  // ------------------------------------------------------------------------
  // 7. LÓGICA INTERFAZ 3: EMPRESAS INDUSTRIALES Y MAYORISTAS
  // ------------------------------------------------------------------------
  const empFuelSelect = document.getElementById('emp-fuel-type');
  const empVolumeInput = document.getElementById('emp-volume');
  const empDateInput = document.getElementById('emp-delivery-date');
  const empPlaceInput = document.getElementById('emp-delivery-place');
  const empCompanyInput = document.getElementById('emp-company-name');
  const step1Error = document.getElementById('emp-step1-error');

  // Establecer fecha mínima por defecto (mañana)
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
  empDateInput.value = tomorrow;

  function setQuoteWizardStep(stepNumber) {
    // Actualizar panes
    document.querySelectorAll('.quote-step-pane').forEach((pane, idx) => {
      pane.classList.toggle('active', idx + 1 === stepNumber);
    });

    // Actualizar stepper visual
    document.querySelectorAll('.step-item').forEach((item) => {
      const s = Number(item.dataset.step);
      item.classList.toggle('active', s === stepNumber);
      item.classList.toggle('completed', s < stepNumber);
    });

    document.getElementById('step-line-1').classList.toggle('active', stepNumber >= 2);
    document.getElementById('step-line-2').classList.toggle('active', stepNumber >= 3);
  }

  // Paso 1 -> Paso 2 (Validación)
  document.getElementById('emp-to-step2-btn').addEventListener('click', () => {
    const fuel = empFuelSelect.value.trim();
    const vol = Number(empVolumeInput.value);
    const date = empDateInput.value.trim();
    const place = empPlaceInput.value.trim();

    if (!fuel || !vol || vol <= 0 || !date || !place) {
      step1Error.classList.remove('hidden');
      return;
    }

    step1Error.classList.add('hidden');
    setQuoteWizardStep(2);
  });

  // Botón Cancelar en Paso 1
  document.getElementById('emp-cancel-btn').addEventListener('click', () => {
    empFuelSelect.value = '';
    empVolumeInput.value = '';
    empPlaceInput.value = '';
    step1Error.classList.add('hidden');
    showToast('Formulario restablecido');
  });

  // Adjuntar archivos de ejemplo en Paso 2 y sincronizar checkboxes
  document.querySelectorAll('.mock-upload-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const docKey = btn.dataset.doc;
      const fileName = btn.dataset.filename;
      attachedDocs[docKey] = true;

      const statusLabel = document.getElementById(`file-label-${docKey}`);
      statusLabel.textContent = `✓ ${fileName} (Adjuntado)`;
      statusLabel.classList.add('attached');

      const checkbox = document.querySelector(`.req-checkbox[data-req="${docKey}"]`);
      if (checkbox) checkbox.checked = true;

      showToast(`Archivo adjuntado: ${fileName}`);
    });
  });

  // Paso 2 -> Paso 1
  document.getElementById('emp-back-step1-btn').addEventListener('click', () => setQuoteWizardStep(1));

  // Paso 2 -> Paso 3 (Llenar resumen)
  document.getElementById('emp-to-step3-btn').addEventListener('click', () => {
    const fuel = empFuelSelect.value;
    const vol = Number(empVolumeInput.value);
    const date = empDateInput.value;
    const place = empPlaceInput.value;
    const company = empCompanyInput.value.trim() || 'Cliente Corporativo Registrado';

    const checkedCount = document.querySelectorAll('.req-checkbox:checked').length;
    const unitRate = fuel.includes('Industrial') ? 13.85 : 15.10;
    const estimatedTotal = vol * unitRate;

    document.getElementById('rev-company').textContent = company;
    document.getElementById('rev-fuel').textContent = fuel;
    document.getElementById('rev-volume').textContent = `${vol.toLocaleString('es-PE')} galones`;
    document.getElementById('rev-date').textContent = date;
    document.getElementById('rev-place').textContent = place;
    document.getElementById('rev-docs-count').textContent = `${checkedCount} de 4 requisitos verificados`;
    document.getElementById('rev-estimated-total').textContent = `S/ ${estimatedTotal.toLocaleString('es-PE', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`;

    document.getElementById('quote-confirmation-banner').classList.add('hidden');
    document.getElementById('step3-actions-row').classList.remove('hidden');
    setQuoteWizardStep(3);
  });

  // Paso 3 -> Paso 2
  document.getElementById('emp-back-step2-btn').addEventListener('click', () => setQuoteWizardStep(2));

  // Confirmar solicitud en Paso 3
  document.getElementById('emp-confirm-quote-btn').addEventListener('click', () => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const opCode = `PP-COT-2026-${randomNum}`;

    document.getElementById('generated-op-code').textContent = opCode;
    document.getElementById('quote-confirmation-banner').classList.remove('hidden');
    document.getElementById('step3-actions-row').classList.add('hidden');

    const newOrder = {
      code: opCode,
      company: document.getElementById('rev-company').textContent,
      fuel: document.getElementById('rev-fuel').textContent,
      volume: Number(empVolumeInput.value),
      date: empDateInput.value,
      place: empPlaceInput.value,
      total: document.getElementById('rev-estimated-total').textContent,
      status: 'Solicitud recibida · En evaluación'
    };

    enterpriseQuotes.unshift(newOrder);
    localStorage.setItem('pp_enterprise_quotes', JSON.stringify(enterpriseQuotes));
    renderEnterpriseLists();
    showToast(`Solicitud confirmada: ${opCode}`);
  });

  // Renderizar historial de cotizaciones y pedidos
  function renderEnterpriseLists() {
    const quotesHtml = enterpriseQuotes
      .map(
        (q) => `
        <div class="white-card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <strong>${q.code}</strong>
            <span class="status-pill ok">${q.status}</span>
          </div>
          <p style="font-size:14px; margin-bottom:6px;"><strong>${q.fuel}</strong> · ${q.volume.toLocaleString('es-PE')} galones</p>
          <p style="font-size:13px; color:var(--text-muted); margin-bottom:10px;">Entrega: ${q.date} · ${q.place}</p>
          <div style="font-weight:700; color:var(--brand-red);">Monto referencial: ${q.total}</div>
        </div>
      `
      )
      .join('');

    document.getElementById('emp-quotes-history-list').innerHTML = quotesHtml;
    document.getElementById('emp-orders-list').innerHTML = quotesHtml;
  }

  // Modal de consulta de requisitos desde tarjeta PetroAsiste Empresas
  document.getElementById('open-emp-pa-modal').addEventListener('click', () => {
    openModal(
      'Asistencia PetroAsiste · Requisitos B2B (Simulado)',
      `
        <p class="mb-16">Para habilitar el despacho directo de combustibles en instalaciones industriales, la normativa vigente requiere:</p>
        <ul style="list-style:disc; padding-left:20px; display:flex; flex-direction:column; gap:10px;">
          <li><strong>RUC Activo:</strong> Con actividad económica vinculada al sector industrial, minero, transporte o construcción.</li>
          <li><strong>Ficha de Consumidor Directo:</strong> Emitida por OSINERGMIN que acredita que tus tanques cumplen medidas de seguridad.</li>
          <li><strong>Carta de Solicitud o Contrato:</strong> Documento firmado por el representante legal indicando volumen mensual estimado.</li>
          <li><strong>Autorización de Recepción:</strong> Protocolo de acceso para unidades cisterna y personal autorizado en planta.</li>
        </ul>
      `
    );
  });

  // Consultas rápidas en vista PetroAsiste Empresas
  const EMP_FAQS = {
    ficha: '<strong>Ficha de Consumidor Directo (OSINERGMIN):</strong> Es el registro obligatorio que autoriza a una empresa a almacenar combustible líquido en tanques propios para consumo exclusivo de sus operaciones (no comercialización).',
    volumen: '<strong>Pedido mínimo por cisterna:</strong> El despacho mayorista directo a planta inicia desde 1,000 galones en compartimentos sellados con precintos de seguridad PETROPERÚ.',
    recepcion: '<strong>Requisitos de descarga en planta:</strong> Se requiere pozo a tierra operativo, extintores PQS certificados vigentes, área nivelada libre de chispas y supervisor de seguridad presente durante el trasiego.'
  };

  document.querySelectorAll('.emp-faq-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById('emp-pa-sim-output').innerHTML = EMP_FAQS[btn.dataset.faq];
    });
  });

  // ------------------------------------------------------------------------
  // 8. INICIALIZACIÓN DE DATOS EN PANTALLA
  // ------------------------------------------------------------------------
  renderFuelsCatalog();
  renderConductorStations();
  renderCompareTable();
  renderRouteSummaryAndMap();
  renderSavedRoutes();
  renderHeavyStations();
  renderEnterpriseLists();
});
