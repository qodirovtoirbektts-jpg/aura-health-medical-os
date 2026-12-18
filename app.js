/**
 * AURA HEALTH OS — CLINICAL MEDICAL MANAGEMENT APPLICATION
 * Core Engine & Interactive UI State Controller
 * Version: 8.0.0
 */

// ============================================================================
// I18N MULTILINGUAL DICTIONARY
// ============================================================================
const I18N = {
  uz: {
    heroTitle: 'Dunyo Darajasidagi <span class="gradient-text">Tibbiyot & Aqlli</span> Klinika Boshqaruvi',
    heroSubtitle: "Aura Health OS — shifokorlar, klinika ma'murlari va bemorlar uchun bitta yaxlit raqamli ekotizim. Sun'iy intellektli triage, real vaqtli EKG telemetriyasi va HD telemeditsina xizmati.",
    heroBadge: "JCI & ISO 9001 Xalqaro Standartlariga Mos",
    statAccuracyLbl: "Diagnostika aniqligi",
    statSurgeriesLbl: "Muvaffaqiyatli qabullar",
    statDoctorsLbl: "Yetakchi mutaxassislar",
    btnFindDoctor: "Shifokor Topish",
    btnNewPatient: "+ Bemor",
    btnBooking: "Qabulga Yozilish",
    erWaitText: "Tez Tibbiy Yordam kutish vaqti:",
    icuBedsText: "Reanimatsiya (ICU) bo'sh o'rinlar:",
    ambulanceText: "Navbatchi reanimobillar:"
  },
  en: {
    heroTitle: 'World-Class <span class="gradient-text">Healthcare & Smart</span> Clinical Management',
    heroSubtitle: "Aura Health OS — a unified digital healthcare ecosystem for clinicians, administrators, and patients. AI symptom triage, real-time ECG vitals telemetry, and HD virtual telehealth.",
    heroBadge: "Compliant with JCI & ISO 9001 Gold Standards",
    statAccuracyLbl: "Diagnostic Precision",
    statSurgeriesLbl: "Successful Procedures",
    statDoctorsLbl: "Senior Specialists",
    btnFindDoctor: "Find Specialist",
    btnNewPatient: "+ Patient",
    btnBooking: "Book Appointment",
    erWaitText: "Emergency Room (ER) Wait Time:",
    icuBedsText: "Available ICU Capacity:",
    ambulanceText: "Active Dispatch Ambulances:"
  },
  ru: {
    heroTitle: 'Мирового уровня <span class="gradient-text">Медицина & Умное</span> Управление Клиникой',
    heroSubtitle: "Aura Health OS — единая цифровая медицинская экосистема для врачей, администраторов и пациентов. ИИ-триаж симптомов, телеметрия ЭКГ в реальном времени и HD-телемедицина.",
    heroBadge: "Сертифицировано по стандартам JCI и ISO 9001",
    statAccuracyLbl: "Точность диагностики",
    statSurgeriesLbl: "Успешных приемов",
    statDoctorsLbl: "Ведущих специалистов",
    btnFindDoctor: "Найти Врача",
    btnNewPatient: "+ Пациент",
    btnBooking: "Записаться на прием",
    erWaitText: "Время ожидания в Скорой (ER):",
    icuBedsText: "Свободные места в ОРИТ (ICU):",
    ambulanceText: "Дежурные реанимобили:"
  }
};

// ============================================================================
// INITIAL CLINICAL DATABASE (EHR & DOCTORS)
// ============================================================================
const INITIAL_PATIENTS = [
  {
    id: "PT-9481",
    name: "Alisher Usmonov",
    age: 58,
    gender: "Erkak",
    dept: "Kardiologiya",
    room: "ICU-04",
    triage: "critical",
    hr: 114,
    bp: "155/95",
    doctor: "Dr. David Chen",
    status: "Statsionar",
    lastCheck: "10 daq oldin",
    notes: "O'tkir koronar sindrom gumoni. Koronaroangiografiya tayyorgarligi."
  },
  {
    id: "PT-9482",
    name: "Malika Karimova",
    age: 34,
    gender: "Ayol",
    dept: "Neyroxirurgiya",
    room: "302-A",
    triage: "urgent",
    hr: 82,
    bp: "128/82",
    doctor: "Dr. Elena Rostova",
    status: "Statsionar",
    lastCheck: "35 daq oldin",
    notes: "Migren va intrakranial gipertenziya. MRT tekshiruvi o'tkazilgan."
  },
  {
    id: "PT-9483",
    name: "Jasur Qodirov",
    age: 29,
    gender: "Erkak",
    dept: "Ortopediya",
    room: "215-B",
    triage: "stable",
    hr: 72,
    bp: "120/78",
    doctor: "Dr. Aziz Rahimov",
    status: "Statsionar",
    lastCheck: "1 soat oldin",
    notes: "Tizza bo'g'imi menisk artroskopiyasidan keyingi tiklanish."
  },
  {
    id: "PT-9484",
    name: "Zuhra Rahimova",
    age: 6,
    gender: "Ayol",
    dept: "Pediatriya",
    room: "104-D",
    triage: "urgent",
    hr: 96,
    bp: "105/68",
    doctor: "Dr. Sarah Jenkins",
    status: "Ambulator",
    lastCheck: "15 daq oldin",
    notes: "O'tkir bronxit, tana harorati 38.4°C. Ingalatsiya buyurilgan."
  },
  {
    id: "PT-9485",
    name: "Dilshod Mirzaev",
    age: 46,
    gender: "Erkak",
    dept: "Kardiologiya",
    room: "306-C",
    triage: "stable",
    hr: 68,
    bp: "118/76",
    doctor: "Dr. David Chen",
    status: "Qabulda",
    lastCheck: "Bugun 11:00",
    notes: "Profilaktik kardio-skrining va veloergometriya tekshiruvi."
  },
  {
    id: "PT-9486",
    name: "Nargiza Axmedova",
    age: 41,
    gender: "Ayol",
    dept: "Neyroxirurgiya",
    room: "310-A",
    triage: "stable",
    hr: 74,
    bp: "122/80",
    doctor: "Dr. Elena Rostova",
    status: "Chiqarilgan",
    lastCheck: "Kecha 17:00",
    notes: "Bo'yin umurtqasi churrasi bo'yicha reabilitatsiya muvaffaqiyatli yakunlandi."
  }
];

