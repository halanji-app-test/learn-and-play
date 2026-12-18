/* بيانات التطبيق — حروفي، أرقامي، السور */
const AR_LETTERS = [
  {ch:'أ', name:'ألف', word:'أرنب', emoji:'rabbit'},
  {ch:'ب', name:'باء', word:'بطة', emoji:'duck'},
  {ch:'ت', name:'تاء', word:'تفاحة', emoji:'apple'},
  {ch:'ث', name:'ثاء', word:'ثعلب', emoji:'fox'},
  {ch:'ج', name:'جيم', word:'جمل', emoji:'camel'},
  {ch:'ح', name:'حاء', word:'حصان', emoji:'horse'},
  {ch:'خ', name:'خاء', word:'خروف', emoji:'sheep'},
  {ch:'د', name:'دال', word:'دب', emoji:'bear'},
  {ch:'ذ', name:'ذال', word:'ذئب', emoji:'wolf'},
  {ch:'ر', name:'راء', word:'ريشة', emoji:'feather'},
  {ch:'ز', name:'زاي', word:'زرافة', emoji:'giraffe'},
  {ch:'س', name:'سين', word:'سمكة', emoji:'fish'},
  {ch:'ش', name:'شين', word:'شمس', emoji:'sun'},
  {ch:'ص', name:'صاد', word:'صقر', emoji:'eagle'},
  {ch:'ض', name:'ضاد', word:'ضفدع', emoji:'frog'},
  {ch:'ط', name:'طاء', word:'طاووس', emoji:'peacock'},
  {ch:'ظ', name:'ظاء', word:'ظرف', emoji:'envelope'},
  {ch:'ع', name:'عين', word:'عصفور', emoji:'bird'},
  {ch:'غ', name:'غين', word:'غزال', emoji:'deer'},
  {ch:'ف', name:'فاء', word:'فيل', emoji:'elephant'},
  {ch:'ق', name:'قاف', word:'قطة', emoji:'cat'},
  {ch:'ك', name:'كاف', word:'كلب', emoji:'dog'},
  {ch:'ل', name:'لام', word:'ليمون', emoji:'lemon'},
  {ch:'م', name:'ميم', word:'موز', emoji:'banana'},
  {ch:'ن', name:'نون', word:'نحلة', emoji:'bee'},
  {ch:'ه', name:'هاء', word:'هلال', emoji:'moon'},
  {ch:'و', name:'واو', word:'وردة', emoji:'rose'},
  {ch:'ي', name:'ياء', word:'يد', emoji:'hand'}
];

const EN_LETTERS = [
  {ch:'A', word:'Apple', ar:'تفاحة', emoji:'apple'},
  {ch:'B', word:'Ball', ar:'كورة', emoji:'ball'},
  {ch:'C', word:'Cat', ar:'قطة', emoji:'cat'},
  {ch:'D', word:'Dog', ar:'كلب', emoji:'dog'},
  {ch:'E', word:'Elephant', ar:'فيل', emoji:'elephant'},
  {ch:'F', word:'Fish', ar:'سمكة', emoji:'fish'},
  {ch:'G', word:'Grapes', ar:'عنب', emoji:'grapes'},
  {ch:'H', word:'Horse', ar:'حصان', emoji:'horse'},
  {ch:'I', word:'Ice cream', ar:'آيس كريم', emoji:'icecream'},
  {ch:'J', word:'Juice', ar:'عصير', emoji:'juice'},
  {ch:'K', word:'Kite', ar:'طيّارة ورق', emoji:'kite'},
  {ch:'L', word:'Lion', ar:'أسد', emoji:'lion'},
  {ch:'M', word:'Moon', ar:'قمر', emoji:'moon'},
  {ch:'N', word:'Nose', ar:'أنف', emoji:'nose'},
  {ch:'O', word:'Orange', ar:'برتقالة', emoji:'orange'},
  {ch:'P', word:'Panda', ar:'باندا', emoji:'panda'},
  {ch:'Q', word:'Queen', ar:'ملكة', emoji:'crown'},
  {ch:'R', word:'Rabbit', ar:'أرنب', emoji:'rabbit'},
  {ch:'S', word:'Sun', ar:'شمس', emoji:'sun'},
  {ch:'T', word:'Tree', ar:'شجرة', emoji:'tree'},
  {ch:'U', word:'Umbrella', ar:'شمسية', emoji:'umbrella'},
  {ch:'V', word:'Van', ar:'عربية', emoji:'van'},
  {ch:'W', word:'Watermelon', ar:'بطيخ', emoji:'watermelon'},
  {ch:'X', word:'Box', ar:'صندوق', emoji:'box'},
  {ch:'Y', word:'Yo-yo', ar:'يويو', emoji:'yoyo'},
  {ch:'Z', word:'Zebra', ar:'حمار وحشي', emoji:'zebra'}
];

