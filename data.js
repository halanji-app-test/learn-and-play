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