const DOCTORS = [
  {
    id: 1,
    name: "Dr. David Chen, MD, PhD",
    dept: "cardio",
    deptName: "Kardiologiya",
    title: "Yetakchi Kardiolog-Xirurg",
    exp: "18 yil tajriba",
    rating: "4.9",
    reviews: 428,
    image: "assets/images/doctor-cardiologist.jpg",
    availableToday: "15:30",
    room: "304-B xona (3-qavat)"
  },
  {
    id: 2,
    name: "Dr. Elena Rostova, MD",
    dept: "neuro",
    deptName: "Neyroxirurgiya",
    title: "Katta Neyrojarroh & MRT Eksperti",
    exp: "15 yil tajriba",
    rating: "4.95",
    reviews: 390,
    image: "assets/images/doctor-neurologist.jpg",
    availableToday: "16:15",
    room: "412-A xona (4-qavat)"
  },
  {
    id: 3,
    name: "Dr. Sarah Jenkins, MD",
    dept: "pediatric",
    deptName: "Pediatriya",
    title: "Bolalar Salomatligi & Neonatolog",
    exp: "12 yil tajriba",
    rating: "4.88",
    reviews: 512,
    image: "assets/images/hero-doctor.jpg",
    availableToday: "Bugun 14:00",
    room: "108-C xona (1-qavat)"
  },
  {
    id: 4,
    name: "Dr. Aziz Rahimov, MD",
    dept: "ortho",
    deptName: "Ortopediya",
    title: "Sport Travmatologi & Bo'g'im Jarrohi",
    exp: "14 yil tajriba",
    rating: "4.92",
    reviews: 340,
    image: "assets/images/doctor-cardiologist.jpg",
    availableToday: "Ertaga 10:00",
    room: "210-B xona (2-qavat)"
  }
];

// Available Consultation Time Slots
const TIME_SLOTS = [
  { time: "09:00", available: true },
  { time: "10:15", available: true },
  { time: "11:30", available: false },
  { time: "14:00", available: true },
  { time: "15:30", available: true },
  { time: "16:45", available: true },
  { time: "17:30", available: true },
  { time: "18:15", available: false }
];