const NUMBERS = [
  {n:1,  ind:'١',  word:'واحد'},
  {n:2,  ind:'٢',  word:'اتنين'},
  {n:3,  ind:'٣',  word:'تلاتة'},
  {n:4,  ind:'٤',  word:'أربعة'},
  {n:5,  ind:'٥',  word:'خمسة'},
  {n:6,  ind:'٦',  word:'ستة'},
  {n:7,  ind:'٧',  word:'سبعة'},
  {n:8,  ind:'٨',  word:'تمانية'},
  {n:9,  ind:'٩',  word:'تسعة'},
  {n:10, ind:'١٠', word:'عشرة'},
  {n:11, ind:'١١', word:'حداشر'},
  {n:12, ind:'١٢', word:'اتناشر'},
  {n:13, ind:'١٣', word:'تلاتاشر'},
  {n:14, ind:'١٤', word:'أربعتاشر'},
  {n:15, ind:'١٥', word:'خمستاشر'},
  {n:16, ind:'١٦', word:'ستاشر'},
  {n:17, ind:'١٧', word:'سبعتاشر'},
  {n:18, ind:'١٨', word:'تمنتاشر'},
  {n:19, ind:'١٩', word:'تسعتاشر'},
  {n:20, ind:'٢٠', word:'عشرين'}
];

/* الأرقام بالإنجليزي — نفس العشرين رقم */
const EN_NUMBERS = [
  {n:1, word:'One', ar:'واحد'}, {n:2, word:'Two', ar:'اتنين'}, {n:3, word:'Three', ar:'تلاتة'},
  {n:4, word:'Four', ar:'أربعة'}, {n:5, word:'Five', ar:'خمسة'}, {n:6, word:'Six', ar:'ستة'},
  {n:7, word:'Seven', ar:'سبعة'}, {n:8, word:'Eight', ar:'تمانية'}, {n:9, word:'Nine', ar:'تسعة'},
  {n:10, word:'Ten', ar:'عشرة'}, {n:11, word:'Eleven', ar:'حداشر'}, {n:12, word:'Twelve', ar:'اتناشر'},
  {n:13, word:'Thirteen', ar:'تلاتاشر'}, {n:14, word:'Fourteen', ar:'أربعتاشر'}, {n:15, word:'Fifteen', ar:'خمستاشر'},
  {n:16, word:'Sixteen', ar:'ستاشر'}, {n:17, word:'Seventeen', ar:'سبعتاشر'}, {n:18, word:'Eighteen', ar:'تمنتاشر'},
  {n:19, word:'Nineteen', ar:'تسعتاشر'}, {n:20, word:'Twenty', ar:'عشرين'}
];

/* قنوات اليوتيوب — تفتح من المتصفح، مش جوّه التطبيق */
const CHANNELS = [
  {name:'عالم الأطفال', desc:'فيديوهات حيوانات وحروف وأرقام بالعربي', emoji:'abc',
   url:'https://www.youtube.com/@3lam_el2tfal_kids'},
  {name:'يولي كيدز', desc:'أغاني وحكايات يولي البطل الصغير', emoji:'sparkles',
   url:'https://www.youtube.com/@YOLIKIDSTV'}
];

/* الوضوء والصلاة — خطوات مبسطة عن دار الإفتاء المصرية */
const WUDU_STEPS = [
  {k:'w1', img:'w1', t:'أنوي بقلبي وأقول: بسم الله'},
  {k:'w2', img:'w2', t:'أغسل إيديا للمعصمين، وأبدأ باليمين، ٣ مرات'},
  {k:'w3', img:'w3', t:'أتمضمض ٣ مرات'},
  {k:'w4', img:'w4', t:'أستنشق المية بمناخيري وأطلعها، ٣ مرات'},
  {k:'w5', img:'w5', t:'أغسل وجهي كله ٣ مرات'},
  {k:'w6', img:'w6', t:'أغسل إيدي اليمين للمرفق ٣ مرات، وبعدها الشمال'},
  {k:'w7', img:'w7', t:'أمسح رأسي كله بإيديا المبلولة مرة واحدة'},
  {k:'w8', img:'w8', t:'أمسح وداني الاتنين: السبابة جوه والأبهام ورا'},
  {k:'w9', img:'w9', t:'أغسل رجليا للكعبين، وأبدأ باليمين، ٣ مرات'},
  {k:'w10', img:'w10', t:'وفي الآخر أقول دعاء بعد الوضوء'}
];
const PRAYER_STEPS = [
  {k:'s1', img:'s1', t:'أقف مستقبل القبلة، وأرفع إيديا وأقول: الله أكبر'},
  {k:'s2', img:'s2', t:'أحط إيدي اليمين على الشمال على صدري، وأقرأ الفاتحة'},
  {k:'s3', img:'s3', t:'أركع وأقول: سبحان ربي العظيم'},
  {k:'s4', img:'s4', t:'أقوم من الركوع وأقول: سمع الله لمن حمده، ربنا ولك الحمد'},
  {k:'s5', img:'s5', t:'أسجد وأقول: سبحان ربي الأعلى'},
  {k:'s6', img:'s6', t:'أقعد بين السجدتين وأقول: رب اغفر لي'},
  {k:'s7', img:'s7', t:'في آخر الصلاة أقعد وأقرأ التشهد'},
  {k:'s8', img:'s8', t:'أسلم على اليمين وعلى الشمال'}
];
const PRAYER_TIMES = [
  {k:'t1', name:'الفجر', rakat:2, when:'قبل ما الشمس تطلع', emoji:'moon'},
  {k:'t2', name:'الظهر', rakat:4, when:'بعد ما الشمس تزول', emoji:'sun'},
  {k:'t3', name:'العصر', rakat:4, when:'في آخر النهار', emoji:'sun'},
  {k:'t4', name:'المغرب', rakat:3, when:'بعد ما الشمس تغيب', emoji:'sun'},
  {k:'t5', name:'العشاء', rakat:4, when:'في أول الليل', emoji:'moon'}
];
