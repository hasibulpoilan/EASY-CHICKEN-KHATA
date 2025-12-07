/* Chicken Shop Daily Accounting - updated script.js
   Added: chicken type, unitPrice, presets, phone, payment method, notes, summary per type
*/

const STORAGE_KEY = 'chicken_shop_entries_v2';
const LANG_KEY = 'chicken_shop_lang_v1';


const DICT = {
  en: {
    app_title: 'Ruhul Amin Chicken Shop Daily Accounting',
    lang_label: 'Language',
    export_csv: 'Export CSV',
    label_name: 'Customer Name',
    label_phone: 'Phone',
    label_type: 'Type',
    label_chicken: 'Number of Chickens',
    label_unit: 'Unit Price',
    label_total: 'Total Price',
    label_paid: 'Paid Amount',
    label_due: 'Due Amount',
    label_date: 'Date',
    label_notes: 'Notes',
    label_payment: 'Payment Method',
    ph_name: 'e.g. Mr. Rahim',
    ph_phone: '+91 0000000000',
    ph_chicken: 'e.g. 3',
    ph_total: 'e.g. ',
    ph_paid: 'e.g.',
    btn_add: 'Add Entry',
    btn_cancel: 'Cancel Edit',
    summary_today: "Today's Summary",
    sum_chickens: 'Chickens Sold',
    sum_paid: 'Money Received',
    sum_due: 'Remaining Dues',
    filter_label: 'Filter Date',
    btn_today: 'Today',
    th_date: 'Date',
    th_name: 'Customer',
    th_chick: 'Chickens',
    th_unit: 'Unit Price',
    th_total: 'Total',
    th_paid: 'Paid',
    th_due: 'Due',
    th_payment: 'Payment',
    th_notes: 'Notes',
    th_actions: 'Actions',
    no_entries: 'No entries for selected date.',
    footer_text: '@Hasibul. Made with ❤️ for shop owners • Data stored locally on this device',
    footer_text_small: 'Fast • Local • Private',
    edit: 'Edit',
    del: 'Delete',
    confirm_delete: 'Are you sure you want to delete this entry?',
    saved: 'Saved',
    updated: 'Updated',
    opt_whole: 'Whole',
    opt_cut: 'Cut'
  },
  bn: {
    app_title: 'রুহুল আমিন চিকেন শপ দৈনিক হিসাব',
    lang_label: 'ভাষা',
    export_csv: 'CSV এক্সপোর্ট',
    label_name: 'কাস্টমারের নাম',
    label_phone: 'ফোন',
    label_type: 'গোটা / কাটা',
    label_chicken: 'চিকেন সংখ্যা',
    label_unit: 'প্রতি কেজি মূল্য',
    label_total: 'মোট মূল্য',
    label_paid: 'পরিশোধ',
    label_due: 'বাকি',
    label_date: 'তারিখ',
    label_notes: 'নোটস',
    label_payment: 'টাকা দাওয়ার পদ্ধতি',
    ph_name: 'উদাহরণ: জনাব রহমান',
    ph_phone: '+91 0000000000',
    ph_chicken: 'উদাহরণ: ৩',
    ph_total: 'উদাহরণ: ',
    ph_paid: 'উদাহরণ: ',
    btn_add: 'যোগ করুন',
    btn_cancel: 'এডিট বাতিল',
    summary_today: 'আজকের বিক্রি',
    sum_chickens: 'বিক্রিত মুরগি',
    sum_paid: 'প্রাপ্ত অর্থ',
    sum_due: 'বাকি অর্থ',
    filter_label: 'তারিখ ফিল্টার',
    btn_today: 'আজ',
    th_date: 'তারিখ',
    th_name: 'কাস্টমার',
    th_chick: 'মুরগি',
    th_unit: 'প্রতি ইউনিট',
    th_total: 'মোট',
    th_paid: 'পরিশোধ',
    th_due: 'বাকি',
    th_payment: 'পেমেন্ট',
    th_notes: 'নোটস',
    th_actions: 'কর্ম',
    no_entries: 'নির্বাচিত তারিখের জন্য কোন এন্ট্রি নেই।',
    footer_text: 'দোকানির জন্য তৈরি • ডেটা এই ডিভাইসে লোকালি সংরক্ষিত',
    footer_text_small: 'দ্রুত • লোকাল • প্রাইভেট',
    edit: 'কিচু চেঞ্জ করবে',
    del: 'মুছুন',
    confirm_delete: 'আপনি কি এই এন্ট্রি মুছতে চান?',
    saved: 'সেইভ করা হয়েছে',
    updated: 'হালনাগাদ হয়েছে',
    opt_whole: 'গোটা',
    opt_cut: 'কাটা'
  },
  hi: {
    app_title: 'रुहुल अमीन चिकन शॉप दैनिक हिसाब',
    lang_label: 'भाषा',
    export_csv: 'CSV एक्सपोर्ट',
    label_name: 'ग्राहक का नाम',
    label_phone: 'फोन',
    label_type: 'प्रकार',
    label_chicken: 'मुर्गियों की संख्या',
    label_unit: 'यूनिट मूल्य',
    label_total: 'कुल मूल्य',
    label_paid: 'भुगतान किया',
    label_due: 'बकाया',
    label_date: 'तारीख',
    label_notes: 'नोट्स',
    label_payment: 'भुगतान विधि',
    ph_name: 'उदाहरण: श्री शर्मा',
    ph_phone: '+91 0000000000',
    ph_chicken: 'उदाहरण: 3',
    ph_total: 'उदाहरण: 300.00',
    ph_paid: 'उदाहरण: 100.00',
    btn_add: 'एंट्री जोड़ें',
    btn_cancel: 'एडिट रद्द करें',
    summary_today: 'आज का सार',
    sum_chickens: 'बेची गई मुर्गियाँ',
    sum_paid: 'प्राप्त राशि',
    sum_due: 'बकाया राशि',
    filter_label: 'तारीख फ़िल्टर',
    btn_today: 'आज',
    th_date: 'तारीख',
    th_name: 'ग्राहक',
    th_chick: 'मुर्गियाँ',
    th_unit: 'यूनिट',
    th_total: 'कुल',
    th_paid: 'भुगतान',
    th_due: 'बकाया',
    th_payment: 'भुगतान',
    th_notes: 'नोट्स',
    th_actions: 'क्रियाएं',
    no_entries: 'चयनित तारीख के लिए कोई एंट्री नहीं।',
    footer_text: 'दुकानदारों के लिए बनाया गया • डेटा लोकल डिवाइस पर सुरक्षित है',
    footer_text_small: 'फास्ट • लोकल • प्राइवेट',
    edit: 'संपादित',
    del: 'हटाएँ',
    confirm_delete: 'क्या आप वाकई इस एंट्री को हटाना चाहते हैं?',
    saved: 'सहेजा गया',
    updated: 'अपडेट किया गया',
    opt_whole: 'पूरा',
    opt_cut: 'कटा हुआ'
  }
};

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

