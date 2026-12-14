const I18N = {
  en:{ title:"Hotel Maintenance Console", subtitle:"211 apartments · work order tracking",
    newOrder:"+ New order", tabDashboard:"Dashboard", tabOrders:"Work Orders", tabRooms:"Rooms", tabReport:"Reports", tabTypes:"Types Reference", tabOpen:"Open Tasks", floorSummary:"Floor summary", noOpen:"No open tasks.", colFloor:"Floor", colUnits:"Units", colUpdated:"Last update", colDays:"Days open",
    priorityBreakdown:"Priority breakdown", recentActivity:"Recent work orders",
    searchPlaceholder:"Search by room, technician, note...", noOrders:"No work orders match your filters.",
    legendNone:"No open issues", legendProgress:"In progress", legendPending:"Pending",
    newOrderTitle:"New work order", editOrderTitle:"Edit work order",
    fRoom:"Apartment number", fDate:"Date reported", fCategory:"Category", fPriority:"Priority", fType:"Issue / maintenance type",
    fStatus:"Status", fCost:"Cost (AED)", fTech:"Technician", fCompleted:"Completion date", fNotes:"Notes",
    delete:"Delete", cancel:"Cancel", save:"Save order",
    storageHint:"Live and shared with everyone using this app.",
    storageHintSolo:"Can't reach the server right now — check the backend is running.",
    statTotal:"Total orders", statDone:"Completed", statProgress:"In progress", statPending:"Pending",
    high:"High priority", med:"Medium priority", low:"Low priority",
    colOrder:"#", colRoom:"Apt", colDate:"Date", colType:"Type", colCategory:"Category", colPriority:"Priority",
    colStatus:"Status", colTech:"Technician", colCost:"Cost", colActions:"",
    all:"All statuses", allP:"All priorities", allT:"All apartment types", statusPending:"Pending", statusProgress:"In progress", statusDone:"Completed",
    statusOnHold:"On hold", statusCancelled:"Cancelled", statOnHold:"On hold", statCancelled:"Cancelled",
    closeJob:"Close job", reopenJob:"Reopen",
    typeStudio:"Studio", type1BR:"One-Bedroom",
    roomType:"Apartment type", viewOrders:"View work orders",
    printReport:"Print / Save PDF", reportFor:"Work orders reported on", noOrdersDay:"No work orders were reported on this date.",
    reportTotal:"Requests today", reportCost:"Total cost", reportHigh:"High priority",
    syncLive:"Live · shared", syncSolo:"Offline", syncConnecting:"Connecting…",
    saveError:"Could not save. Please check your connection and try again."
  },
  ar:{ title:"نظام إدارة صيانة الفندق", subtitle:"٢١١ شقة · تتبع أوامر العمل",
    newOrder:"+ طلب جديد", tabDashboard:"لوحة التحكم", tabOrders:"سجل الأعمال", tabRooms:"الشقق", tabReport:"التقارير", tabTypes:"مرجع الأنواع", tabOpen:"المهام المفتوحة", floorSummary:"ملخص الطوابق", noOpen:"لا توجد مهام مفتوحة.", colFloor:"الطابق", colUnits:"الشقق", colUpdated:"آخر تحديث", colDays:"أيام مفتوح",
    priorityBreakdown:"توزيع الأولويات", recentActivity:"أحدث أوامر العمل",
    searchPlaceholder:"ابحث برقم الشقة، الفني، الملاحظات...", noOrders:"لا توجد أوامر عمل مطابقة.",
    legendNone:"لا يوجد أعطال", legendProgress:"قيد التنفيذ", legendPending:"معلقة",
    newOrderTitle:"طلب عمل جديد", editOrderTitle:"تعديل طلب العمل",
    fRoom:"رقم الشقة", fDate:"تاريخ الإبلاغ", fCategory:"الفئة", fPriority:"الأولوية", fType:"نوع الصيانة",
    fStatus:"الحالة", fCost:"التكلفة (درهم)", fTech:"الفني المسؤول", fCompleted:"تاريخ الإنجاز", fNotes:"ملاحظات",
    delete:"حذف", cancel:"إلغاء", save:"حفظ الطلب",
    storageHint:"مباشر ومشترك مع كل من يستخدم هذا التطبيق.",
    storageHintSolo:"تعذر الوصول إلى الخادم الآن — تحقق من تشغيل الواجهة الخلفية.",
    statTotal:"إجمالي الطلبات", statDone:"منجزة", statProgress:"قيد التنفيذ", statPending:"معلقة",
    high:"أولوية عالية", med:"أولوية متوسطة", low:"أولوية منخفضة",
    colOrder:"#", colRoom:"الشقة", colDate:"التاريخ", colType:"النوع", colCategory:"الفئة", colPriority:"الأولوية",
    colStatus:"الحالة", colTech:"الفني", colCost:"التكلفة", colActions:"",
    all:"كل الحالات", allP:"كل الأولويات", allT:"كل أنواع الشقق", statusPending:"معلق", statusProgress:"جاري", statusDone:"مكتمل",
    statusOnHold:"معلّق مؤقتًا", statusCancelled:"ملغى", statOnHold:"معلّق مؤقتًا", statCancelled:"ملغاة",
    closeJob:"إغلاق المهمة", reopenJob:"إعادة فتح",
    typeStudio:"استوديو", type1BR:"غرفة نوم واحدة",
    roomType:"نوع الشقة", viewOrders:"عرض أوامر العمل",
    printReport:"طباعة / حفظ PDF", reportFor:"أوامر العمل المُبلغ عنها بتاريخ", noOrdersDay:"لا توجد أوامر عمل بهذا التاريخ.",
    reportTotal:"طلبات اليوم", reportCost:"إجمالي التكلفة", reportHigh:"أولوية عالية",
    syncLive:"مباشر · مشترك", syncSolo:"غير متصل", syncConnecting:"جارٍ الاتصال…",
    saveError:"تعذّر الحفظ. يرجى التحقق من الاتصال والمحاولة مرة أخرى."
  }
};

Object.assign(I18N.en, {"tabStore": "Store & Inventory", "stSearchPh": "Search item, code, room, person…", "stAll": "All items", "stLow": "Low stock", "stPend": "Issued, not installed", "stIssue": "Issue", "stReceive": "Receive", "stReturn": "Return", "stAdjust": "Adjust", "stNewItem": "+ Item", "stLog": "Movement log (cannot be edited or deleted)", "stNoItems": "No items yet. An admin can add the first item.", "kCode": "Code", "kItem": "Item", "kOnHand": "On hand", "kMin": "Min", "kIssued": "Issued", "kPendInst": "Not installed", "kLoc": "Location", "kWhen": "When", "kKind": "Type", "kQty": "Qty", "kWho": "By", "kInst": "Installed", "kRecRef": "Recipient / ref.", "kReceive": "Received", "kIssue": "Issued", "kReturn": "Returned", "kAdjust": "Adjusted", "markInstalled": "✓ Installed", "stItemF": "Item", "stQty": "Quantity", "stOrderF": "Work order (optional)", "stRoomF": "Room", "stRecipient": "Received by (who takes the material)", "stRef": "Reference (supplier / PO / invoice)", "stNote": "Note", "stNoOrder": "— no work order (room only) —", "stSave": "Save", "stCancel": "Cancel", "stCode": "Item code", "stName": "Name", "stNameAr": "Arabic name", "stCategory": "Category", "stUnit": "Unit (pcs, m, kg…)", "stMin": "Minimum stock", "stLocation": "Shelf / location", "stActive": "Active", "stAdjHint": "Use a negative number to remove stock. A note is required.", "stSelectItem": "Select an item", "stTitle_receive": "Receive stock", "stTitle_issue": "Issue material", "stTitle_return": "Return to store", "stTitle_adjust": "Adjust stock (admin)", "stTitle_item": "Item"});
Object.assign(I18N.ar, {"tabStore": "المخزن والجرد", "stSearchPh": "ابحث بالصنف أو الكود أو الغرفة أو الشخص…", "stAll": "كل الأصناف", "stLow": "مخزون منخفض", "stPend": "مصروف ولم يُركَّب", "stIssue": "صرف", "stReceive": "استلام", "stReturn": "إرجاع", "stAdjust": "تسوية", "stNewItem": "+ صنف", "stLog": "سجل الحركات (لا يمكن تعديله أو حذفه)", "stNoItems": "لا توجد أصناف بعد. يستطيع المدير إضافة أول صنف.", "kCode": "الكود", "kItem": "الصنف", "kOnHand": "الرصيد", "kMin": "الحد الأدنى", "kIssued": "المصروف", "kPendInst": "لم يُركَّب", "kLoc": "الموقع", "kWhen": "الوقت", "kKind": "النوع", "kQty": "الكمية", "kWho": "المسؤول", "kInst": "التركيب", "kRecRef": "المستلم / المرجع", "kReceive": "استلام", "kIssue": "صرف", "kReturn": "إرجاع", "kAdjust": "تسوية", "markInstalled": "✓ تم التركيب", "stItemF": "الصنف", "stQty": "الكمية", "stOrderF": "أمر العمل (اختياري)", "stRoomF": "الغرفة", "stRecipient": "المستلم (من يأخذ المادة)", "stRef": "المرجع (المورّد / أمر شراء / فاتورة)", "stNote": "ملاحظة", "stNoOrder": "— بدون أمر عمل (غرفة فقط) —", "stSave": "حفظ", "stCancel": "إلغاء", "stCode": "كود الصنف", "stName": "الاسم", "stNameAr": "الاسم بالعربي", "stCategory": "الفئة", "stUnit": "الوحدة (قطعة، متر، كجم…)", "stMin": "الحد الأدنى للمخزون", "stLocation": "الرف / الموقع", "stActive": "فعّال", "stAdjHint": "استخدم رقماً سالباً لإنقاص الرصيد. الملاحظة إلزامية.", "stSelectItem": "اختر صنفاً", "stTitle_receive": "استلام مخزون", "stTitle_issue": "صرف مواد", "stTitle_return": "إرجاع إلى المخزن", "stTitle_adjust": "تسوية المخزون (مدير)", "stTitle_item": "صنف"});
const I18N_EXTRA = {
  en:{ signIn:"Sign in", signOut:"Sign out", signingIn:"Please wait…",
    loginTitle:"Staff sign in", loginIntro:"Use the account your manager created for you.",
    setupTitle:"First-time setup", setupIntro:"Create the first administrator account. You will need the setup code.",
    setupCode:"Setup code", fullName:"Full name", email:"Email", password:"Password",
    createAdmin:"Create admin & sign in", loginError:"Could not sign in.",
    tabEmployees:"Users", empAdd:"+ Add user", empEditTitle:"Edit user", empNewTitle:"New user",
    empRole:"Role", roleAdmin:"Full access", roleStaff:"Limited access",
    empPwHintNew:"At least 6 characters.", empPwHintEdit:"Leave the password blank to keep it unchanged.",
    empCreated:"Added", empNone:"No users yet.",
    empDeleteConfirm:"Delete this user? They will no longer be able to sign in.",
    loggedBy:"Logged by", updatedBy:"Last updated by", colName:"Name", colEmail:"Email", colRole:"Role",
    youTag:"(you)" },
  ar:{ signIn:"تسجيل الدخول", signOut:"تسجيل الخروج", signingIn:"يرجى الانتظار…",
    loginTitle:"دخول الموظفين", loginIntro:"استخدم الحساب الذي أنشأه لك المدير.",
    setupTitle:"الإعداد لأول مرة", setupIntro:"أنشئ حساب المدير الأول. ستحتاج إلى رمز الإعداد.",
    setupCode:"رمز الإعداد", fullName:"الاسم الكامل", email:"البريد الإلكتروني", password:"كلمة المرور",
    createAdmin:"إنشاء المدير والدخول", loginError:"تعذّر تسجيل الدخول.",
    tabEmployees:"المستخدمون", empAdd:"+ إضافة مستخدم", empEditTitle:"تعديل مستخدم", empNewTitle:"مستخدم جديد",
    empRole:"الصلاحية", roleAdmin:"صلاحيات كاملة", roleStaff:"صلاحيات محدودة",
    empPwHintNew:"6 أحرف على الأقل.", empPwHintEdit:"اترك كلمة المرور فارغة للإبقاء عليها كما هي.",
    empCreated:"تاريخ الإضافة", empNone:"لا يوجد مستخدمون بعد.",
    empDeleteConfirm:"حذف هذا المستخدم؟ لن يتمكن من تسجيل الدخول بعد ذلك.",
    loggedBy:"سجّلها", updatedBy:"آخر تعديل بواسطة", colName:"الاسم", colEmail:"البريد", colRole:"الصلاحية",
    youTag:"(أنت)" }
};
Object.assign(I18N.en, I18N_EXTRA.en);
Object.assign(I18N.ar, I18N_EXTRA.ar);
Object.assign(I18N.en, {
  username:"Username", colUsername:"Username",
  requireLogin:"Require sign-in",
  requireLoginHint:"Off: anyone with the link can use the system. On: everyone must sign in with a username and password. Create at least one Full-access user first.",
  requireLoginConfirmOn:"Turn on sign-in? From now on everyone must sign in with a username and password.",
  requireLoginConfirmOff:"Turn off sign-in? Anyone with the link will be able to use the system without a password." });