// ============================================================================
// APPLICATION CORE OBJECT
// ============================================================================
const App = {
  patients: [...INITIAL_PATIENTS],
  currentFilter: 'all',
  currentLang: 'uz',
  currentTheme: 'light',
  
  // ECG Animation State
  ecgState: {
    rate: 72,
    mode: 'normal',
    audioEnabled: false,
    audioCtx: null
  },

  // Telehealth Call Timer State
  callTimer: null,
  callSeconds: 165,
  isMicMuted: false,
  isCamOff: false,

  // Selected Booking Wizard State
  bookingData: {
    step: 1,
    dept: 'cardio',
    doctorId: 1,
    format: 'clinic',
    date: '',
    timeSlot: '15:30',
    patientName: '',
    phone: '',
    gender: 'Erkak',
    notes: ''
  },

  // --------------------------------------------------------------------------
  // INIT METHOD
  // --------------------------------------------------------------------------
  init() {
    this.initTheme();
    this.initLang();
    this.initClock();
    this.renderPatientsTable();
    this.renderDoctorsGrid('all');
    this.initBookingDoctorSelect();
    this.initEcgCanvases();
    this.initBmiCalculator();
    this.initTriageEngine();
    this.initEventListeners();
    console.log("Aura Health OS initialized successfully.");
  },

  // --------------------------------------------------------------------------
  // THEME & LANGUAGE CONTROLLERS
  // --------------------------------------------------------------------------
  initTheme() {
    const savedTheme = localStorage.getItem('aura_theme') || 
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    this.setTheme(savedTheme);
  },

  setTheme(theme) {
    this.currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('aura_theme', theme);
  },

  toggleTheme() {
    const nextTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    this.setTheme(nextTheme);
    this.notify(`Rejim almashtirildi: ${nextTheme === 'dark' ? 'Tungi (Surgeon Dark)' : 'Kunduzgi (Clinical Light)'}`);
  },

  initLang() {
    const savedLang = localStorage.getItem('aura_lang') || 'uz';
    this.setLang(savedLang);
  },

  setLang(lang) {
    if (!I18N[lang]) return;
    this.currentLang = lang;
    localStorage.setItem('aura_lang', lang);

    const data = I18N[lang];
    const flagMap = { uz: '🇺🇿', en: '🇬🇧', ru: '🇷🇺' };
    
    document.getElementById('currentFlag').textContent = flagMap[lang];
    document.getElementById('currentLangCode').textContent = lang.toUpperCase();
    
    // Update translatable hero texts
    document.getElementById('heroTitle').innerHTML = data.heroTitle;
    document.getElementById('heroSubtitle').textContent = data.heroSubtitle;
    document.getElementById('heroBadgeText').textContent = data.heroBadge;
    document.getElementById('statAccuracyLbl').textContent = data.statAccuracyLbl;
    document.getElementById('statSurgeriesLbl').textContent = data.statSurgeriesLbl;
    document.getElementById('statDoctorsLbl').textContent = data.statDoctorsLbl;
    document.getElementById('btnTextFindDoctor').textContent = data.btnFindDoctor;
    document.getElementById('btnTextNewPatient').textContent = data.btnNewPatient;
    document.getElementById('btnTextBooking').textContent = data.btnBooking;
    document.getElementById('tickerWaitLabel').textContent = data.erWaitText;
    document.getElementById('tickerIcuLabel').textContent = data.icuBedsText;
    document.getElementById('tickerAmbulanceLabel').textContent = data.ambulanceText;

    // Highlight active in dropdown
    document.querySelectorAll('.dropdown-item').forEach(el => {
      el.classList.toggle('active', el.dataset.lang === lang);
    });
  },

  // --------------------------------------------------------------------------
  // LIVE CLOCK & TELEMETRY TICKER
  // --------------------------------------------------------------------------
  initClock() {
    const updateTime = () => {
      const now = new Date();
      const pad = (n) => String(n).padStart(2, '0');
      const timeStr = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
      const clockEl = document.getElementById('liveClockDisplay');
      if (clockEl) clockEl.textContent = timeStr;
    };
    updateTime();
    setInterval(updateTime, 1000);

    // Subtle random fluctuation for realistic clinic operations
    setInterval(() => {
      const waitMinutes = 6 + Math.floor(Math.random() * 5);
      const erWaitEl = document.getElementById('erWaitTime');
      if (erWaitEl) erWaitEl.textContent = `${waitMinutes} daqiqa`;

      const bpmVal = 70 + Math.floor(Math.random() * 8);
      const hudBpm = document.getElementById('hudHeartRate');
      if (hudBpm) hudBpm.textContent = bpmVal;
    }, 7000);
  },

  // --------------------------------------------------------------------------
  // PATIENT EHR TABLE RENDERING & FILTERING
  // --------------------------------------------------------------------------
  renderPatientsTable() {
    const tbody = document.getElementById('patientsTableBody');
    if (!tbody) return;

    const searchTerm = (document.getElementById('patientSearchInput')?.value || '').toLowerCase();
    
    const filtered = this.patients.filter(p => {
      const matchesFilter = this.currentFilter === 'all' || p.triage === this.currentFilter;
      const matchesSearch = p.name.toLowerCase().includes(searchTerm) ||
                            p.id.toLowerCase().includes(searchTerm) ||
                            p.dept.toLowerCase().includes(searchTerm);
      return matchesFilter && matchesSearch;
    });

    // Update Counts
    document.getElementById('countAll').textContent = this.patients.length;
    document.getElementById('countCritical').textContent = this.patients.filter(p => p.triage === 'critical').length;
    document.getElementById('countUrgent').textContent = this.patients.filter(p => p.triage === 'urgent').length;
    document.getElementById('countStable').textContent = this.patients.filter(p => p.triage === 'stable').length;

    if (filtered.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="8" style="text-align: center; padding: 2.5rem; color: var(--text-muted);">
            Kriteriyaga mos bemor topilmadi.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = filtered.map(p => {
      const triageBadgeMap = {
        critical: `<span class="triage-badge triage-red">🔴 Kritik</span>`,
        urgent: `<span class="triage-badge triage-yellow">🟡 Shoshilinch</span>`,
        stable: `<span class="triage-badge triage-green">🟢 Barqaror</span>`
      };

      return `
        <tr>
          <td>
            <div class="patient-cell">
              <span class="p-name">${p.name}</span>
              <span class="p-id">${p.id}</span>
            </div>
          </td>
          <td>${p.age} yosh / ${p.gender}</td>
          <td><strong>${p.dept}</strong> <span class="text-muted">(${p.room})</span></td>
          <td>${triageBadgeMap[p.triage] || p.triage}</td>
          <td class="vitals-pill-cell">
            <span style="color: ${p.hr > 100 ? '#ef4444' : '#0d9488'}; font-weight:700;">${p.hr} bpm</span> | ${p.bp}
          </td>
          <td>${p.doctor}</td>
          <td><span class="badge-status-normal">${p.status}</span></td>
          <td>
            <div class="action-btns-cell">
              <button class="btn-table-action" onclick="App.openPatientDetail('${p.id}')" title="Karta">📋 Karta</button>
              <button class="btn-table-action" onclick="App.dischargePatient('${p.id}')" title="Chiqarish">🚪 Chiqarish</button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  },

  dischargePatient(id) {
    const p = this.patients.find(item => item.id === id);
    if (!p) return;
    p.status = "Chiqarilgan";
    p.triage = "stable";
    this.renderPatientsTable();
    this.notify(`Bemor ${p.name} muvaffaqiyatli chiqarildi.`);
  },

  openPatientDetail(id) {
    const p = this.patients.find(item => item.id === id);
    if (!p) return;

    const modalBody = document.getElementById('patientDetailBody');
    modalBody.innerHTML = `
      <div style="display: flex; gap: 1rem; align-items: center; margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-medium);">
        <div style="width: 50px; height: 50px; border-radius: 50%; background: #0284c7; color: white; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; font-weight: 800;">
          ${p.name.charAt(0)}
        </div>
        <div>
          <h4 style="font-size: 1.25rem; font-weight: 800; margin: 0;">${p.name}</h4>
          <span style="font-family: var(--font-mono); font-size: 0.8125rem; color: var(--text-muted);">${p.id} • ${p.age} yosh • ${p.gender}</span>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.25rem;">
        <div><span class="text-muted" style="font-size: 0.75rem;">Bo'lim & Palata:</span><br><strong>${p.dept} (${p.room})</strong></div>
        <div><span class="text-muted" style="font-size: 0.75rem;">Mas'ul Shifokor:</span><br><strong>${p.doctor}</strong></div>
        <div><span class="text-muted" style="font-size: 0.75rem;">Yurak urishi (HR):</span><br><strong style="font-family: var(--font-mono);">${p.hr} BPM</strong></div>
        <div><span class="text-muted" style="font-size: 0.75rem;">Qon bosimi (BP):</span><br><strong style="font-family: var(--font-mono);">${p.bp} mmHg</strong></div>
      </div>

      <div style="background-color: var(--bg-secondary); padding: 1rem; border-radius: var(--radius-sm); margin-bottom: 1rem;">
        <span style="font-size: 0.75rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Klinik Tashxis & Tavsiyalar:</span>
        <p style="margin-top: 0.4rem; font-size: 0.875rem;">${p.notes}</p>
      </div>

      <div style="font-size: 0.75rem; color: var(--text-light);">
        Oxirgi telemetriya tekshiruvi: ${p.lastCheck} • Elektron imzo tasdiqlangan
      </div>
    `;

    document.getElementById('patientDetailModal').classList.add('show');
  },

  closePatientDetailModal() {
    document.getElementById('patientDetailModal').classList.remove('show');
  },

  // --------------------------------------------------------------------------
  // ADD NEW PATIENT MODAL
  // --------------------------------------------------------------------------
  openNewPatientModal() {
    document.getElementById('newPatientModal').classList.add('show');
  },

  closeNewPatientModal() {
    document.getElementById('newPatientModal').classList.remove('show');
  },

  handleNewPatientSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('npFullName').value.trim();
    const age = parseInt(document.getElementById('npAge').value, 10);
    const gender = document.getElementById('npGender').value;
    const dept = document.getElementById('npDept').value;
    const triage = document.getElementById('npTriage').value;
    const doctor = document.getElementById('npDoctor').value;
    const bp = document.getElementById('npBp').value.trim() || "120/80";
    const hr = parseInt(document.getElementById('npHr').value, 10) || 75;

    const newId = `PT-${Math.floor(1000 + Math.random() * 9000)}`;

    this.patients.unshift({
      id: newId,
      name,
      age,
      gender,
      dept,
      room: "Palata 105",
      triage,
      hr,
      bp,
      doctor,
      status: "Statsionar",
      lastCheck: "Hozirgina",
      notes: "Birlamchi qabul va umumiy tahlillar o'tkazildi."
    });

    this.renderPatientsTable();
    this.closeNewPatientModal();
    this.notify(`Yangi bemor ${name} (${newId}) muvaffaqiyatli kiritildi!`);
    document.getElementById('newPatientForm').reset();
  },

  // --------------------------------------------------------------------------
  // DOCTORS DIRECTORY RENDERING
  // --------------------------------------------------------------------------
  renderDoctorsGrid(deptFilter) {
    const grid = document.getElementById('doctorsGrid');
    if (!grid) return;

    const filtered = deptFilter === 'all' 
      ? DOCTORS 
      : DOCTORS.filter(d => d.dept === deptFilter);

    grid.innerHTML = filtered.map(d => `
      <div class="doctor-card">
        <div class="doc-img-wrap">
          <img src="${d.image}" alt="${d.name}" class="doc-img" loading="lazy">
          <span class="doc-badge-dept">${d.deptName}</span>
          <span class="doc-rating-pill">★ ${d.rating}</span>
        </div>
        <div class="doc-card-body">
          <h3 class="doc-name">${d.name}</h3>
          <span class="doc-title">${d.title}</span>
          
          <div class="doc-meta-row">
            <span class="doc-meta-item">Tajriba: <strong>${d.exp}</strong></span>
            <span class="doc-meta-item">Sharhlar: <strong>${d.reviews}+</strong></span>
          </div>

          <div class="doc-slot-info">
            <svg viewBox="0 0 16 16" fill="currentColor" style="width:14px; height:14px;"><path d="M8 3.5a.5.5 0 00-1 0V9a.5.5 0 00.252.434l3.5 2a.5.5 0 00.496-.868L8 8.71V3.5z"/><path d="M8 16A8 8 0 108 0a8 8 0 000 16zm7-8A7 7 0 111 8a7 7 0 0114 0z"/></svg>
            <span>Qabul: ${d.availableToday}</span>
          </div>

          <button class="btn btn-primary btn-sm btn-book-doc" onclick="App.openBookingForDoctor(${d.id})">
            Qabulga Yozilish
          </button>
        </div>
      </div>
    `).join('');
  },

  // --------------------------------------------------------------------------
  // APPOINTMENT BOOKING WIZARD & PASS GENERATION
  // --------------------------------------------------------------------------
  initBookingDoctorSelect() {
    const select = document.getElementById('bookingDoctorSelect');
    if (!select) return;

    select.innerHTML = DOCTORS.map(d => `
      <option value="${d.id}">${d.name} (${d.deptName})</option>
    `).join('');

    // Pre-fill today's date in quick date picker
    const today = new Date().toISOString().split('T')[0];
    const quickDate = document.getElementById('quickDateInput');
    const bookingDate = document.getElementById('bookingDatePicker');
    if (quickDate) quickDate.value = today;
    if (bookingDate) bookingDate.value = today;
    this.updateTimeSlots();
  },

  onBookingDeptChange(dept) {
    const select = document.getElementById('bookingDoctorSelect');
    const matched = DOCTORS.filter(d => d.dept === dept);
    select.innerHTML = (matched.length ? matched : DOCTORS).map(d => `
      <option value="${d.id}">${d.name} (${d.deptName})</option>
    `).join('');
  },

  openBookingModal() {
    this.goToBookingStep(1);
    document.getElementById('bookingTicketView').classList.add('hidden');
    document.getElementById('bookingWizardForm').classList.remove('hidden');
    document.getElementById('bookingModal').classList.add('show');
  },

  openBookingForDoctor(doctorId) {
    const doc = DOCTORS.find(d => d.id === doctorId);
    if (doc) {
      document.getElementById('bookingDeptSelect').value = doc.dept;
      this.onBookingDeptChange(doc.dept);
      document.getElementById('bookingDoctorSelect').value = doc.id;
    }
    this.openBookingModal();
  },

  closeBookingModal() {
    document.getElementById('bookingModal').classList.remove('show');
  },

  goToBookingStep(step) {
    this.bookingData.step = step;
    
    // Update step indicator
    for (let i = 1; i <= 3; i++) {
      const el = document.getElementById(`stepIndicator${i}`);
      const panel = document.getElementById(`stepPanel${i}`);
      if (el) el.classList.toggle('active', i === step);
      if (panel) panel.classList.toggle('hidden', i !== step);
    }
  },

  updateTimeSlots() {
    const container = document.getElementById('timeSlotsGrid');
    if (!container) return;

    container.innerHTML = TIME_SLOTS.map(slot => `
      <button type="button" class="time-slot-btn ${slot.time === this.bookingData.timeSlot ? 'active' : ''} ${!slot.available ? 'booked' : ''}" 
        ${!slot.available ? 'disabled' : ''} 
        onclick="App.selectTimeSlot('${slot.time}', this)">
        ${slot.time}
      </button>
    `).join('');
  },

  selectTimeSlot(time, btn) {
    this.bookingData.timeSlot = time;
    document.querySelectorAll('.time-slot-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('selectedTimeSlot').value = time;
  },

  handleBookingSubmit(e) {
    e.preventDefault();

    const doctorId = parseInt(document.getElementById('bookingDoctorSelect').value, 10);
    const doc = DOCTORS.find(d => d.id === doctorId) || DOCTORS[0];
    const patientName = document.getElementById('patientFullName').value.trim();
    const phone = document.getElementById('patientPhone').value.trim();
    const date = document.getElementById('bookingDatePicker').value || new Date().toISOString().split('T')[0];
    const visitFormat = document.querySelector('input[name="visitFormat"]:checked')?.value || 'clinic';

    const ticketCode = `MED-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    // Populate ticket preview
    document.getElementById('ticketCodeDisplay').textContent = ticketCode;
    document.getElementById('ticketPatientName').textContent = patientName;
    document.getElementById('ticketDoctorName').textContent = doc.name;
    document.getElementById('ticketDept').textContent = doc.deptName;
    document.getElementById('ticketDateTime').textContent = `${date}, soat ${this.bookingData.timeSlot}`;
    document.getElementById('ticketRoom').textContent = visitFormat === 'clinic' ? doc.room : "HD Video Havolasi (SMS orqali yuboriladi)";
    document.getElementById('ticketTypeTag').textContent = visitFormat === 'clinic' ? '🏥 Klinika Qabuli' : '💻 Telemeditsina';

    // Show ticket view
    document.getElementById('bookingWizardForm').classList.add('hidden');
    document.getElementById('bookingTicketView').classList.remove('hidden');

    this.notify(`Qabul muvaffaqiyatli band qilindi: ${ticketCode}`);
  },

  // --------------------------------------------------------------------------
  // AI SYMPTOM CHECKER & ALGORITHMIC TRIAGE
  // --------------------------------------------------------------------------
  initTriageEngine() {
    const chips = document.querySelectorAll('.symptom-chip');
    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        chip.classList.toggle('active');
        this.runTriageAnalysis();
      });
    });

    const addCustomBtn = document.getElementById('btnAddCustomSymptom');
    const customInput = document.getElementById('customSymptomText');
    if (addCustomBtn && customInput) {
      addCustomBtn.addEventListener('click', () => {
        const text = customInput.value.trim();
        if (!text) return;
        const container = document.getElementById('symptomChipsContainer');
        const newChip = document.createElement('button');
        newChip.className = 'symptom-chip active';
        newChip.dataset.symptom = 'custom';
        newChip.dataset.dept = 'general';
        newChip.dataset.urgency = 'moderate';
        newChip.innerHTML = `<span class="chip-icon">🩺</span> ${text}`;
        newChip.addEventListener('click', () => {
          newChip.classList.toggle('active');
          this.runTriageAnalysis();
        });
        container.appendChild(newChip);
        customInput.value = '';
        this.runTriageAnalysis();
      });
    }
  },

  runTriageAnalysis() {
    const activeChips = Array.from(document.querySelectorAll('.symptom-chip.active'));
    const badge = document.getElementById('triageUrgencyBadge');
    const title = document.getElementById('triageDiagnosisTitle');
    const rec = document.getElementById('triageRecommendation');
    const deptEl = document.getElementById('triageDeptTarget');
    const timeEl = document.getElementById('triageActionTime');
    const docEl = document.getElementById('triageDoctorTarget');
    const bookBtn = document.getElementById('btnTriageBook');

    if (activeChips.length === 0) {
      badge.className = 'triage-urgency-badge urgency-normal';
      badge.innerHTML = `<span class="indicator-pulse"></span><span>Birlamchi Tahlil Kutilmoqda</span>`;
      title.textContent = "Belgilarni tanlang";
      rec.textContent = "Yuqoridagi belgilardan bir yoki bir nechtasini tanlang. Bizning klinik AI routing algoritmi darhol mas'ul bo'lim va shifokorni tavsiya qiladi.";
      deptEl.textContent = "—";
      timeEl.textContent = "—";
      docEl.textContent = "—";
      bookBtn.disabled = true;
      return;
    }

    // Determine highest urgency
    const hasCritical = activeChips.some(c => c.dataset.urgency === 'critical');
    const hasUrgent = activeChips.some(c => c.dataset.urgency === 'urgent');

    let urgencyClass = 'urgency-routine';
    let urgencyLabel = '🟢 Rejali Konsultatsiya';
    let recTime = '3 kun ichida';

    if (hasCritical) {
      urgencyClass = 'urgency-critical';
      urgencyLabel = '🔴 Shoshilinch Reanimatsiya / Kritik Holat';
      recTime = 'Zudlik bilan (0-15 daqiqa)';
    } else if (hasUrgent) {
      urgencyClass = 'urgency-urgent';
      urgencyLabel = '🟡 Shoshilinch Triage Nazorati';
      recTime = 'Bugun (2 soat ichida)';
    } else {
      urgencyClass = 'urgency-moderate';
      urgencyLabel = "🔵 O'rtacha Og'irlikdagi Ko'rik";
      recTime = '24 soat ichida';
    }

    badge.className = `triage-urgency-badge ${urgencyClass}`;
    badge.innerHTML = `<span class="indicator-pulse"></span><span>${urgencyLabel}</span>`;

    // Department match
    const dominantDept = activeChips[0].dataset.dept;
    const deptNames = {
      cardio: "Kardiologiya & Yurak Qon-tomir",
      neuro: "Neyroxirurgiya & Miya Faoliyati",
      pediatric: "Pediatriya & Bolalar Kasalliklari",
      ortho: "Ortopediya & Travmatologiya",
      general: "Umumiy Terapiya"
    };

    const targetDeptName = deptNames[dominantDept] || "Ixtisoslashgan Tibbiy Bo'lim";
    const recommendedDoctor = DOCTORS.find(d => d.dept === dominantDept) || DOCTORS[0];

    title.textContent = `Tavsiya: ${targetDeptName} Konsultatsiyasi`;
    rec.textContent = `Kiritilgan ${activeChips.length} ta klinik belgi tahliliga ko'ra, sizga kechiktirmasdan ${targetDeptName} bo'limida chuqurlashtirilgan EKG / MRT ko'rigi zarur.`;
    
    deptEl.textContent = targetDeptName;
    timeEl.textContent = recTime;
    docEl.textContent = recommendedDoctor.name;
    bookBtn.disabled = false;

    this.bookingData.dept = dominantDept;
    this.bookingData.doctorId = recommendedDoctor.id;
  },

  bookFromTriage() {
    this.openBookingForDoctor(this.bookingData.doctorId);
  },

  // --------------------------------------------------------------------------
  // REAL-TIME CANVAS ECG MONITORS
  // --------------------------------------------------------------------------
  initEcgCanvases() {
    const mainCanvas = document.getElementById('mainEcgCanvas');
    const miniCanvas = document.getElementById('miniEcgCanvas');

    if (mainCanvas) this.startEcgAnimation(mainCanvas, 180, true);
    if (miniCanvas) this.startEcgAnimation(miniCanvas, 40, false);

    // ECG mode selectors
    document.querySelectorAll('.ecg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.ecg-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const rate = parseInt(btn.dataset.ecgRate, 10);
        this.ecgState.rate = rate;
        this.ecgState.mode = btn.dataset.ecgMode;
        
        const bpmEl = document.getElementById('ecgDisplayBpm');
        if (bpmEl) bpmEl.textContent = rate;

        const statusEl = document.getElementById('ecgStatusText');
        if (statusEl) {
          if (rate > 100) statusEl.textContent = "Ogohlantirish: Yuqori yurak urishi (Taxikardiya)";
          else if (rate < 60) statusEl.textContent = "Ko'rsatkich: Barqaror sportchi bradikardiyasi";
          else statusEl.textContent = "Qurilma ulangan: Sinus ritmi me'yorda";
        }
      });
    });

    const audioToggle = document.getElementById('ecgAudioToggle');
    if (audioToggle) {
      audioToggle.addEventListener('change', (e) => {
        this.ecgState.audioEnabled = e.target.checked;
        if (this.ecgState.audioEnabled && !this.ecgState.audioCtx) {
          try {
            window.AudioContext = window.AudioContext || window.webkitAudioContext;
            this.ecgState.audioCtx = new AudioContext();
          } catch (err) {
            console.warn("AudioContext not supported");
          }
        }
      });
    }
  },

  startEcgAnimation(canvas, height, isMain) {
    const ctx = canvas.getContext('2d');
    let x = 0;
    const speed = isMain ? 2.5 : 1.8;
    const centerY = height / 2;

    // Synthetic P-QRS-T Wave formula
    const getEcgY = (t) => {
      const cycle = t % 100;
      // P wave
      if (cycle >= 15 && cycle < 25) return centerY - Math.sin((cycle - 15) / 10 * Math.PI) * (height * 0.12);
      // Q wave
      if (cycle >= 35 && cycle < 38) return centerY + (height * 0.15);
      // R peak (tall spike)
      if (cycle >= 38 && cycle < 43) return centerY - (height * 0.42);
      // S wave
      if (cycle >= 43 && cycle < 47) return centerY + (height * 0.22);
      // T wave
      if (cycle >= 60 && cycle < 75) return centerY - Math.sin((cycle - 60) / 15 * Math.PI) * (height * 0.18);
      return centerY;
    };

    let step = 0;
    const animate = () => {
      const width = canvas.width;
      
      // Clear a small sweeping beam in front
      ctx.fillStyle = isMain ? '#090e18' : 'rgba(15, 23, 42, 0.9)';
      ctx.fillRect(x, 0, 16, height);

      const freqMultiplier = this.ecgState.rate / 72;
      step += freqMultiplier * (isMain ? 1.4 : 1.0);

      const y = getEcgY(step);

      // Heartbeat audio beep at R-peak
      if (isMain && this.ecgState.audioEnabled && Math.floor(step % 100) === 40) {
        this.playPulseBeep();
      }

      ctx.beginPath();
      ctx.strokeStyle = isMain ? '#38bdf8' : '#10b981';
      ctx.lineWidth = isMain ? 2.2 : 1.5;
      ctx.shadowColor = isMain ? '#0ea5e9' : '#10b981';
      ctx.shadowBlur = isMain ? 8 : 4;
      ctx.moveTo(x, y);
      ctx.lineTo(x + speed, y);
      ctx.stroke();

      x += speed;
      if (x >= width) {
        x = 0;
      }

      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  },

  playPulseBeep() {
    if (!this.ecgState.audioCtx) return;
    try {
      const osc = this.ecgState.audioCtx.createOscillator();
      const gain = this.ecgState.audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, this.ecgState.audioCtx.currentTime); // A5 high beep
      gain.gain.setValueAtTime(0.04, this.ecgState.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ecgState.audioCtx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(this.ecgState.audioCtx.destination);
      osc.start();
      osc.stop(this.ecgState.audioCtx.currentTime + 0.08);
    } catch (e) {
      // Audio autoplay policy fallback
    }
  },

  // --------------------------------------------------------------------------
  // WHO BMI & HEALTH RISK CALCULATOR
  // --------------------------------------------------------------------------
  initBmiCalculator() {
    const heightInput = document.getElementById('heightRange');
    const weightInput = document.getElementById('weightRange');
    if (!heightInput || !weightInput) return;

    const calculate = () => {
      const hCm = parseFloat(heightInput.value);
      const wKg = parseFloat(weightInput.value);

      document.getElementById('heightValDisplay').textContent = hCm;
      document.getElementById('weightValDisplay').textContent = wKg;

      const hM = hCm / 100;
      const bmi = (wKg / (hM * hM)).toFixed(1);
      document.getElementById('bmiScoreDisplay').textContent = bmi;

      const pill = document.getElementById('bmiStatusPill');
      const needle = document.getElementById('bmiNeedleIndicator');
      const advice = document.getElementById('bmiAdviceText');

      let pct = 50;
      if (bmi < 18.5) {
        pill.className = "score-status-pill pill-warning";
        pill.textContent = "Kam vazn (Underweight)";
        pct = Math.max(5, (bmi / 18.5) * 20);
        advice.textContent = "Sizda tana vazni yetishmovchiligi mavjud. Ratsionga oqsillar va foydali uglevodlar kiritish bo'yicha dietolog tavsiyasi zarur.";
      } else if (bmi <= 24.9) {
        pill.className = "score-status-pill pill-success";
        pill.textContent = "Normal Sog'lom Vazn";
        pct = 20 + ((bmi - 18.5) / 6.4) * 35;
        advice.textContent = "Ajoyib natija! Sizning ko'rsatkichingiz me'yorda. Yurak-qon tomir tizimi xavfi past darajada. Sog'lom turmush tarzini davom ettiring.";
      } else if (bmi <= 29.9) {
        pill.className = "score-status-pill pill-warning";
        pill.textContent = "Ortiqcha vazn (Overweight)";
        pct = 55 + ((bmi - 25) / 4.9) * 25;
        advice.textContent = "Yengil ortiqcha vazn aniqlandi. Jismoniy faollikni oshirish va qon bosimi hamda xolesterinni nazorat qilish tavsiya etiladi.";
      } else {
        pill.className = "score-status-pill pill-danger";
        pill.textContent = "Semizlik (Obesity)";
        pct = Math.min(96, 80 + ((bmi - 30) / 15) * 16);
        advice.textContent = "I darajali semizlik holati. Qandli diabet va gipertoniya xavfini kamaytirish uchun kardiolog va endokrinolog ko'rigi zarur.";
      }

      needle.style.left = `${pct}%`;
    };

    heightInput.addEventListener('input', calculate);
    weightInput.addEventListener('input', calculate);
    calculate();
  },

  // --------------------------------------------------------------------------
  // TELEHEALTH HD CALL SIMULATOR
  // --------------------------------------------------------------------------
  startTelehealthDemo() {
    document.getElementById('telehealthModal').classList.add('show');
    this.callSeconds = 165;
    this.startCallTimer();
    this.notify("HD Telemeditsina sessiyasiga ulandi.");
  },

  closeTelehealthModal() {
    document.getElementById('telehealthModal').classList.remove('show');
    if (this.callTimer) clearInterval(this.callTimer);
  },

  startCallTimer() {
    if (this.callTimer) clearInterval(this.callTimer);
    const timerEl = document.getElementById('callDurationTimer');
    this.callTimer = setInterval(() => {
      this.callSeconds++;
      const mins = String(Math.floor(this.callSeconds / 60)).padStart(2, '0');
      const secs = String(this.callSeconds % 60).padStart(2, '0');
      if (timerEl) timerEl.textContent = `00:${mins}:${secs}`;
    }, 1000);
  },

  toggleCallMic() {
    this.isMicMuted = !this.isMicMuted;
    const btn = document.getElementById('btnToggleMic');
    btn.textContent = this.isMicMuted ? '🔇' : '🎤';
    btn.style.backgroundColor = this.isMicMuted ? '#ef4444' : '';
    this.notify(this.isMicMuted ? "Mikrofon o'chirildi" : "Mikrofon yoqildi");
  },

  toggleCallCam() {
    this.isCamOff = !this.isCamOff;
    const btn = document.getElementById('btnToggleCam');
    btn.textContent = this.isCamOff ? '🚫' : '📹';
    btn.style.backgroundColor = this.isCamOff ? '#ef4444' : '';
    this.notify(this.isCamOff ? "Kamera o'chirildi" : "Kamera yoqildi");
  },

  downloadRxPdf() {
    this.notify("Elektron retsept (E-Rx PDF) yuklab olindi.");
  },

  // --------------------------------------------------------------------------
  // TOAST NOTIFICATIONS
  // --------------------------------------------------------------------------
  notify(msg, icon = '🩺', duration = 3500) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span class="toast-icon">${icon}</span><span>${msg}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  },

  // --------------------------------------------------------------------------
  // EVENT LISTENERS BINDING
  // --------------------------------------------------------------------------
  initEventListeners() {
    // Theme toggle
    document.getElementById('themeToggle')?.addEventListener('click', () => this.toggleTheme());

    // Language dropdown
    const langBtn = document.getElementById('langBtn');
    const langMenu = document.getElementById('langMenu');
    langBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      langMenu.classList.toggle('show');
    });
    document.addEventListener('click', () => langMenu?.classList.remove('show'));

    document.querySelectorAll('.dropdown-item').forEach(item => {
      item.addEventListener('click', () => {
        this.setLang(item.dataset.lang);
        langMenu.classList.remove('show');
      });
    });

    // Mobile nav toggle
    document.getElementById('mobileToggle')?.addEventListener('click', () => {
      document.getElementById('navLinks')?.classList.toggle('mobile-open');
    });

    // Patient search input
    document.getElementById('patientSearchInput')?.addEventListener('input', () => {
      this.renderPatientsTable();
    });

    // Patient triage filter pills
    document.querySelectorAll('#triageFilterGroup .pill-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#triageFilterGroup .pill-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.currentFilter = btn.dataset.filter;
        this.renderPatientsTable();
      });
    });

    // Department doctor filter pills
    document.querySelectorAll('#deptFilterGroup .dept-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#deptFilterGroup .dept-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.renderDoctorsGrid(btn.dataset.dept);
      });
    });

    // Quick booking hero buttons
    document.getElementById('btnQuickSearch')?.addEventListener('click', () => {
      const dept = document.getElementById('quickDeptSelect')?.value || 'cardio';
      document.getElementById('bookingDeptSelect').value = dept;
      this.onBookingDeptChange(dept);
      this.openBookingModal();
    });

    document.getElementById('btnOpenBookingModal')?.addEventListener('click', () => this.openBookingModal());
    document.getElementById('btnOpenNewPatient')?.addEventListener('click', () => this.openNewPatientModal());

    // Close modals on backdrop click
    document.querySelectorAll('.modal-backdrop').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.classList.remove('show');
        }
      });
    });
  }
};

// Start application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