function formatDateToISO(date = new Date()){
  const d = new Date(date);
  const y = d.getFullYear();
  const m = String(d.getMonth()+1).padStart(2,'0');
  const day = String(d.getDate()).padStart(2,'0');
  return `${y}-${m}-${day}`;
}
function currency(val){ return Number(val || 0).toFixed(2); }

function loadEntries(){
  try { const raw = localStorage.getItem(STORAGE_KEY); return raw ? JSON.parse(raw) : []; }
  catch(e){ console.error('loadEntries failed', e); return []; }
}
function saveEntries(entries){ localStorage.setItem(STORAGE_KEY, JSON.stringify(entries)); }

let entries = loadEntries();
let editingId = null;
let currentLang = localStorage.getItem(LANG_KEY) || 'bn';

/* DOM */
const form = $('#entryForm');
const customerName = $('#customerName');
const customerPhone = $('#customerPhone');
const chickenType = $('#chickenType');
const chickenCount = $('#chickenCount');
const unitPrice = $('#unitPrice');
const totalPrice = $('#totalPrice');
const paymentMethod = $('#paymentMethod');
const paidAmount = $('#paidAmount');
const dueAmount = $('#dueAmount');
const notes = $('#notes');
const entryDate = $('#entryDate');

const entriesBody = $('#entriesBody');
const emptyNotice = $('#emptyNotice');

const sumChickens = $('#sumChickens');
const sumPaid = $('#sumPaid');
const sumDue = $('#sumDue');
const sumWhole = $('#sumWhole');
const sumCut = $('#sumCut');

const filterDate = $('#filterDate');
const todayBtn = $('#todayBtn');
const exportBtn = $('#exportBtn');
const langSelect = $('#langSelect');
const saveBtn = $('#saveBtn');
const cancelEditBtn = $('#cancelEditBtn');

/* i18n */
function translatePage(lang){
  const dict = DICT[lang] || DICT['en'];
  $$('[data-i18n]').forEach(el=>{
    const k = el.getAttribute('data-i18n');
    if (dict[k]) el.textContent = dict[k];
  });
  $$('[data-i18n-placeholder]').forEach(el=>{
    const k = el.getAttribute('data-i18n-placeholder');
    if (dict[k]) el.placeholder = dict[k];
  });
  // options for type
  $$('#chickenType option').forEach(opt=>{
    const code = opt.value === 'whole' ? 'opt_whole' : 'opt_cut';
    opt.textContent = dict[code] || opt.textContent;
  });
  langSelect.value = lang;
  currentLang = lang;
  localStorage.setItem(LANG_KEY, lang);
}