Object.assign(I18N.ar, {
  username:"اسم المستخدم", colUsername:"اسم المستخدم",
  requireLogin:"اشتراط تسجيل الدخول",
  requireLoginHint:"مُعطّل: يمكن لأي شخص لديه الرابط استخدام النظام. مُفعّل: على الجميع تسجيل الدخول باسم مستخدم وكلمة مرور. أنشئ مستخدمًا واحدًا على الأقل بصلاحيات كاملة أولًا.",
  requireLoginConfirmOn:"تفعيل تسجيل الدخول؟ سيحتاج الجميع من الآن إلى اسم مستخدم وكلمة مرور.",
  requireLoginConfirmOff:"إيقاف تسجيل الدخول؟ سيتمكن أي شخص لديه الرابط من استخدام النظام بدون كلمة مرور." });
Object.assign(I18N.en, {
  reportDaily:"Daily", reportMonthly:"Monthly", exportCsv:"Export CSV",
  repDailyTitle:"Daily report", repMonthlyTitle:"Monthly report", repGenerated:"Generated", repPick:"Pick a date to see the report.",
  repNew:"New jobs", repCompleted:"Completed in period", repOpen:"Still open", repHigh:"High priority",
  repCost:"Total cost (AED)", repAvgDays:"Avg. days to complete",
  repByStatus:"By status", repByCategory:"By category", repByPriority:"By priority", repByTech:"By technician", repByFloor:"By floor",
  repJobs:"Jobs", repDone:"Done", repCostCol:"Cost", repFloor:"Floor", repUnassigned:"Unassigned",
  repActivity:"Daily activity", repLegendReported:"Reported", repLegendCompleted:"Completed", repBusiest:"Busiest day",
  repListDaily:"Jobs reported on this date", repListMonthly:"All jobs reported this month",
  repCarried:"Older jobs completed in this period", repNone:"No jobs in this period.",
  colCompleted:"Completed", colLoggedBy:"Logged by" });
Object.assign(I18N.ar, {
  reportDaily:"يومي", reportMonthly:"شهري", exportCsv:"تصدير CSV",
  repDailyTitle:"التقرير اليومي", repMonthlyTitle:"التقرير الشهري", repGenerated:"تاريخ الإصدار", repPick:"اختر تاريخًا لعرض التقرير.",
  repNew:"أعمال جديدة", repCompleted:"أُنجزت في الفترة", repOpen:"لا تزال مفتوحة", repHigh:"أولوية عالية",
  repCost:"إجمالي التكلفة (درهم)", repAvgDays:"متوسط أيام الإنجاز",
  repByStatus:"حسب الحالة", repByCategory:"حسب الفئة", repByPriority:"حسب الأولوية", repByTech:"حسب الفني", repByFloor:"حسب الطابق",
  repJobs:"الأعمال", repDone:"منجزة", repCostCol:"التكلفة", repFloor:"الطابق", repUnassigned:"بدون فني",
  repActivity:"النشاط اليومي", repLegendReported:"المُبلَّغ عنها", repLegendCompleted:"المنجزة", repBusiest:"أكثر الأيام نشاطًا",
  repListDaily:"الأعمال المُبلَّغ عنها في هذا التاريخ", repListMonthly:"كل الأعمال المُبلَّغ عنها هذا الشهر",
  repCarried:"أعمال أقدم أُنجزت في هذه الفترة", repNone:"لا توجد أعمال في هذه الفترة.",
  colCompleted:"تاريخ الإنجاز", colLoggedBy:"سجّلها" });
let lang = (function(){ try{ return localStorage.getItem('hm-lang') || 'en'; }catch(e){ return 'en'; } })();
function t(key){ return I18N[lang][key] || key; }
function typeLabel(code){ return code==='Studio'?t('typeStudio'):t('type1BR'); }

const TYPES = [
 {cat:"Electrical",catAr:"كهرباء",icon:"⚡",name:"Bulb Replacement",nameAr:"تغيير لمبة",cost:"50-100 AED",pri:"low"},
 {cat:"Electrical",catAr:"كهرباء",icon:"⚡",name:"Switch Repair",nameAr:"إصلاح مفتاح",cost:"80-150 AED",pri:"med"},
 {cat:"Electrical",catAr:"كهرباء",icon:"⚡",name:"Circuit Breaker Fix",nameAr:"إصلاح قاطع كهرباء",cost:"150-300 AED",pri:"high"},
 {cat:"Electrical",catAr:"كهرباء",icon:"⚡",name:"Outlet Installation",nameAr:"تركيب مخرج كهربائي",cost:"100-200 AED",pri:"med"},
 {cat:"Plumbing",catAr:"سباكة",icon:"🚿",name:"Water Leak Fix",nameAr:"إصلاح تسريب مياه",cost:"200-500 AED",pri:"high"},
 {cat:"Plumbing",catAr:"سباكة",icon:"🚿",name:"Faucet Repair",nameAr:"إصلاح صنبور",cost:"100-250 AED",pri:"med"},
 {cat:"Plumbing",catAr:"سباكة",icon:"🚿",name:"Mixer Replacement",nameAr:"استبدال خلاط",cost:"200-400 AED",pri:"med"},
 {cat:"AC/HVAC",catAr:"تكييف",icon:"❄️",name:"Filter Cleaning",nameAr:"تنظيف فلتر",cost:"50-100 AED",pri:"low"},
 {cat:"AC/HVAC",catAr:"تكييف",icon:"❄️",name:"Gas Refill",nameAr:"شحن غاز",cost:"150-300 AED",pri:"med"},
 {cat:"AC/HVAC",catAr:"تكييف",icon:"❄️",name:"Indoor Unit Repair",nameAr:"إصلاح وحدة داخلية",cost:"300-600 AED",pri:"high"},
 {cat:"Carpentry",catAr:"نجارة",icon:"🪵",name:"Door Repair",nameAr:"إصلاح باب",cost:"100-300 AED",pri:"med"},
 {cat:"Carpentry",catAr:"نجارة",icon:"🪵",name:"Lock Replacement",nameAr:"استبدال قفل",cost:"150-300 AED",pri:"med"},
 {cat:"Carpentry",catAr:"نجارة",icon:"🪵",name:"Furniture Repair",nameAr:"إصلاح أثاث",cost:"100-500 AED",pri:"low"},
 {cat:"Painting",catAr:"دهان",icon:"🖌️",name:"Wall Painting",nameAr:"دهان جدار",cost:"150-400 AED",pri:"low"},
 {cat:"Painting",catAr:"دهان",icon:"🖌️",name:"Scratch Touch-up",nameAr:"إصلاح خدش",cost:"50-150 AED",pri:"low"},
 {cat:"TV/Electronics",catAr:"تلفزيون",icon:"📺",name:"TV Repair",nameAr:"إصلاح تلفزيون",cost:"150-300 AED",pri:"med"},
 {cat:"TV/Electronics",catAr:"تلفزيون",icon:"📺",name:"Remote Replacement",nameAr:"استبدال ريموت",cost:"50-100 AED",pri:"low"},
 {cat:"TV/Electronics",catAr:"تلفزيون",icon:"📺",name:"IPTV Setup",nameAr:"إعداد IPTV",cost:"100-200 AED",pri:"med"},
 {cat:"Sanitary",catAr:"صحي",icon:"🚽",name:"Drain Cleaning",nameAr:"تنظيف صرف",cost:"100-200 AED",pri:"high"},
 {cat:"Sanitary",catAr:"صحي",icon:"🚽",name:"Toilet Repair",nameAr:"إصلاح مرحاض",cost:"150-350 AED",pri:"high"},
 {cat:"Sanitary",catAr:"صحي",icon:"🚽",name:"Shower Replacement",nameAr:"تغيير دش",cost:"200-500 AED",pri:"med"},
 {cat:"Other",catAr:"أخرى",icon:"🔧",name:"General Maintenance",nameAr:"صيانة عامة",cost:"100-300 AED",pri:"med"},
 {cat:"Other",catAr:"أخرى",icon:"🔧",name:"Deep Cleaning",nameAr:"تنظيف مكثف",cost:"200-500 AED",pri:"low"}
];
const CATEGORIES = [...new Set(TYPES.map(t=>t.cat))];

