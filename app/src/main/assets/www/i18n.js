/* قاموس عربي ← إنجليزي لواجهة اللعبة */
(function () {
  "use strict";
  var D = {
    // واجهة
    "الكل":"All","الخليج":"Gulf","الشرق الأوسط":"Middle East","أوروبا":"Europe","آسيا":"Asia","أفريقيا":"Africa","الأمريكتان":"The Americas","أوقيانوسيا":"Oceania",
    "جديد":"New","قيادة يمين":"Drive right","قيادة يسار":"Drive left","قيادة على اليمين":"Right-hand traffic","قيادة على اليسار":"Left-hand traffic",
    "ابدأ من مدينة":"Start from city","✈️ سفر":"✈️ Travel","✈️ سفر إلى مدينة":"✈️ Travel to a city","✈️ سفر إلى مدينة أخرى":"✈️ Travel to another city",
    "تغيير الدولة":"Change country","لون السيارة":"Car color","جودة الرسوم":"Graphics quality","سريعة":"Fast","متوازنة":"Balanced","عالية":"High",
    "اختر سيارتك (كلها بتربو)":"Choose your car (all turbo)","متابعة القيادة":"Resume driving","إعادة الجولة":"Restart lap","إغلاق":"Close",
    "إيقاف مؤقت":"Pause","تشغيل الصوت":"Sound on","كتم الصوت":"Mute","تغيير الكاميرا":"Change camera","إعادة السيارة للطريق":"Put car back on road",
    "اسرق":"Steal","اسرق السيارة القريبة":"Steal the nearby car","أطلق النار":"Fire","سلاح":"Weapon","تسريع":"Accelerate","فرامل":"Brake","فرامل اليد":"Handbrake","انزلاق":"Drift","تربو":"Turbo",
    "توجيه لليمين":"Steer right","توجيه لليسار":"Steer left","خارج الطريق":"Off-road","كم/س":"km/h","كم":"km","أعلى سرعة":"Top speed","آخر نقطة":"Last point","أفضل رقم":"Best distance",
    "المدينة القادمة":"Next city","خريطة الطريق":"Road map","كم هذه الجولة":"km this lap","جارٍ تحضير الطريق…":"Preparing the road…",
    "هنا":"here","أسفلت ":"Asphalt ","العالم":"World","أسفلت العالم":"Asphalt World",
    "R إعادة":"R Reset","C الكاميرا":"C Camera","A D توجيه":"A D Steer","W / ↑ تسريع":"W / ↑ Accelerate","S / ↓ فرامل":"S / ↓ Brake","⚡ Shift للتربو":"⚡ Shift Turbo",
    "اضغط السهم ▲ للتسريع والأسهم للجانبين للتوجيه":"Press ▲ to accelerate, side arrows to steer",
    "اضغط W للتسريع · A D للتوجيه · مسافة الطيران للانزلاق":"Press W to accelerate · A D to steer · Space to drift",
    "W/S تسريع وفرامل · A/D توجيه · Shift تربو · E سرقة · F سلاح":"W/S accelerate & brake · A/D steer · Shift turbo · E steal · F weapon",
    "اختر الدولة ثم المدينة — تنتقل إليها فورًا كأنك سافرت بالطيارة.":"Pick a country, then a city — you travel there instantly, like flying.",
    " دولة من كل القارات. تعمل بدون إنترنت.":" countries from every continent. Works offline.",
    " دولة · طرق من خرائط العالم · ٣ كاميرات":" countries · real map roads · 4 cameras",
    "قيادة على طرق حقيقية بين مدن حقيقية — من صنعاء إلى ذمار وإب وعدن، وفي ":"Drive real roads between real cities — from Sanaa to Dhamar, Ibb and Aden, and across ",
    "طرق حقيقية · ":"Real roads · ","أكملت الطريق — عدنا إلى البداية":"Route complete — back to the start",
    // سيارات
    "نيسان":"Nissan","مرسيدس":"Mercedes","تويوتا":"Toyota","دايو":"Daewoo","رياضية GT":"Sport GT","شاص 79":"Land Cruiser 79","باص سريع":"Express Bus","شاحنة أكتروس":"Actros Truck",
    "أحمر":"Red","أسود":"Black","أبيض":"White","فضي":"Silver","أزرق":"Blue","أصفر":"Yellow","أخضر":"Green","برتقالي":"Orange",
    // دول
    "اليمن":"Yemen","السعودية":"Saudi Arabia","الإمارات":"UAE","قطر":"Qatar","الكويت":"Kuwait","عمان":"Oman","مصر":"Egypt","الأردن":"Jordan","المغرب":"Morocco","العراق":"Iraq","تركيا":"Turkey","اليابان":"Japan","كوريا الجنوبية":"South Korea","الصين":"China","الهند":"India","باكستان":"Pakistan","إندونيسيا":"Indonesia","ماليزيا":"Malaysia","بريطانيا":"United Kingdom","فرنسا":"France","ألمانيا":"Germany","إيطاليا":"Italy","إسبانيا":"Spain","سويسرا":"Switzerland","روسيا":"Russia","النرويج":"Norway","البرازيل":"Brazil","الولايات المتحدة":"United States","المكسيك":"Mexico","كندا":"Canada","الأرجنتين":"Argentina","أستراليا":"Australia","جنوب أفريقيا":"South Africa","كينيا":"Kenya","نيوزيلندا":"New Zealand",
    // مدن
    "صنعاء":"Sanaa","جولة دار السلم":"Dar Al-Salam Roundabout","شارع الثلاثين":"Thirty Street","حزيز":"Hizyaz","قاع القيضي":"Qa' Al-Qaidi","نقيل يسلح":"Naqil Yaslah","رداع":"Rada'a","ذمار":"Dhamar","إب":"Ibb","تعز":"Taiz","عدن":"Aden","المكلا":"Mukalla","سيئون":"Seiyun","مأرب":"Marib","معبر":"Ma'bar","يريم":"Yarim","جبلة":"Jiblah","نقيل سمارة":"Naqil Sumarah","السياني":"As Sayyani","القاعدة":"Al Qa'idah","الحوبان":"Al Hawban","كريتر":"Crater","خور مكسر":"Khormaksar","المنصورة":"Mansoura","الشيخ عثمان":"Sheikh Othman","زنجبار":"Zinjibar","أحور":"Ahwar","بلحاف":"Balhaf","فوة":"Fuwah","شبام":"Shibam","أبين":"Abyan","شبوة":"Shabwah","حضرموت":"Hadramawt","صنعاء ":"Sanaa",
    "الرياض":"Riyadh","بريدة":"Buraydah","حائل":"Ha'il","المدينة المنورة":"Madinah","جدة":"Jeddah","دبي":"Dubai","أبوظبي":"Abu Dhabi","الشارقة":"Sharjah","رأس الخيمة":"Ras Al Khaimah","الدوحة":"Doha","الوكرة":"Al Wakrah","مسيعيد":"Mesaieed","مدينة الكويت":"Kuwait City","الأحمدي":"Ahmadi","الفحيحيل":"Fahaheel","مسقط":"Muscat","نزوى":"Nizwa","عبري":"Ibri","سوون":"Suwon",
    "القاهرة":"Cairo","الجيزة":"Giza","أسيوط":"Asyut","المنيا":"Minya","بني سويف":"Beni Suef","عمّان":"Amman","معان":"Ma'an","الكرك":"Karak","مادبا":"Madaba","الرباط":"Rabat","الدار البيضاء":"Casablanca","فاس":"Fez","مراكش":"Marrakesh","بغداد":"Baghdad","البصرة":"Basra","النجف":"Najaf","الحلة":"Hillah",
    "إسطنبول":"Istanbul","أنقرة":"Ankara","بولو":"Bolu","طوكيو":"Tokyo","يوكوهاما":"Yokohama","ناغويا":"Nagoya","شيزوكا":"Shizuoka","سيول":"Seoul","بوسان":"Busan","دايجون":"Daejeon","شنغهاي":"Shanghai","نانجينغ":"Nanjing","سوتشو":"Suzhou","دلهي":"Delhi","جايبور":"Jaipur","أغرا":"Agra","حيدر آباد":"Hyderabad","كراتشي":"Karachi","سكهر":"Sukkur","جاكرتا":"Jakarta","باندونغ":"Bandung","سيمارانغ":"Semarang","كوالالمبور":"Kuala Lumpur","بينانغ":"Penang","إيبوه":"Ipoh",
    "لندن":"London","أكسفورد":"Oxford","برمنغهام":"Birmingham","باريس":"Paris","تور":"Tours","أورليان":"Orléans","برلين":"Berlin","ميونخ":"Munich","نورمبرغ":"Nuremberg","لايبزيغ":"Leipzig","روما":"Rome","ميلانو":"Milan","فلورنسا":"Florence","بولونيا":"Bologna","توسكانا":"Tuscany","مدريد":"Madrid","برشلونة":"Barcelona","قرطبة":"Córdoba","سرقسطة":"Zaragoza","زيورخ":"Zurich","بيرن":"Bern","لوسرن":"Lucerne","موسكو":"Moscow","نوفغورود":"Novgorod","أوسلو":"Oslo","برغن":"Bergen","درامن":"Drammen",
    "ساو باولو":"São Paulo","ريو دي جانيرو":"Rio de Janeiro","كامبيناس":"Campinas","لوس أنجلوس":"Los Angeles","لاس فيغاس":"Las Vegas","بارستو":"Barstow","مكسيكو سيتي":"Mexico City","بويبلا":"Puebla","أواكساكا":"Oaxaca","تورونتو":"Toronto","مونتريال":"Montreal","هاميلتون":"Hamilton","بوينس آيرس":"Buenos Aires","روزاريو":"Rosario","كينغستون":"Kingston",
    "سيدني":"Sydney","ملبورن":"Melbourne","كانبرا":"Canberra","كيب تاون":"Cape Town","بورت إليزابيث":"Port Elizabeth","جورج":"George","نيروبي":"Nairobi","ناكورو":"Nakuru","كيزومو":"Kisumu","أوكلاند":"Auckland","روتوروا":"Rotorua",
    // أسماء الطرق
    "طريق الحديدة":"Hodeidah Road","شارع الشيخ زايد":"Sheikh Zayed Street","طريق الملك فهد":"King Fahd Road","كورنيش الخليج":"Gulf Corniche","طريق السلطان قابوس":"Sultan Qaboos Road","الجهراء":"Al Jahra","طريق الأهرامات":"Pyramids Road","طريق وادي رم":"Wadi Rum Road","طريق الأطلس":"Atlas Road","طريق الكرادة":"Karrada Road","جسر البوسفور":"Bosphorus Bridge","شيبويا ليلاً":"Shibuya at Night","نهر هان":"Han River","الطريق السريع":"Expressway","الطريق الدائري":"Ring Road","الطريق الدائري M25":"M25 Ring Road","طريق الريف":"Countryside Road","طريق السين":"Seine Road","أوتوبان":"Autobahn","طريق الألب":"Alpine Road","الطريق الشرقي":"Eastern Road","الطريق الشمالي":"Northern Road","طريق سوديرمان":"Sudirman Road","الطريق الساحلي":"Coastal Road","كورنيش الساحل":"Coastal Corniche","الطريق الجنوبي":"Southern Road","الطريق السريع 401":"Highway 401","طريق السافانا":"Savanna Road","طريق الساحل":"Coast Road","الطريق الصحراوي":"Desert Highway","المخرج الشمالي":"Northern Exit",
    "المخرج الشمالي – الطريق الصحراوي":"Northern Exit – Desert Highway"
  };
  (function () { var N = {}; Object.keys(D).forEach(function (k) { N[k.trim()] = D[k]; }); D = N; })();
  D["أسفلت"] = "Asphalt"; D["ابدأ من"] = "Start from";
  D["قيادة على طرق حقيقية بين مدن حقيقية — من صنعاء إلى ذمار وإب وعدن، وفي"] = "Drive real roads between real cities — from Sanaa to Dhamar, Ibb and Aden, and across";
  D["دولة من كل القارات. تعمل بدون إنترنت."] = "countries from every continent. Works offline.";
  D["دولة · طرق من خرائط العالم · ٣ كاميرات"] = "countries · real map roads · 4 cameras";
  var P = [
    [/^وصلت (.+) 🏁$/, function (m, t) { return "Arrived at " + t(m[1]) + " 🏁"; }],
    [/^سرقت (.+) 🚗$/, function (m, t) { return "Stole " + t(m[1]) + " 🚗"; }],
    [/^💥 عطّلت سيارة — المجموع (.+)$/, function (m) { return "💥 Wrecked a car — total " + m[1]; }],
    [/^أحسنت! قطعت (.+) كم$/, function (m) { return "Well done! You drove " + m[1] + " km"; }],
    [/^ابدأ من (.+)$/, function (m, t) { return "Start from " + t(m[1]); }],
    [/^لون (.+)$/, function (m, t) { return "Color " + t(m[1]); }],
    [/^اختر (.+)$/, function (m, t) { return "Choose " + t(m[1]); }],
    [/^🏘️ (.+) — (.+)$/, function (m, t) { return "🏘️ " + t(m[1]) + " — " + t(m[2]) + " Governorate"; }],
    [/^التالي: (.+) — (.+) كم$/, function (m, t) { return "Next: " + t(m[1]) + " — " + m[2] + " km"; }],
    [/^(.+) كم\/س(.*)$/, function (m, t) { return m[1] + " km/h" + (m[2] ? t(m[2]) : ""); }],
    [/^(\d+) دولة$/, function (m) { return m[1] + " countries"; }]
  ];
  function tr(str) {
    if (!str) return str;
    var raw = str, s = str.trim();
    if (!/[\u0600-\u06FF]/.test(s)) return str;
    var lead = raw.match(/^\s*/)[0], trail = raw.match(/\s*$/)[0];
    var out = one(s);
    return out === s ? str : lead + out + trail;
  }
  function one(s) {
    if (Object.prototype.hasOwnProperty.call(D, s)) return D[s];
    for (var i = 0; i < P.length; i++) { var m = s.match(P[i][0]); if (m) return P[i][1](m, one); }
    if (s.indexOf(" – ") > -1) return s.split(" – ").map(one).join(" – ");
    if (s.indexOf(" · ") > -1) return s.split(" · ").map(one).join(" · ");
    // استبدال أجزاء معروفة داخل نص أطول
    var keys = Object.keys(D).sort(function (a, b) { return b.length - a.length; }), out = s, changed = false;
    for (var k = 0; k < keys.length; k++) { if (keys[k].length > 3 && out.indexOf(keys[k]) > -1) { out = out.split(keys[k]).join(D[keys[k]]); changed = true; } }
    return changed ? out : s;
  }
  window.__tr = tr;
})();