/* Entry object */
function createEntryObject({ name, phone, type, chickens, unit, total, paid, date, payment, notes }){
  return {
    id: 'e_' + Date.now() + '_' + Math.floor(Math.random()*9999),
    name: name.trim(),
    phone: phone ? phone.trim() : '',
    type,
    chickens: Number(chickens),
    unitPrice: Number(unit),
    total: Number(total),
    paid: Number(paid),
    due: Number(Math.max(0, Number(total) - Number(paid))),
    payment,
    notes: notes ? notes.trim() : '',
    date
  };
}

/* CRUD */
function addEntry(e){ entries.push(e); saveEntries(entries); refreshUI(); }
function updateEntry(id, newData){
  const idx = entries.findIndex(x=>x.id===id);
  if (idx>-1){
    entries[idx] = { ...entries[idx], ...newData };
    entries[idx].due = Number(Math.max(0, entries[idx].total - entries[idx].paid).toFixed(2));
    saveEntries(entries); refreshUI();
  }
}
function deleteEntry(id){
  entries = entries.filter(e=>e.id!==id);
  saveEntries(entries);
  refreshUI();
}

/* Render */
function escapeHtml(s){ if(!s) return ''; return String(s).replace(/[&<>"']/g, (m)=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m])); }

function renderTableForDate(dateStr){
  entriesBody.innerHTML = '';
  const rows = entries.filter(e => e.date === dateStr).sort((a,b)=> b.id.localeCompare(a.id));
  if (rows.length === 0) emptyNotice.classList.remove('hidden'); else emptyNotice.classList.add('hidden');

  rows.forEach(e=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${e.date}</td>
      <td>${escapeHtml(e.name)}</td>
      <td>${escapeHtml(e.phone)}</td>
      <td>${e.chickens}</td>
      <td>${escapeHtml(e.type)}</td>
      <td>${currency(e.unitPrice)}</td>
      <td>${currency(e.total)}</td>
      <td>${currency(e.paid)}</td>
      <td>${currency(e.due)}</td>
      <td>${escapeHtml(e.payment)}</td>
      <td title="${escapeHtml(e.notes)}">${escapeHtml(e.notes || '')}</td>
      <td class="actions">
        <button class="btn small edit" data-id="${e.id}">${DICT[currentLang].edit}</button>
        <button class="btn small" data-id="${e.id}" data-action="delete">${DICT[currentLang].del}</button>
      </td>
    `;
    entriesBody.appendChild(tr);
  });

  // handlers
  $$('.edit').forEach(btn=>btn.addEventListener('click', onEditClick));
  $$('button[data-action="delete"]').forEach(btn=>btn.addEventListener('click', onDeleteClick));
}

function renderSummaryForDate(dateStr){
  const rows = entries.filter(e=> e.date === dateStr);
  const totalChickens = rows.reduce((s,r)=> s + Number(r.chickens), 0);
  const totalPaid = rows.reduce((s,r)=> s + Number(r.paid), 0);
  const totalDue = rows.reduce((s,r)=> s + Number(r.due), 0);
  const wholeCount = rows.filter(r=> r.type==='whole').reduce((s,r)=> s + Number(r.chickens), 0);
  const cutCount = rows.filter(r=> r.type==='cut').reduce((s,r)=> s + Number(r.chickens), 0);

  sumChickens.textContent = totalChickens;
  sumPaid.textContent = currency(totalPaid);
  sumDue.textContent = currency(totalDue);
  sumWhole.textContent = `W: ${wholeCount}`;
  sumCut.textContent = `C: ${cutCount}`;
}

/* Form calc */
function calculateTotalFromUnit(){
  const cnt = Number(chickenCount.value) || 0;
  const unit = Number(unitPrice.value) || 0;
  const tot = Number(cnt * unit);
  // if user hasn't edited total manually recently we auto-set; keep simple: always update total when unit changes
  totalPrice.value = currency(tot);
  calculateDue();
}
function calculateDue(){
  const total = Number(totalPrice.value) || 0;
  const paid = Number(paidAmount.value) || 0;
  const due = Math.max(0, total - paid);
  dueAmount.value = currency(due);
}

/* Handlers */
function onFormSubmit(e){
  e.preventDefault();
  const name = customerName.value;
  if (!name){ alert(DICT[currentLang].label_name + ' is required'); return; }
  const phone = customerPhone.value;
  const type = chickenType.value;
  const chickens = Number(chickenCount.value) || 0;
  const unit = Number(unitPrice.value) || 0;
  const total = Number(totalPrice.value) || Number((chickens * unit).toFixed(2));
  const paid = Number(paidAmount.value) || 0;
  const payment = paymentMethod.value;
  const note = notes.value;
  const date = entryDate.value || formatDateToISO();

  if (editingId){
    updateEntry(editingId, { name, phone, type, chickens, unitPrice:unit, total, paid, payment, notes: note, date });
    editingId = null;
    saveBtn.textContent = DICT[currentLang].btn_add;
    cancelEditBtn.classList.add('hidden');
  } else {
    const newEntry = createEntryObject({
      name, phone, type, chickens, unit, total, paid, payment, notes: note, date
    });
    addEntry(newEntry);
  }

  form.reset();
  const today = filterDate.value || formatDateToISO();
  entryDate.value = today;
  calculateDue();
}

function onEditClick(ev){
  const id = ev.currentTarget.getAttribute('data-id');
  const item = entries.find(x=>x.id===id);
  if (!item) return;
  customerName.value = item.name;
  customerPhone.value = item.phone;
  chickenType.value = item.type || 'whole';
  chickenCount.value = item.chickens;
  unitPrice.value = currency(item.unitPrice);
  totalPrice.value = currency(item.total);
  paidAmount.value = currency(item.paid);
  dueAmount.value = currency(item.due);
  paymentMethod.value = item.payment || 'cash';
  notes.value = item.notes || '';
  entryDate.value = item.date;

  editingId = id;
  saveBtn.textContent = DICT[currentLang].updated || 'Update';
  cancelEditBtn.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function onDeleteClick(ev){
  const id = ev.currentTarget.getAttribute('data-id');
  const confirmed = confirm(DICT[currentLang].confirm_delete);
  if (!confirmed) return;
  deleteEntry(id);
}

function onFilterDateChange(){
  const date = filterDate.value || formatDateToISO();
  renderTableForDate(date);
  renderSummaryForDate(date);
}
function onTodayBtn(){
  const today = formatDateToISO();
  filterDate.value = today;
  entryDate.value = today;
  onFilterDateChange();
}

/* Export CSV: include new columns */
function onExportCsv(){
  const date = filterDate.value || formatDateToISO();
  const rows = entries.filter(e => e.date === date);
  if (rows.length === 0){ alert(DICT[currentLang].no_entries); return; }
  const header = ['Date','Customer','Phone','Chickens','Type','UnitPrice','Total','Paid','Due','Payment','Notes'];
  const csvRows = [header.join(',')];
  rows.forEach(r=>{
    const row = [
      r.date,
      `"${r.name.replace(/"/g,'""')}"`,
      `"${(r.phone||'').replace(/"/g,'""')}"`,
      r.chickens,
      r.type,
      currency(r.unitPrice),
      currency(r.total),
      currency(r.paid),
      currency(r.due),
      r.payment,
      `"${(r.notes||'').replace(/"/g,'""')}"`
    ];
    csvRows.push(row.join(','));
  });
  const csvString = csvRows.join('\n');
  const blob = new Blob([csvString], {type: 'text/csv;charset=utf-8;'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `chicken-entries-${date}.csv`;
  document.body.appendChild(a); a.click(); a.remove();
  URL.revokeObjectURL(url);
}

/* Reset form */
function resetForm(){
  form.reset();
  editingId = null;
  saveBtn.textContent = DICT[currentLang].btn_add;
  cancelEditBtn.classList.add('hidden');
  calculateDue();
}

/* Bind events */
function bindEvents(){
  unitPrice.addEventListener('input', calculateTotalFromUnit);
  chickenCount.addEventListener('input', calculateTotalFromUnit);
  totalPrice.addEventListener('input', calculateDue);
  paidAmount.addEventListener('input', calculateDue);

  // preset buttons
  $$('button[data-preset]').forEach(btn=>{
    btn.addEventListener('click', (ev)=>{
      const p = Number(ev.currentTarget.getAttribute('data-preset')) || 0;
      unitPrice.value = currency(p);
      calculateTotalFromUnit();
      unitPrice.focus();
    });
  });

  form.addEventListener('submit', onFormSubmit);
  cancelEditBtn.addEventListener('click', resetForm);

  filterDate.addEventListener('change', onFilterDateChange);
  todayBtn.addEventListener('click', onTodayBtn);

  exportBtn.addEventListener('click', onExportCsv);

  langSelect.addEventListener('change', (e)=>{
    translatePage(e.target.value);
    refreshUI();
  });
}

/* Refresh UI */
function refreshUI(){
  const date = filterDate.value || formatDateToISO();
  renderTableForDate(date);
  renderSummaryForDate(date);
}

/* Init */
document.addEventListener('DOMContentLoaded', ()=>{
  translatePage(currentLang);

  const today = formatDateToISO();
  if (!filterDate.value) filterDate.value = today;
  if (!entryDate.value) entryDate.value = today;

  bindEvents();
  calculateDue();
  refreshUI();
});