// ---------------- API layer ----------------
const SESSION_KEY = 'hm-session-v1';
const Session = {
  get(){ try{ return JSON.parse(localStorage.getItem(SESSION_KEY)); }catch(e){ return null; } },
  set(s){ try{ localStorage.setItem(SESSION_KEY, JSON.stringify(s)); }catch(e){} },
  clear(){ try{ localStorage.removeItem(SESSION_KEY); }catch(e){} }
};
let currentUser = null;

function rawFetch(path, options={}, token){
  const headers = {'Content-Type':'application/json', ...(options.headers||{})};
  if(token) headers['Authorization'] = 'Bearer ' + token;
  return fetch(`${API_BASE_URL}${path}`, {...options, headers});
}
let refreshing = null;
function refreshSession(){
  const s = Session.get();
  if(!s || !s.refresh_token) return Promise.resolve(false);
  if(!refreshing){
    refreshing = (async ()=>{
      try{
        const r = await rawFetch('/api/auth/refresh', {method:'POST', body:JSON.stringify({refresh_token:s.refresh_token})});
        if(!r.ok) return false;
        const j = await r.json();
        Session.set({...s, ...j});
        return true;
      }catch(e){ return false; }
      finally{ refreshing = null; }
    })();
  }
  return refreshing;
}
async function api(path, options={}){
  let s = Session.get();
  let res = await rawFetch(path, options, s && s.access_token);
  if(res.status === 401 && s){
    if(await refreshSession()){ s = Session.get(); res = await rawFetch(path, options, s.access_token); }
  }
  if(res.status === 401){ signOutLocal(); throw new Error('Session expired'); }
  if(!res.ok){
    let msg = res.statusText;
    try{ const j = await res.json(); if(j.error) msg = j.error; }catch(e){}
    throw new Error(msg);
  }
  if(res.status === 204) return null;
  return res.json();
}
const Orders = {
  list: () => api('/api/orders'),
  create: (data) => api('/api/orders', {method:'POST', body:JSON.stringify(data)}),
  update: (id, data) => api(`/api/orders/${id}`, {method:'PATCH', body:JSON.stringify(data)}),
  close: (id) => api(`/api/orders/${id}?action=close`, {method:'POST', body:JSON.stringify({completed_date: localToday()})}),
  reopen: (id) => api(`/api/orders/${id}?action=reopen`, {method:'POST'}),
  remove: (id) => api(`/api/orders/${id}`, {method:'DELETE'}),
};
const Rooms = {
  list: () => api('/api/rooms'),
  setType: (number, type) => api(`/api/rooms/${number}`, {method:'PATCH', body:JSON.stringify({type})}),
};

let orders = [];
let rooms = [];
let pollTimer = null;
let modalIsOpen = false;

function updateSyncBadge(state){
  const el = document.getElementById('syncBadge');
  el.classList.remove('live','solo');
  if(state==='live'){ el.classList.add('live'); el.textContent = '● ' + t('syncLive'); }
  else if(state==='solo'){ el.classList.add('solo'); el.textContent = '● ' + t('syncSolo'); }
  else { el.textContent = '● ' + t('syncConnecting'); }
  const hint = document.querySelector('.hint');
  if(hint) hint.textContent = state==='live' ? t('storageHint') : t('storageHintSolo');
}

async function refreshAll(){
  try{
    const [o, r] = await Promise.all([Orders.list(), Rooms.list()]);
    orders = o;
    rooms = r;
    updateSyncBadge('live');
    if(!modalIsOpen) buildRoomSelect();
    render();
  }catch(err){
    console.error(err);
    updateSyncBadge('solo');
  }
}

function stopPolling(){ if(pollTimer){ clearInterval(pollTimer); pollTimer = null; } }
function startPolling(){
  if(pollTimer) clearInterval(pollTimer);
  pollTimer = setInterval(()=>{ if(!modalIsOpen) refreshAll(); }, 8000);
}

let authMode = 'login';
function isAdmin(){ return !!currentUser && currentUser.role === 'admin'; }
function roleLabel(r){ return r === 'admin' ? t('roleAdmin') : t('roleStaff'); }

function renderAuth(){
  const setup = authMode === 'setup';
  document.getElementById('authTitle').textContent = setup ? t('setupTitle') : t('loginTitle');
  document.getElementById('authIntro').textContent = setup ? t('setupIntro') : t('loginIntro');
  document.getElementById('setupCodeField').style.display = setup ? '' : 'none';
  document.getElementById('nameField').style.display = setup ? '' : 'none';
  document.getElementById('authSubmit').textContent = setup ? t('createAdmin') : t('signIn');
  document.getElementById('authLang').textContent = lang === 'ar' ? 'English' : 'العربية';
  document.getElementById('aPassword').setAttribute('autocomplete', setup ? 'new-password' : 'current-password');
}
async function showAuth(){
  stopPolling();
  currentUser = null;
  document.getElementById('userChip').style.display = 'none';
  document.getElementById('logoutBtn').style.display = 'none';
  document.querySelectorAll('.admin-only').forEach(el=> el.style.display = 'none');
  document.getElementById('authBg').classList.add('open');
  authMode = 'login';
  renderAuth();
}
async function submitAuth(){
  const btn = document.getElementById('authSubmit');
  const errEl = document.getElementById('authError');
  const email = document.getElementById('aEmail').value.trim();
  const password = document.getElementById('aPassword').value;
  errEl.textContent = '';
  btn.disabled = true; btn.textContent = t('signingIn');
  try{
    if(authMode === 'setup'){
      const r = await rawFetch('/api/auth/setup', {method:'POST', body:JSON.stringify({
        code: document.getElementById('aCode').value,
        full_name: document.getElementById('aName').value,
        email, password
      })});
      const j = await r.json().catch(()=>({}));
      if(!r.ok) throw new Error(j.error || 'Setup failed');
    }
    const r = await rawFetch('/api/auth/login', {method:'POST', body:JSON.stringify({username: email, password})});
    const j = await r.json().catch(()=>({}));
    if(!r.ok) throw new Error(j.error || t('loginError'));
    Session.set({access_token:j.access_token, refresh_token:j.refresh_token, expires_at:j.expires_at});
    startApp(j.profile);
  }catch(err){
    errEl.textContent = err.message;
  }finally{
    btn.disabled = false; renderAuth();
  }
}
function updateUserChip(){
  if(!currentUser) return;
  document.getElementById('userName').textContent = currentUser.full_name;
  const pill = document.getElementById('userRole');
  pill.textContent = roleLabel(currentUser.role);
  pill.className = 'role-pill' + (currentUser.role === 'admin' ? ' admin' : '');
}
function startApp(profile){
  currentUser = profile;
  document.getElementById('authBg').classList.remove('open');
  document.getElementById('aPassword').value = '';
  document.getElementById('aCode').value = '';
  const open = !!profile.open;   // server runs without login: no account UI
  document.getElementById('userChip').style.display = open ? 'none' : '';
  document.getElementById('logoutBtn').style.display = open ? 'none' : '';
  updateUserChip();
  document.querySelectorAll('.admin-only').forEach(el=> el.style.display = isAdmin() ? '' : 'none');
  updateSyncBadge('connecting');
  refreshAll().then(startPolling);
  if(isAdmin()) loadEmployees();
}
function signOutLocal(){
  if(!currentUser && !Session.get()) return;
  Session.clear();
  orders = []; rooms = []; employees = [];
  render();
  showAuth();
}
async function boot(){
  document.getElementById('reportDate').value = localToday();
  document.getElementById('reportMonth').value = localToday().slice(0,7);
  applyLang();
  // Works with or without a saved session: if the server runs without login it answers directly.
  try{ const me = await api('/api/me'); startApp(me); return; }catch(e){}
  showAuth();
}

// ----- Employees (admin) -----
let employees = [];
async function loadEmployees(){
  if(!isAdmin()) return;
  try{ employees = await api('/api/employees'); renderEmployees(); loadSettings(); }catch(e){ console.error(e); }
}
function renderEmployees(){
  const tbl = document.getElementById('employeesTable');
  if(!tbl) return;
  const sel = document.getElementById('empRole');
  if(sel){ sel.querySelector('option[value=admin]').textContent = t('roleAdmin'); sel.querySelector('option[value=staff]').textContent = t('roleStaff'); }
  document.getElementById('employeesEmpty').style.display = employees.length ? 'none' : 'block';
  if(!employees.length){ tbl.innerHTML = ''; return; }
  const head = `<tr><th>${t('colName')}</th><th>${t('colUsername')}</th><th>${t('colRole')}</th><th>${t('empCreated')}</th><th></th></tr>`;
  const rows = employees.map(e=>`<tr class="emp-row" data-id="${e.id}" style="cursor:pointer;">
    <td>${escapeHtml(e.full_name)}${currentUser && e.id===currentUser.id ? `<span class="you-tag">${t('youTag')}</span>` : ''}</td>
    <td>${escapeHtml(e.username)}</td>
    <td><span class="role-pill ${e.role==='admin'?'admin':''}">${roleLabel(e.role)}</span></td>
    <td>${(e.created_at||'').slice(0,10)}</td>
    <td><span class="icon-btn">✎</span></td></tr>`).join('');
  tbl.innerHTML = `<thead>${head}</thead><tbody>${rows}</tbody>`;
  tbl.querySelectorAll('.emp-row').forEach(r=> r.addEventListener('click', ()=> openEmpModal(r.getAttribute('data-id'))));
}
function escapeHtml(s){ return String(s==null?'':s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

const empModalBg = document.getElementById('empModalBg');
function openEmpModal(id){
  const isEdit = !!id;
  const e = isEdit ? employees.find(x=>x.id===id) : null;
  document.getElementById('empModalTitle').textContent = isEdit ? t('empEditTitle') : t('empNewTitle');
  document.getElementById('empId').value = isEdit ? id : '';
  document.getElementById('empName').value = e ? e.full_name : '';
  document.getElementById('empEmail').value = e ? e.username : '';
  document.getElementById('empEmail').disabled = isEdit;
  document.getElementById('empPassword').value = '';
  document.getElementById('empRole').value = e ? e.role : 'staff';
  document.getElementById('empPwHint').textContent = isEdit ? t('empPwHintEdit') : t('empPwHintNew');
  document.getElementById('empError').textContent = '';
  document.getElementById('empDeleteBtn').style.display = (isEdit && currentUser && id !== currentUser.id) ? 'inline-block' : 'none';
  modalIsOpen = true;
  empModalBg.classList.add('open');
}
function closeEmpModal(){ empModalBg.classList.remove('open'); modalIsOpen = false; }
document.getElementById('addEmployeeBtn').addEventListener('click', ()=> openEmpModal(null));
document.getElementById('empCancelBtn').addEventListener('click', closeEmpModal);
empModalBg.addEventListener('click', (ev)=>{ if(ev.target===empModalBg) closeEmpModal(); });
document.getElementById('empSaveBtn').addEventListener('click', async ()=>{
  const id = document.getElementById('empId').value;
  const errEl = document.getElementById('empError');
  errEl.textContent = '';
  const body = {
    full_name: document.getElementById('empName').value,
    role: document.getElementById('empRole').value
  };
  const pw = document.getElementById('empPassword').value;
  try{
    if(id){
      if(pw) body.password = pw;
      await api(`/api/employees/${id}`, {method:'PATCH', body:JSON.stringify(body)});
    }else{
      body.username = document.getElementById('empEmail').value;
      body.password = pw;
      await api('/api/employees', {method:'POST', body:JSON.stringify(body)});
    }
    closeEmpModal();
    await loadEmployees();
  }catch(err){ errEl.textContent = err.message; }
});
document.getElementById('empDeleteBtn').addEventListener('click', async ()=>{
  const id = document.getElementById('empId').value;
  if(!confirm(t('empDeleteConfirm'))) return;
  try{ await api(`/api/employees/${id}`, {method:'DELETE'}); closeEmpModal(); await loadEmployees(); }
  catch(err){ document.getElementById('empError').textContent = err.message; }
});

document.getElementById('authSubmit').addEventListener('click', submitAuth);
['aEmail','aPassword','aName','aCode'].forEach(id=>{
  document.getElementById(id).addEventListener('keydown', (ev)=>{ if(ev.key==='Enter') submitAuth(); });
});
document.getElementById('logoutBtn').addEventListener('click', async ()=>{
  const s = Session.get();
  try{ if(s) await rawFetch('/api/auth/logout', {method:'POST'}, s.access_token); }catch(e){}
  signOutLocal();
});

async function loadSettings(){
  try{ const s = await api('/api/auth/settings'); document.getElementById('requireLoginToggle').checked = !!s.require_login; }catch(e){}
}
document.getElementById('requireLoginToggle').addEventListener('change', async (ev)=>{
  const want = ev.target.checked;
  if(!confirm(want ? t('requireLoginConfirmOn') : t('requireLoginConfirmOff'))){ ev.target.checked = !want; return; }
  try{
    await api('/api/auth/settings', {method:'POST', body:JSON.stringify({require_login: want})});
    if(want && currentUser && currentUser.open){
      currentUser = null; Session.clear(); orders = []; rooms = []; employees = []; render(); showAuth();
    }else if(!want){
      const me = await api('/api/me'); startApp(me);
    }
  }catch(err){ ev.target.checked = !want; alert(err.message); }
});
document.getElementById('authLang').addEventListener('click', ()=>{
  lang = lang==='en' ? 'ar' : 'en';
  try{ localStorage.setItem('hm-lang', lang); }catch(e){}
  applyLang();
});

function applyLang(){
  document.body.setAttribute('dir', lang==='ar' ? 'rtl' : 'ltr');
  document.documentElement.setAttribute('lang', lang);
  document.querySelectorAll('[data-t]').forEach(el=>{ el.textContent = t(el.getAttribute('data-t')); });
  document.querySelectorAll('[data-t-ph]').forEach(el=>{ el.placeholder = t(el.getAttribute('data-t-ph')); });
  document.getElementById('langBtn').textContent = lang==='ar' ? 'English' : 'العربية';
  buildFilters();
  buildCategorySelect();
  buildRoomSelect();
  render();
  renderAuth();
  updateUserChip();
  renderEmployees();
}

function priLabel(p){ return t(p); }
function priClass(p){ return p==='high'?'high':(p==='med'?'med':'low'); }
function statusLabel(s){
  if(s==='done') return t('statusDone');
  if(s==='progress') return t('statusProgress');
  if(s==='onhold') return t('statusOnHold');
  if(s==='cancelled') return t('statusCancelled');
  return t('statusPending');
}
function statusClass(s){
  if(s==='done') return 'done';
  if(s==='progress') return 'progress';
  if(s==='onhold') return 'onhold';
  if(s==='cancelled') return 'cancelled';
  return 'pending';
}
function fmtDate(d){ return d || '—'; }
function shortId(id){ return (id||'').toString().replace(/-/g,'').slice(-5).toUpperCase(); }

function buildFilters(){
  const sf = document.getElementById('statusFilter');
  const pf = document.getElementById('priorityFilter');
  const rf = document.getElementById('roomTypeFilter');
  sf.innerHTML = `<option value="">${t('all')}</option><option value="pending">${t('statusPending')}</option><option value="progress">${t('statusProgress')}</option><option value="onhold">${t('statusOnHold')}</option><option value="done">${t('statusDone')}</option><option value="cancelled">${t('statusCancelled')}</option>`;
  pf.innerHTML = `<option value="">${t('allP')}</option><option value="high">${t('high')}</option><option value="med">${t('med')}</option><option value="low">${t('low')}</option>`;
  rf.innerHTML = `<option value="">${t('allT')}</option><option value="Studio">${t('typeStudio')}</option><option value="1BR">${t('type1BR')}</option>`;
}
function buildCategorySelect(){
  document.getElementById('fCategory').innerHTML = CATEGORIES.map(c=>`<option value="${c}">${c}</option>`).join('');
}
function buildRoomSelect(){
  const el = document.getElementById('fRoom');
  const prev = el.value;
  el.innerHTML = rooms.map(r=>`<option value="${r.number}">${r.number} — ${typeLabel(r.type)}</option>`).join('');
  if(prev) el.value = prev;
}

function roomStatus(roomNo){
  const ro = orders.filter(o=>o.room===roomNo && o.status!=='cancelled');
  if(ro.some(o=>o.status==='pending')) return 'pending';
  if(ro.some(o=>o.status==='onhold')) return 'pending';
  if(ro.some(o=>o.status==='progress')) return 'progress';
  if(ro.length) return 'done';
  return 'none';
}

function renderDashboard(){
  const total = orders.length;
  const done = orders.filter(o=>o.status==='done').length;
  const progress = orders.filter(o=>o.status==='progress').length;
  const pending = orders.filter(o=>o.status==='pending').length;
  const onhold = orders.filter(o=>o.status==='onhold').length;
  const cancelled = orders.filter(o=>o.status==='cancelled').length;
  document.getElementById('statCards').innerHTML = `
    <div class="card blue"><div class="n">${total}</div><div class="l">${t('statTotal')}</div></div>
    <div class="card teal"><div class="n">${done}</div><div class="l">${t('statDone')}</div></div>
    <div class="card amber"><div class="n">${progress}</div><div class="l">${t('statProgress')}</div></div>
    <div class="card red"><div class="n">${pending}</div><div class="l">${t('statPending')}</div></div>
    <div class="card blue"><div class="n">${onhold}</div><div class="l">${t('statOnHold')}</div></div>
    <div class="card grey"><div class="n">${cancelled}</div><div class="l">${t('statCancelled')}</div></div>`;

  const byPri = {high:0, med:0, low:0};
  orders.forEach(o=>{ byPri[o.priority] = (byPri[o.priority]||0)+1; });
  const maxP = Math.max(1, byPri.high, byPri.med, byPri.low);
  const colors = {high:'var(--red)', med:'var(--amber)', low:'var(--teal)'};
  document.getElementById('priorityRows').innerHTML = ['high','med','low'].map(p=>`
    <div class="pr-row">
      <span><span class="dot" style="background:${colors[p]}"></span>${priLabel(p)}</span>
      <div class="bar-track"><div class="bar-fill" style="width:${(byPri[p]/maxP*100)}%;background:${colors[p]}"></div></div>
      <strong>${byPri[p]}</strong>
    </div>`).join('');

  const recent = orders.slice().sort((a,b)=> (b.date||'').localeCompare(a.date||'')).slice(0,6);
  document.getElementById('recentTable').innerHTML = ordersTableHTML(recent, false);
}

function ordersTableHTML(list, showActions){
  if(!list.length) return '';
  let head = `<tr>
    <th>${t('colOrder')}</th><th>${t('colRoom')}</th><th>${t('colDate')}</th><th>${t('colType')}</th>
    <th>${t('colCategory')}</th><th>${t('colPriority')}</th><th>${t('colStatus')}</th>
    <th>${t('colTech')}</th><th>${t('colCost')}</th><th>${t('colUpdated')}</th><th>${t('colDays')}</th>${showActions?'<th></th>':''}</tr>`;
  let rows = list.map(o=>{
    const isClosed = o.status==='done' || o.status==='cancelled';
    const quickBtn = isClosed
      ? `<button class="icon-btn qa-reopen" data-id="${o.id}" type="button" title="${t('reopenJob')}">↺</button>`
      : `<button class="icon-btn qa-close" data-id="${o.id}" type="button" title="${t('closeJob')}">✓</button>`;
    return `<tr ${showActions?`class="ord-row" data-id="${o.id}" style="cursor:pointer;"`:''}>
    <td>#${shortId(o.id)}</td>
    <td>${o.room}</td>
    <td>${fmtDate(o.date)}</td>
    <td>${escapeHtml(o.issue_type)||'—'}</td>
    <td>${escapeHtml(o.category)||'—'}</td>
    <td><span class="pill ${priClass(o.priority)}">${priLabel(o.priority)}</span></td>
    <td><span class="pill ${statusClass(o.status)}">${statusLabel(o.status)}</span></td>
    <td>${escapeHtml(o.technician)||'—'}</td>
    <td>${o.cost?o.cost+' AED':'—'}</td>
    <td>${o.updated_at?String(o.updated_at).slice(0,10):'—'}</td>
    <td>${isClosed||!o.date?'—':Math.max(0,daysBetween(o.date, localToday()))}</td>
    ${showActions?`<td style="white-space:nowrap;"><span class="icon-btn">✎</span> ${quickBtn}</td>`:''}
  </tr>`;
  }).join('');
  return `<thead>${head}</thead><tbody>${rows}</tbody>`;
}

let activeStatusFilter = '', activePriorityFilter = '', activeSearch = '', activeRoomFilter = null, activeRoomTypeFilter = '';

function renderOrders(){
  let list = orders.slice();
  if(activeRoomFilter) list = list.filter(o=>o.room===activeRoomFilter);
  if(activeStatusFilter) list = list.filter(o=>o.status===activeStatusFilter);
  if(activePriorityFilter) list = list.filter(o=>o.priority===activePriorityFilter);
  if(activeSearch){
    const s = activeSearch.toLowerCase();
    list = list.filter(o => String(o.room).includes(s) || (o.technician||'').toLowerCase().includes(s) ||
      (o.notes||'').toLowerCase().includes(s) || (o.issue_type||'').toLowerCase().includes(s));
  }
  list.sort((a,b)=> (b.date||'').localeCompare(a.date||''));
  document.getElementById('ordersTable').innerHTML = ordersTableHTML(list, true);
  document.getElementById('ordersEmpty').style.display = list.length? 'none':'block';
  document.querySelectorAll('#ordersTable .ord-row').forEach(row=>{
    row.addEventListener('click', ()=> openModal(row.getAttribute('data-id')));
  });
  document.querySelectorAll('#ordersTable .qa-close').forEach(btn=>{
    btn.addEventListener('click', async (e)=>{
      e.stopPropagation();
      try{ await Orders.close(btn.getAttribute('data-id')); await refreshAll(); }
      catch(err){ alert(t('saveError') + (err && err.message ? '\n' + err.message : '')); }
    });
  });
  document.querySelectorAll('#ordersTable .qa-reopen').forEach(btn=>{
    btn.addEventListener('click', async (e)=>{
      e.stopPropagation();
      try{ await Orders.reopen(btn.getAttribute('data-id')); await refreshAll(); }
      catch(err){ alert(t('saveError') + (err && err.message ? '\n' + err.message : '')); }
    });
  });
}

function renderRooms(){
  let list = rooms.slice();
  if(activeRoomTypeFilter) list = list.filter(r=>r.type===activeRoomTypeFilter);
  let html = '';
  list.forEach(r=>{
    const st = roomStatus(r.number);
    html += `<div class="room ${st==='none'?'':st}" data-room="${r.number}"><span>${r.number}</span><span class="rt">${typeLabel(r.type)}</span></div>`;
  });
  document.getElementById('roomsGrid').innerHTML = html;
  document.querySelectorAll('.room').forEach(el=>{
    el.addEventListener('click', ()=> openRoomModal(parseInt(el.getAttribute('data-room'))));
  });
}

function renderTypes(){
  let html = '';
  CATEGORIES.forEach(cat=>{
    const items = TYPES.filter(x=>x.cat===cat);
    html += `<div class="cat-group">${items[0].icon} ${cat} · ${items[0].catAr}</div>`;
    items.forEach(x=>{
      html += `<div class="type-card">
        <div><div class="tn">${lang==='ar'?x.nameAr:x.name}</div><div class="tc">${lang==='ar'?x.name:x.nameAr}</div></div>
        <div style="text-align:end;">
          <div class="pill ${priClass(x.pri)}">${priLabel(x.pri)}</div>
          <div class="tc" style="margin-top:4px;">${x.cost}</div>
        </div>
      </div>`;
    });
  });
  document.getElementById('typesList').innerHTML = html;
}

// ----- Reports (daily / monthly) -----
let reportMode = 'daily';
const OPEN_STATUSES = ['pending','progress','onhold'];
function localToday(){ const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset()*60000).toISOString().slice(0,10); }
function localeTag(){ return lang === 'ar' ? 'ar-AE-u-nu-latn' : 'en-GB'; }
function fmtLongDate(s){ return new Date(s + 'T00:00:00').toLocaleDateString(localeTag(), {weekday:'long', day:'numeric', month:'long', year:'numeric'}); }
function fmtMonthLabel(key){ const p = key.split('-').map(Number); return new Date(p[0], p[1]-1, 1).toLocaleDateString(localeTag(), {month:'long', year:'numeric'}); }
function inPeriod(dateStr, key){ if(!dateStr || !key) return false; return reportMode === 'daily' ? dateStr === key : dateStr.slice(0,7) === key; }
function daysBetween(a, b){ return Math.round((new Date(b + 'T00:00:00Z') - new Date(a + 'T00:00:00Z')) / 86400000); }
function reportKey(){ return document.getElementById(reportMode === 'daily' ? 'reportDate' : 'reportMonth').value; }
function getReportData(){
  const key = reportKey();
  const reported = orders.filter(o=>inPeriod(o.date, key)).sort((a,b)=> (a.date||'').localeCompare(b.date||'') || a.room - b.room);
  const completed = orders.filter(o=>o.status === 'done' && inPeriod(o.completed_date, key))
    .sort((a,b)=> (a.completed_date||'').localeCompare(b.completed_date||'') || a.room - b.room);
  const carried = completed.filter(o=>!inPeriod(o.date, key));   // reported earlier, finished in this period
  return {key, reported, completed, carried};
}
function reportTableHTML(list){
  const head = `<tr><th>${t('colOrder')}</th><th>${t('colRoom')}</th><th>${t('colDate')}</th><th>${t('colCompleted')}</th><th>${t('colType')}</th><th>${t('colCategory')}</th><th>${t('colPriority')}</th><th>${t('colStatus')}</th><th>${t('colTech')}</th><th>${t('colCost')}</th><th>${t('colLoggedBy')}</th></tr>`;
  const rows = list.map(o=>`<tr><td>#${shortId(o.id)}</td><td>${o.room}</td><td>${fmtDate(o.date)}</td><td>${fmtDate(o.completed_date)}</td>
    <td>${escapeHtml(o.issue_type)||'—'}</td><td>${escapeHtml(o.category)||'—'}</td>
    <td><span class="pill ${priClass(o.priority)}">${priLabel(o.priority)}</span></td>
    <td><span class="pill ${statusClass(o.status)}">${statusLabel(o.status)}</span></td>
    <td>${escapeHtml(o.technician)||'—'}</td><td>${o.cost ? o.cost + ' AED' : '—'}</td><td>${escapeHtml(o.created_by_name)||'—'}</td></tr>`).join('');
  return `<thead>${head}</thead><tbody>${rows}</tbody>`;
}
function groupRows(list, keyFn){
  const m = new Map();
  list.forEach(o=>{
    const k = keyFn(o); const r = m.get(k) || {jobs:0, done:0, cost:0};
    r.jobs++; if(o.status === 'done') r.done++; r.cost += Number(o.cost) || 0; m.set(k, r);
  });
  return [...m.entries()];
}
function miniTable(title, headers, rows){
  const head = headers.map((x,i)=>`<th${i ? ' class="num"' : ''}>${x}</th>`).join('');
  const body = rows.map(r=>`<tr>${r.map((c,i)=>`<td${i ? ' class="num"' : ''}>${c}</td>`).join('')}</tr>`).join('');
  return `<div class="panel mini"><h3>${title}</h3><div class="tbl-wrap"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div></div>`;
}
function renderReport(){
  const body = document.getElementById('reportBody');
  if(!body) return;
  const {key, reported, completed, carried} = getReportData();
  if(!key){ body.innerHTML = `<div class="panel"><div class="empty">${t('repPick')}</div></div>`; return; }

  const money = n => Number(n).toLocaleString('en-US');
  const stillOpen = reported.filter(o=>OPEN_STATUSES.includes(o.status)).length;
  const high = reported.filter(o=>o.priority === 'high').length;
  const cost = reported.reduce((s,o)=> s + (Number(o.cost) || 0), 0);
  const spans = completed.filter(o=>o.date && o.completed_date).map(o=> daysBetween(o.date, o.completed_date));
  const avg = spans.length ? (spans.reduce((s,x)=>s+x,0) / spans.length).toFixed(1) : '—';

  const title = reportMode === 'daily' ? t('repDailyTitle') : t('repMonthlyTitle');
  const label = reportMode === 'daily' ? fmtLongDate(key) : fmtMonthLabel(key);
  const generated = new Date().toLocaleString(localeTag(), {dateStyle:'medium', timeStyle:'short'});

  let html = `<div class="panel"><div class="report-head"><div><h2>${title}</h2>
      <div class="report-title">${escapeHtml(label)} · ${t('title')}</div></div>
      <div class="report-title">${t('repGenerated')}: ${escapeHtml(generated)}</div></div>
    <div class="cards">
      <div class="card blue"><div class="n">${reported.length}</div><div class="l">${t('repNew')}</div></div>
      <div class="card teal"><div class="n">${completed.length}</div><div class="l">${t('repCompleted')}</div></div>
      <div class="card red"><div class="n">${stillOpen}</div><div class="l">${t('repOpen')}</div></div>
      <div class="card amber"><div class="n">${high}</div><div class="l">${t('repHigh')}</div></div>
      <div class="card amber"><div class="n">${money(cost)}</div><div class="l">${t('repCost')}</div></div>
      <div class="card grey"><div class="n">${avg}</div><div class="l">${t('repAvgDays')}</div></div>
    </div></div>`;

  // breakdowns of the jobs reported in this period
  const statuses = ['pending','progress','onhold','done','cancelled'];
  const byStatus = statuses.map(s=> [`<span class="pill ${statusClass(s)}">${statusLabel(s)}</span>`, reported.filter(o=>o.status === s).length]);
  const byPriority = ['high','med','low'].map(p=> [`<span class="pill ${priClass(p)}">${priLabel(p)}</span>`, reported.filter(o=>o.priority === p).length]);
  const byJobs = (x,y)=> y[1].jobs - x[1].jobs || String(x[0]).localeCompare(String(y[0]));
  const grouped = (keyFn)=> groupRows(reported, keyFn).sort(byJobs).map(([k,r])=> [escapeHtml(k), r.jobs, r.done, money(r.cost)]);
  const byFloor = groupRows(reported, o=> Math.floor(o.room / 100)).sort((x,y)=> x[0] - y[0]).map(([k,r])=> [k, r.jobs, r.done, money(r.cost)]);
  const cols = [t('repJobs'), t('repDone'), t('repCostCol')];
  html += `<div class="report-grid">
    ${miniTable(t('repByStatus'), [t('colStatus'), t('repJobs')], byStatus)}
    ${miniTable(t('repByPriority'), [t('colPriority'), t('repJobs')], byPriority)}
    ${reported.length ? miniTable(t('repByCategory'), [t('colCategory')].concat(cols), grouped(o=> o.category || '—')) : ''}
    ${reported.length ? miniTable(t('repByTech'), [t('colTech')].concat(cols), grouped(o=> (o.technician || '').trim() || t('repUnassigned'))) : ''}
    ${reported.length ? miniTable(t('repByFloor'), [t('repFloor')].concat(cols), byFloor) : ''}
  </div>`;

  // monthly: jobs per day
  if(reportMode === 'monthly'){
    const p = key.split('-').map(Number), days = new Date(p[0], p[1], 0).getDate();
    const rep = Array(days + 1).fill(0), com = Array(days + 1).fill(0);
    reported.forEach(o=>{ rep[parseInt(o.date.slice(8,10), 10)]++; });
    completed.forEach(o=>{ com[parseInt(o.completed_date.slice(8,10), 10)]++; });
    const max = Math.max(1, ...rep, ...com);
    let busy = 0; for(let d = 1; d <= days; d++){ if(rep[d] > rep[busy]) busy = d; }
    const bar = (v,cls)=> `<span class="bar ${cls}" style="height:${v ? Math.max(4, Math.round(v / max * 100)) : 0}%"></span>`;
    let cols2 = '';
    for(let d = 1; d <= days; d++){
      cols2 += `<div class="bar-col" title="${d}: ${t('repLegendReported')} ${rep[d]} · ${t('repLegendCompleted')} ${com[d]}"><div class="bar-pair">${bar(rep[d],'r')}${bar(com[d],'c')}</div><div class="bar-day">${d}</div></div>`;
    }
    const busiest = busy ? `${t('repBusiest')}: ${new Date(p[0], p[1]-1, busy).toLocaleDateString(localeTag(), {day:'numeric', month:'long'})} (${rep[busy]})` : '';
    html += `<div class="panel"><h2>${t('repActivity')}</h2>
      <div class="chart-legend"><span><i style="background:var(--blue)"></i>${t('repLegendReported')}</span><span><i style="background:var(--teal)"></i>${t('repLegendCompleted')}</span><span>${escapeHtml(busiest)}</span></div>
      <div class="bars">${cols2}</div></div>`;
  }

  const listTitle = reportMode === 'daily' ? t('repListDaily') : t('repListMonthly');
  html += `<div class="panel" style="padding:0;"><h2 class="panel-title">${listTitle} (${reported.length})</h2>` +
    (reported.length ? `<div class="tbl-wrap"><table>${reportTableHTML(reported)}</table></div>` : `<div class="empty">${t('repNone')}</div>`) + `</div>`;
  if(carried.length){
    html += `<div class="panel" style="padding:0;"><h2 class="panel-title">${t('repCarried')} (${carried.length})</h2><div class="tbl-wrap"><table>${reportTableHTML(carried)}</table></div></div>`;
  }
  body.innerHTML = html;
}

function setReportMode(mode){
  reportMode = mode;
  document.getElementById('repModeDaily').classList.toggle('active', mode === 'daily');
  document.getElementById('repModeMonthly').classList.toggle('active', mode === 'monthly');
  document.getElementById('reportDate').style.display = mode === 'daily' ? '' : 'none';
  document.getElementById('reportMonth').style.display = mode === 'monthly' ? '' : 'none';
  renderReport();
}

function exportReportCsv(){
  const {key, reported, completed} = getReportData();
  const seen = new Set(), rows = [];
  reported.concat(completed).forEach(o=>{ if(!seen.has(o.id)){ seen.add(o.id); rows.push(o); } });
  const head = ['ID','Apartment','Apartment type','Date reported','Date completed','Category','Issue','Priority','Status','Technician','Cost (AED)','Notes','Logged by','Last updated by'];
  const q = v => { let s = String(v == null ? '' : v); if(/^[=+\-@]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
  const lines = [head.map(q).join(',')].concat(rows.map(o=> [shortId(o.id), o.room, roomType(o.room), o.date||'', o.completed_date||'',
    o.category||'', o.issue_type||'', o.priority||'', o.status||'', o.technician||'', Number(o.cost)||0, o.notes||'',
    o.created_by_name||'', o.updated_by_name||''].map(q).join(',')));
  const blob = new Blob(['\uFEFF' + lines.join('\r\n')], {type:'text/csv;charset=utf-8'});
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `hotel-maintenance-${reportMode}-${key || 'report'}.csv`;
  document.body.appendChild(link); link.click(); link.remove();
  setTimeout(()=> URL.revokeObjectURL(link.href), 1000);
}


function bindOrderRows(root){
  root.querySelectorAll('.ord-row').forEach(row=>{ row.addEventListener('click', ()=> openModal(row.getAttribute('data-id'))); });
  root.querySelectorAll('.qa-close').forEach(btn=>{ btn.addEventListener('click', async (e)=>{ e.stopPropagation();
    try{ await Orders.close(btn.getAttribute('data-id')); await refreshAll(); }
    catch(err){ alert(t('saveError') + (err && err.message ? '\n' + err.message : '')); } }); });
  root.querySelectorAll('.qa-reopen').forEach(btn=>{ btn.addEventListener('click', async (e)=>{ e.stopPropagation();
    try{ await Orders.reopen(btn.getAttribute('data-id')); await refreshAll(); }
    catch(err){ alert(t('saveError') + (err && err.message ? '\n' + err.message : '')); } }); });
}

function renderOpen(){
  const list = orders.filter(o=>o.status!=='done' && o.status!=='cancelled')
    .sort((a,b)=> (a.date||'').localeCompare(b.date||''));
  document.getElementById('openTable').innerHTML = ordersTableHTML(list, true);
  document.getElementById('openEmpty').style.display = list.length ? 'none' : 'block';
  bindOrderRows(document.getElementById('openTable'));
}

function renderFloors(){
  const floors = {};
  rooms.forEach(r=>{ const f = Math.floor(r.number/100); (floors[f] = floors[f] || {units:0, n:0, done:0, prog:0, pend:0}).units++; });
  orders.forEach(o=>{ const f = floors[Math.floor(o.room/100)]; if(!f) return; f.n++;
    if(o.status==='done') f.done++; else if(o.status==='progress') f.prog++; else if(o.status==='pending') f.pend++; });
  const keys = Object.keys(floors).map(Number).sort((a,b)=>a-b);
  const tot = {units:0, n:0, done:0, prog:0, pend:0};
  const pct = f => f.n ? Math.round(f.done/f.n*100)+'%' : '—';
  const row = (label, f, strong) => `<tr${strong?' style="font-weight:700"':''}><td>${label}</td><td>${f.units}</td><td>${f.n}</td><td>${f.done}</td><td>${f.prog}</td><td>${f.pend}</td><td>${pct(f)}</td></tr>`;
  const body = keys.map(k=>{ const f = floors[k]; Object.keys(tot).forEach(x=>tot[x]+=f[x]); return row(k, f, false); }).join('');
  document.getElementById('floorTable').innerHTML =
    `<thead><tr><th>${t('colFloor')}</th><th>${t('colUnits')}</th><th>${t('statTotal')}</th><th>${t('statDone')}</th><th>${t('statProgress')}</th><th>${t('statPending')}</th><th>%</th></tr></thead><tbody>${body}${row('Σ', tot, true)}</tbody>`;
}

// ---------- Store & Inventory Control ----------
let invItems = [], invMoves = [], invLoaded = false, stModal = null;
const KIND_PILL = {receive:'done', issue:'progress', return:'onhold', adjust:'cancelled'};
const KIND_KEY = {receive:'kReceive', issue:'kIssue', return:'kReturn', adjust:'kAdjust'};
const stNum = n => String(Math.round(Number(n)*100)/100);
const itemLabel = i => `${i.code} · ${i.name}${i.name_ar?' · '+i.name_ar:''} — ${stNum(i.on_hand)} ${i.unit}`;
const itemByLabel = v => invItems.find(i=> i.active && itemLabel(i)===v);
const itemName = i => (lang==='ar' && i.name_ar) ? i.name_ar : i.name;
const stWhen = d => d ? new Date(d).toLocaleString(lang==='ar'?'ar':'en-GB', {dateStyle:'short', timeStyle:'short'}) : '—';

async function loadStore(){
  try{
    const res = await Promise.all([api('/api/inventory?res=items'), api('/api/inventory?res=movements&limit=400')]);
    invItems = res[0]; invMoves = res[1]; invLoaded = true; renderStore();
  }catch(err){
    const e = document.getElementById('stockEmpty'); e.style.display = 'block'; e.textContent = err.message;
  }
}

function renderStore(){
  const adm = isAdmin();
  document.getElementById('stAdjustBtn').style.display = adm ? '' : 'none';
  document.getElementById('stNewItemBtn').style.display = adm ? '' : 'none';
  document.getElementById('stRoomList').innerHTML = rooms.map(r=>`<option value="${r.number}"></option>`).join('');
  const f = document.getElementById('stFilter'), fv = f.value;
  f.innerHTML = `<option value="">${t('stAll')}</option><option value="low">${t('stLow')}</option><option value="pend">${t('stPend')}</option>`;
  f.value = fv;
  const s = document.getElementById('stSearch').value.trim().toLowerCase();
  let list = invItems.filter(i=> i.active || Number(i.on_hand) !== 0);
  if(f.value==='low') list = list.filter(i=> Number(i.min_stock)>0 && Number(i.on_hand)<=Number(i.min_stock));
  if(f.value==='pend') list = list.filter(i=> Number(i.pending_install)>0);
  if(s) list = list.filter(i=> [i.code,i.name,i.name_ar,i.category,i.location].join(' ').toLowerCase().includes(s));
  const empty = document.getElementById('stockEmpty');
  empty.style.display = (invLoaded && !list.length) ? 'block' : 'none'; empty.textContent = t('stNoItems');
  document.getElementById('stockTable').innerHTML = list.length ? `<thead><tr><th>${t('kCode')}</th><th>${t('kItem')}</th><th>${t('stCategory')}</th><th>${t('kOnHand')}</th><th>${t('kMin')}</th><th>${t('kIssued')}</th><th>${t('kPendInst')}</th><th>${t('kLoc')}</th></tr></thead><tbody>${
    list.map(i=>{ const low = Number(i.min_stock)>0 && Number(i.on_hand)<=Number(i.min_stock);
      return `<tr class="st-row" data-id="${i.id}" style="${adm?'cursor:pointer;':''}${low?'background:var(--red-soft);':''}"><td>${escapeHtml(i.code)}</td><td>${escapeHtml(i.name)}${i.active?'':' ⛔'}<div style="font-size:12px;opacity:.75" dir="rtl">${escapeHtml(i.name_ar||'')}</div></td><td>${escapeHtml(i.category)||'—'}</td><td><strong>${stNum(i.on_hand)}</strong> ${escapeHtml(i.unit)}</td><td>${stNum(i.min_stock)}</td><td>${stNum(i.total_issued)}</td><td>${Number(i.pending_install)>0?`<span class="pill progress">${stNum(i.pending_install)}</span>`:'—'}</td><td>${escapeHtml(i.location)||'—'}</td></tr>`; }).join('')}</tbody>` : '';
  const byId = {}; invItems.forEach(i=> byId[i.id] = i);
  const ms = document.getElementById('mvSearch').value.trim().toLowerCase();
  let mv = invMoves;
  if(ms) mv = mv.filter(m=>{ const i = byId[m.item_id] || {}; return [i.code,i.name,i.name_ar,m.room,shortId(m.order_id),m.recipient,m.reference,m.note,m.performed_by_name].join(' ').toLowerCase().includes(ms); });
  document.getElementById('moveTable').innerHTML = mv.length ? `<thead><tr><th>${t('kWhen')}</th><th>${t('kItem')}</th><th>${t('kKind')}</th><th>${t('kQty')}</th><th>${t('colRoom')}</th><th>${t('colOrder')}</th><th>${t('kRecRef')}</th><th>${t('kWho')}</th><th>${t('kInst')}</th></tr></thead><tbody>${
    mv.map(m=>{ const i = byId[m.item_id] || {}; const q = Number(m.qty);
      const inst = m.kind!=='issue' ? '—' : m.installed ? `✓ ${escapeHtml(m.installed_by_name)}<br><small>${stWhen(m.installed_at)}</small>` : `<button class="btn-ghost st-inst" data-id="${m.id}" type="button">${t('markInstalled')}</button>`;
      return `<tr><td>${stWhen(m.created_at)}</td><td>${escapeHtml(i.code)} · ${escapeHtml(i.name?itemName(i):'')}</td><td><span class="pill ${KIND_PILL[m.kind]}">${t(KIND_KEY[m.kind])}</span></td><td>${q>0?'+':''}${stNum(q)} ${escapeHtml(i.unit)}</td><td>${m.room||'—'}</td><td>${m.order_id?'#'+shortId(m.order_id):'—'}</td><td>${escapeHtml(m.recipient||m.reference||m.note)||'—'}</td><td>${escapeHtml(m.performed_by_name)}</td><td>${inst}</td></tr>`; }).join('')}</tbody>` : '';
  document.querySelectorAll('#stockTable .st-row').forEach(r=> r.addEventListener('click', ()=>{ if(isAdmin()) openStModal('item', r.getAttribute('data-id')); }));
  document.querySelectorAll('#moveTable .st-inst').forEach(b=> b.addEventListener('click', ()=> markInstalled(b.getAttribute('data-id'))));
}

function openStModal(kind, id){
  stModal = {kind, id};
  document.getElementById('stModalTitle').textContent = t('stTitle_'+kind);
  document.getElementById('stModalErr').textContent = '';
  const body = document.getElementById('stModalBody');
  const fld = (label, inner) => `<div class="field"><label>${label}</label>${inner}</div>`;
  if(kind==='item'){
    const it = (id && invItems.find(x=>x.id===id)) || {};
    const v = k => escapeHtml(it[k]==null ? '' : it[k]);
    body.innerHTML = fld(t('stCode'), `<input id="si_code" value="${v('code')}" ${id?'disabled':''}>`) + fld(t('stName'), `<input id="si_name" value="${v('name')}">`)
      + fld(t('stNameAr'), `<input id="si_name_ar" dir="rtl" value="${v('name_ar')}">`) + fld(t('stCategory'), `<input id="si_category" value="${v('category')}">`)
      + fld(t('stUnit'), `<input id="si_unit" value="${v('unit')||'pcs'}">`) + fld(t('stMin'), `<input id="si_min" type="number" min="0" step="any" value="${v('min_stock')||0}">`)
      + fld(t('stLocation'), `<input id="si_location" value="${v('location')}">`)
      + (id ? `<div class="field"><label><input type="checkbox" id="si_active" ${it.active?'checked':''} style="width:auto"> ${t('stActive')}</label></div>` : '');
  } else {
    let h = fld(t('stItemF'), `<input id="sm_item_q" autocomplete="off" placeholder="${t('stSelectItem')} — ${t('stSearchPh')}"><input type="hidden" id="sm_item"><div id="sm_item_list" style="max-height:210px;overflow:auto;border:1px solid rgba(128,128,128,.35);border-radius:10px;margin-top:6px"></div>`)
      + fld(t('stQty'), `<input id="sm_qty" type="number" step="any" ${kind==='adjust'?'':'min="0"'}>`)
      + (kind==='adjust' ? `<div style="font-size:12px;color:var(--ink-dim);margin:-6px 0 10px;">${t('stAdjHint')}</div>` : '');
    if(kind==='issue'){
      const open = orders.filter(o=>o.status!=='done' && o.status!=='cancelled').sort((a,b)=>(b.date||'').localeCompare(a.date||''));
      h += fld(t('stOrderF'), `<select id="sm_order"><option value="">${t('stNoOrder')}</option>${open.map(o=>`<option value="${o.id}" data-room="${o.room}">#${shortId(o.id)} · ${o.room} · ${escapeHtml(o.issue_type||o.category||'')}</option>`).join('')}</select>`)
        + fld(t('stRoomF'), `<input id="sm_room" type="number" inputmode="numeric" list="stRoomList">`) + fld(t('stRecipient'), `<input id="sm_recipient">`);
    }
    if(kind==='receive') h += fld(t('stRef'), `<input id="sm_ref">`);
    h += fld(t('stNote'), `<textarea id="sm_note"></textarea>`);
    body.innerHTML = h;
    const pq = document.getElementById('sm_item_q'), pl = document.getElementById('sm_item_list'), ph = document.getElementById('sm_item');
    const pshow = ()=>{ const s = pq.value.trim().toLowerCase();
      const m = invItems.filter(i=> i.active && (!s || [i.code,i.name,i.name_ar,i.category].join(' ').toLowerCase().includes(s))).slice(0,60);
      pl.innerHTML = m.length ? m.map(i=>`<div class="st-pick" data-id="${i.id}" style="padding:8px 10px;cursor:pointer;border-bottom:1px solid rgba(128,128,128,.2)"><strong>${escapeHtml(i.code)}</strong> · ${escapeHtml(i.name)}<div dir="rtl" style="font-size:12px;opacity:.75">${escapeHtml(i.name_ar||'')} — ${stNum(i.on_hand)} ${escapeHtml(i.unit)}</div></div>`).join('') : '<div style="padding:8px 10px;opacity:.7">—</div>';
      pl.querySelectorAll('.st-pick').forEach(d=> d.addEventListener('click', ()=>{ const it = invItems.find(x=>x.id===d.getAttribute('data-id')); ph.value = it.id; pq.value = itemLabel(it); pl.innerHTML = ''; })); };
    pq.addEventListener('input', ()=>{ ph.value = ''; pshow(); });
    pq.addEventListener('focus', ()=>{ if(!ph.value) pshow(); });
    pshow();
    const os = document.getElementById('sm_order');
    if(os) os.addEventListener('change', ()=>{ const rm = document.getElementById('sm_room'), o = os.selectedOptions[0];
      rm.value = os.value ? o.getAttribute('data-room') : ''; rm.disabled = !!os.value; });
  }
  document.getElementById('stModalBg').classList.add('open');
}

async function saveStModal(){
  const kind = stModal.kind, id = stModal.id, err = document.getElementById('stModalErr');
  const val = x => (document.getElementById(x) || {}).value;
  err.textContent = '';
  try{
    if(kind==='item'){
      const data = {name:val('si_name'), name_ar:val('si_name_ar'), category:val('si_category'), unit:val('si_unit'), min_stock:val('si_min'), location:val('si_location')};
      if(id){ data.active = document.getElementById('si_active').checked; await api('/api/inventory?res=items&id='+id, {method:'PATCH', body:JSON.stringify(data)}); }
      else { data.code = val('si_code'); await api('/api/inventory?res=items', {method:'POST', body:JSON.stringify(data)}); }
    } else {
      if(!val('sm_item')) throw new Error(t('stSelectItem'));
      await api('/api/inventory?res=move', {method:'POST', body:JSON.stringify({item:val('sm_item'), kind, qty:val('sm_qty'), order:val('sm_order')||null, room:val('sm_room')||null, recipient:val('sm_recipient'), reference:val('sm_ref'), note:val('sm_note')})});
    }
    document.getElementById('stModalBg').classList.remove('open');
    await loadStore();
  }catch(e){ err.textContent = e.message; }
}

async function markInstalled(id){
  try{ await api('/api/inventory?res=install', {method:'POST', body:JSON.stringify({id})}); await loadStore(); }
  catch(e){ alert(e.message); }
}
['Issue','Receive','Return','Adjust'].forEach(k=> document.getElementById('st'+k+'Btn').addEventListener('click', ()=> openStModal(k.toLowerCase())));
document.getElementById('stNewItemBtn').addEventListener('click', ()=> openStModal('item'));
document.getElementById('stSearch').addEventListener('input', renderStore);
document.getElementById('stFilter').addEventListener('change', renderStore);
document.getElementById('mvSearch').addEventListener('input', renderStore);
document.getElementById('stSave').addEventListener('click', saveStModal);
document.getElementById('stCancel').addEventListener('click', ()=> document.getElementById('stModalBg').classList.remove('open'));

function render(){
  renderDashboard();
  renderStore();
  renderFloors();
  renderOpen();
  renderOrders();
  renderRooms();
  renderTypes();
  renderReport();
}

function switchView(name){
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  document.getElementById('view-'+name).classList.add('active');
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.toggle('active', b.getAttribute('data-view')===name));
  if(name!=='orders') activeRoomFilter = null;
  if(name==='employees') loadEmployees();
  if(name==='store') loadStore();
}

document.querySelectorAll('.tab-btn').forEach(b=>{
  b.addEventListener('click', ()=> switchView(b.getAttribute('data-view')));
});
document.getElementById('langBtn').addEventListener('click', ()=>{
  lang = lang==='en' ? 'ar' : 'en';
  try{ localStorage.setItem('hm-lang', lang); }catch(e){}
  applyLang();
});
document.getElementById('searchBox').addEventListener('input', (e)=>{ activeSearch = e.target.value; renderOrders(); });
document.getElementById('statusFilter').addEventListener('change', (e)=>{ activeStatusFilter = e.target.value; renderOrders(); });
document.getElementById('priorityFilter').addEventListener('change', (e)=>{ activePriorityFilter = e.target.value; renderOrders(); });
document.getElementById('roomTypeFilter').addEventListener('change', (e)=>{ activeRoomTypeFilter = e.target.value; renderRooms(); });
document.getElementById('reportDate').addEventListener('change', renderReport);
document.getElementById('reportMonth').addEventListener('change', renderReport);
document.getElementById('repModeDaily').addEventListener('click', ()=> setReportMode('daily'));
document.getElementById('repModeMonthly').addEventListener('click', ()=> setReportMode('monthly'));
document.getElementById('exportCsvBtn').addEventListener('click', exportReportCsv);
document.getElementById('printBtn').addEventListener('click', ()=> window.print());

const modalBg = document.getElementById('modalBg');
function openModal(id){
  modalIsOpen = true;
  const isEdit = !!id;
  document.getElementById('modalTitle').textContent = isEdit ? t('editOrderTitle') : t('newOrderTitle');
  document.getElementById('deleteBtn').style.display = (isEdit && isAdmin()) ? 'inline-block' : 'none';
  if(isEdit){
    const o = orders.find(x=>x.id===id);
    if(!o){ modalIsOpen=false; return; }
    document.getElementById('editId').value = o.id;
    document.getElementById('fRoom').value = o.room;
    document.getElementById('fDate').value = o.date||'';
    document.getElementById('fCategory').value = o.category||CATEGORIES[0];
    document.getElementById('fPriority').value = o.priority||'med';
    document.getElementById('fType').value = o.issue_type||'';
    document.getElementById('fStatus').value = o.status||'pending';
    document.getElementById('fCost').value = o.cost||'';
    document.getElementById('fTech').value = o.technician||'';
    document.getElementById('fCompleted').value = o.completed_date||'';
    document.getElementById('fNotes').value = o.notes||'';
    document.getElementById('orderMeta').textContent = `${t('loggedBy')}: ${o.created_by_name||'—'} · ${t('updatedBy')}: ${o.updated_by_name||'—'}`;
  }else{
    document.getElementById('editId').value = '';
    document.getElementById('fRoom').value = rooms.length ? rooms[0].number : '';
    document.getElementById('fDate').value = localToday();
    document.getElementById('fCategory').value = CATEGORIES[0];
    document.getElementById('fPriority').value = 'med';
    document.getElementById('fType').value = '';
    document.getElementById('fStatus').value = 'pending';
    document.getElementById('fCost').value = '';
    document.getElementById('fTech').value = '';
    document.getElementById('fCompleted').value = '';
    document.getElementById('fNotes').value = '';
    document.getElementById('orderMeta').textContent = '';
  }
  modalBg.classList.add('open');
}
function closeModal(){ modalBg.classList.remove('open'); modalIsOpen = false; }
document.getElementById('newOrderBtn').addEventListener('click', ()=>openModal(null));
document.getElementById('cancelBtn').addEventListener('click', closeModal);
modalBg.addEventListener('click', (e)=>{ if(e.target===modalBg) closeModal(); });

document.getElementById('saveBtn').addEventListener('click', async ()=>{
  const room = parseInt(document.getElementById('fRoom').value);
  const id = document.getElementById('editId').value;
  const data = {
    room, date: document.getElementById('fDate').value,
    category: document.getElementById('fCategory').value,
    priority: document.getElementById('fPriority').value,
    issue_type: document.getElementById('fType').value,
    status: document.getElementById('fStatus').value,
    cost: parseFloat(document.getElementById('fCost').value)||0,
    technician: document.getElementById('fTech').value,
    completed_date: document.getElementById('fCompleted').value || (document.getElementById('fStatus').value === 'done' ? localToday() : null),
    notes: document.getElementById('fNotes').value
  };
  closeModal();
  try{
    if(id){ await Orders.update(id, data); } else { await Orders.create(data); }
    await refreshAll();
  }catch(err){ alert(t('saveError') + (err && err.message ? '\n' + err.message : '')); }
});
document.getElementById('deleteBtn').addEventListener('click', async ()=>{
  const id = document.getElementById('editId').value;
  closeModal();
  try{ await Orders.remove(id); await refreshAll(); }
  catch(err){ alert(t('saveError') + (err && err.message ? '\n' + err.message : '')); }
});

const roomModalBg = document.getElementById('roomModalBg');
let activeRoomNumber = null;
function roomType(num){ const r = rooms.find(x=>x.number===num); return r ? r.type : ''; }
function openRoomModal(num){
  modalIsOpen = true;
  activeRoomNumber = num;
  document.getElementById('roomModalTitle').textContent = num;
  document.getElementById('roomTypeSelect').value = roomType(num);
  document.getElementById('roomTypeSelect').disabled = !isAdmin();
  roomModalBg.classList.add('open');
}
document.getElementById('roomTypeSelect').addEventListener('change', async (e)=>{
  try{ await Rooms.setType(activeRoomNumber, e.target.value); await refreshAll(); }
  catch(err){ alert(t('saveError') + (err && err.message ? '\n' + err.message : '')); }
});
document.getElementById('roomCancelBtn').addEventListener('click', ()=>{ roomModalBg.classList.remove('open'); modalIsOpen=false; });
roomModalBg.addEventListener('click', (e)=>{ if(e.target===roomModalBg){ roomModalBg.classList.remove('open'); modalIsOpen=false; } });
document.getElementById('roomViewOrdersBtn').addEventListener('click', ()=>{
  roomModalBg.classList.remove('open');
  modalIsOpen = false;
  activeRoomFilter = activeRoomNumber;
  document.getElementById('searchBox').value = '';
  activeSearch=''; activeStatusFilter=''; activePriorityFilter='';
  document.getElementById('statusFilter').value=''; document.getElementById('priorityFilter').value='';
  switchView('orders');
  renderOrders();
});

boot();
