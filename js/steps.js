// Dizaynga moslashadigan tikish texnologiyasi (ketma-ketlik).
// Har bir bosqich: sarlavha, matn, maslahatlar, 3D da ta'kidlanadigan qismlar, kamera ko'rinishi, taxminiy vaqt.
import { FABRICS, FITS } from './pattern.js';

export function buildSteps(d, dr) {
  const fab = FABRICS[d.fabric];
  const I = dr.info;
  const S = [];
  const add = (o) => S.push({ tips: [], parts: [], view: 'front', time: 10, ...o });
  const sleeveless = d.sleeve === 'yoq';
  const circle = d.skirt === 'klyosh' || d.skirt === 'yarimKlyosh';
  const openSleeve = !sleeveless && (d.fit === 'erkin' || fab.stretch);
  const silk = d.fabric === 'shoyi';

  add({
    title: "Matoni tayyorlash (dekatirovka)",
    time: 30,
    text: {
      paxta: "Matoni iliq suvda yuving yoki 1 soat namlab, tekis yoyib quriting. Paxta birinchi yuvishda 3–5% kirishadi — buni hozir qilmasangiz, tayyor ko'ylak qisqaradi.",
      shoyi: "Shoyini sovuq suvda chayib, siqmasdan sochiqqa o'rab quriting. Dog' qolmasligi uchun suvni butun matoga bir tekis surting.",
      trikotaj: "Trikotajni yuvib, cho'zmasdan stolda tekis quriting. Osib quritmang — cho'zilib qoladi.",
      jun: "Junni teskari tomonidan nam doka orqali butun yuzasini bug'lang va 2–3 soat tekis yotqizib qo'ying.",
    }[d.fabric],
    tips: [
      "Matoning yuz va teskari tomonini aniqlang, teskari tomonga bo'r bilan kichik «×» belgi qo'ying.",
      "Tanda ip (ip yo'nalishi) mato chetiga (kromkaga) parallel. Barcha bo'laklardagi strelka shu yo'nalishda bo'ladi.",
      d.print === 'atlas' ? "Atlas/adras naqshi bir yo'nalishli: barcha bo'laklarni naqsh tepaga qaragan holda joylang, old va orqa markazni naqsh o'rtasiga to'g'rilang." : "Bir yo'nalishli tukli yoki naqshli matoda barcha bo'laklar bir tomonga qaratib joylanadi.",
    ],
  });

  add({
    title: "Andozani chop etish va tekshirish",
    time: 20,
    text: "«Andozani yuklab olish (SVG 1:1)» tugmasi bilan faylni oling va plotterda yoki A4 qog'ozlarda 100% masshtabda chop eting. Har varaqdagi 10×10 sm nazorat kvadratini chizg'ich bilan o'lchang — 10 sm bo'lmasa, printer masshtabini to'g'rilang.",
    tips: [
      "Andozada chok haqlari allaqachon qo'shilgan: tashqi qalin chiziq — kesish chizig'i, ichki uzuq chiziq — tikish chizig'i.",
      `Yon choklar: ${dr.checks[0].text}.`,
      "Old va orqa yelka choklarini, yon choklarni qog'ozda ustma-ust qo'yib solishtiring — uzunliklar mos bo'lishi kerak.",
    ],
  });

  add({
    title: "Matoga joylash va bichish",
    parts: ['all'],
    time: 40,
    text: `Matoni uzunasiga yuz tomonini ichkariga qilib ikki buklang (buklangan eni ${dr.layout ? dr.layout.HW : (d.fabricWidth / 2)} sm). «Matoga joylash» bo'limidagi sxema bo'yicha bo'laklarni joylang: «BUKLAMA» belgili tomoni mato buklamasiga tegib tursin. Ip yo'nalishi strelkasining ikki uchidan mato chetigacha masofa bir xil bo'lishi shart.`,
    tips: [
      "Avval hammasini joylab to'g'nag'ichlang, keyin kesing — oxirida joy yetmay qolishi mumkin.",
      "Nazorat kertiklarini (nadsechka) 0.5 sm dan chuqur qilmang.",
      circle ? "Klyosh bo'laklarida bel yoyini kesishdan oldin bir marta chizib, lenta bilan aylanasini tekshiring." : "Katta bo'laklardan boshlang, kichik bo'laklarni (obtachka, yoqa) bo'shliqlarga joylang.",
      silk ? "Shoyi sirpanadi: stolga qog'oz yozib, mato bilan birga kesing yoki rolikli pichoq ishlating." : "Qaychini stoldan ko'tarmay, uzun harakatlar bilan kesing.",
    ],
  });

  add({
    title: "Belgilash: vitochkalar, nazorat nuqtalari",
    parts: ['darts'],
    time: 20,
    text: `Vitochka uchlarini, ko'krak markazini (BP) va kertiklarni matoning teskari tomoniga o'tkazing: kopirovka g'ildiragi, ingichka bo'r yoki quruq sovun bilan. Ko'krak vitochkasi chuqurligi ${I.dd.toFixed(1)} sm, bel vitochkalari: orqa ${I.db.toFixed(1)} sm, old ${I.df.toFixed(1)} sm.`,
    tips: ["Och rangli va yupqa matolarda bo'r o'rniga qo'lda «ko'chirma chok» (ilmoqli belgi) ishlating — yuzida iz qolmaydi."],
  });

  add({
    title: "Dublerin (yelimli qistirma) yopishtirish",
    parts: d.neckline === 'yoqa' ? ['neck', 'collar'] : ['neck'],
    time: 15,
    text: `Obtachkalarga${d.neckline === 'yoqa' ? ", ustki yoqalarga" : ''} va orqa markazning molniya qismiga (2 sm kenglikdagi tasma, ${I.zipLen} sm) dublerinni yopishtiring. Dazmolni surmang — 10–12 soniya bosib, ko'tarib, keyingi joyga o'ting.`,
    tips: [
      `Dazmol: ${fab.iron}.`,
      fab.stretch ? "Trikotaj uchun cho'ziluvchan (trikotaj asosli) dublerin oling." : "Dublerin matodan yengilroq bo'lishi kerak — aks holda bo'yin qotib qoladi.",
      "Yopishtirgandan keyin bo'lak sovuguncha tekis yotsin (5 daqiqa), aks holda qiyshayadi.",
    ],
  });

  add({
    title: "Qirqimlarga ishlov berish",
    parts: ['seams'],
    time: 20,
    text: fab.stretch
      ? "Trikotajda bo'laklarni to'g'ridan-to'g'ri 4 ipli overlokda biriktirish mumkin — chok ham, ishlov ham bitta harakatda bo'ladi."
      : silk
        ? "Shoyida yon va yelka choklarini «fransuz choki» bilan tiking: avval yuzma-yuz emas, teskarisi bilan 0.5 sm, qirqib, ag'darib, 1 sm ga yana tiking. Overlok kerak emas."
        : "Yelka, yon, orqa markaz va yubka yon qirqimlarini alohida-alohida overlok (yoki zigzag) bilan ishlang. Bo'yin, yeng o'mizi va bel qirqimlarini hozircha ishlamang.",
    tips: [`Mashina: igna ${fab.needle}, chok uzunligi ${fab.stitch}.`],
  });

  add({
    title: "Vitochkalarni tikish",
    parts: ['darts'],
    time: 25,
    text: "Vitochkani keng tomonidan boshlab uchiga qarab tiking. Oxirgi 1 sm ni buklama chetidan deyarli tashqariga chiqib tiking va iplarni bog'lab qo'ying (uchida orqaga tikmang — «pufak» hosil bo'ladi).",
    tips: [
      "Dazmollash: bel vitochkalari — markazga, ko'krak vitochkasi — pastga qaratib.",
      "Vitochka uchini dazmollashda yumaloq yostiqcha (dazmol «jambon»i) ustida bosing — ko'krak shakli chiroyli chiqadi.",
    ],
  });

  add({
    title: "Smetka va 1-primerka",
    parts: ['seams'],
    view: 'side',
    time: 40,
    text: "Yelka, yon va bel choklarini yirik qo'l chok (smetka) yoki mashinaning eng uzun chokida (5 mm) vaqtincha biriktiring va kiyib ko'ring. Hali hech narsani qirqmang.",
    tips: [
      "Ko'krak vitochkasi uchi BP dan 2–2.5 sm oldin tugashi kerak.",
      "Yelkadan ko'krakka qiyshiq burmalar → yelka qiyaligini 0.5–1 sm o'zgartiring.",
      "Orqada belga gorizontal burma → orqa bel uzunligini burma chuqurligiga qisqartiring.",
      "Yon chok oldinga yoki orqaga og'sa → balans buzilgan: old yoki orqa bo'lakni yelkada ko'taring.",
      "Etak uzunligini shu yerda belgilang (poyabzal bilan).",
    ],
  });

  add({
    title: "Yelka choklari",
    parts: ['shoulder'],
    time: 10,
    text: `Old va orqa bo'laklarni yuzma-yuz qo'yib, yelka chokini ${d.seam} sm da tiking. Orqa yelka 0.5 sm uzunroq — uni oldingisiga «posadka» qilib (biroz kirishtirib) tiking: orqa bo'lak pastda tursin, mashina o'zi kirishtiradi.`,
    tips: ["Chokni yorib dazmollang (yoki overlokdan keyin orqaga yotqizing)."],
  });

  // ------ BO'YIN ------
  const neckCommon = [
    "Chok haqini 0.5 sm gacha qirqing, egri joylarda har 1–1.5 sm da chokkacha 2 mm yetmay kertiklar qiling.",
    "Obtachkani chok haqlari bilan birga 2 mm dan bostirib tiking (prostrochka) — obtachka tashqariga chiqmaydi.",
  ];
  if (d.neckline === 'yoqa') {
    add({
      title: "Yoqani tayyorlash",
      parts: ['collar'],
      time: 30,
      text: "Ustki (dublerinli) va ostki yoqani yuzma-yuz qo'yib, tashqi qirrasi bo'ylab 0.7 sm da tiking. Chok haqini 0.3 sm qoldirib qirqing, dumaloq joylarini kertib, ag'daring.",
      tips: [
        "Dazmollashda ostki yoqani 1–2 mm ichkariga surib qo'ying (kant) — chok tashqaridan ko'rinmaydi.",
        "Ikki yoqa yarmi bir xil ekanini ustma-ust qo'yib tekshiring.",
      ],
    });
    add({
      title: "Yoqani bo'yinga ulash",
      parts: ['collar', 'neck'],
      time: 35,
      text: "Yoqalarni ko'ylak bo'yni yuz tomoniga old markazda uchma-uch, orqa markazdan 1.5 sm (molniya chok haqi) qoldirib smetka qiling. Ustidan obtachkani yuzma-yuz qo'yib, bo'yin bo'ylab 1 sm da tiking.",
      tips: neckCommon.concat(["Yelka chokidagi kertik yoqadagi kertikka to'g'ri kelishi kerak."]),
    });
  } else {
    add({
      title: "Bo'yin o'yig'ini obtachka bilan ishlash",
      parts: ['neck'],
      time: 35,
      text: "Old va orqa obtachkalarni yelkada ulab, tashqi (pastki) chetini overloklang. Obtachkani ko'ylak bo'yniga yuzma-yuz qo'yib, 1 sm da tiking.",
      tips: [
        d.neckline === 'v' ? "V-ning uchida chok uzunligini 1.5 mm ga kamaytiring, uchiga chokkacha 1 mm yetmay to'g'ri kesik qiling." : null,
        d.neckline === 'kvadrat' ? "Kvadrat burchaklarida ignani matoda qoldirib, burilib tiking; burchakka diagonal kesik qiling (chokkacha 1 mm)." : null,
        ...neckCommon,
      ].filter(Boolean),
    });
  }

  // ------ YENGLAR ------
  if (sleeveless) {
    add({
      title: "Yon choklar",
      parts: ['side'],
      view: 'side',
      time: 15,
      text: `Yon choklarni qo'ltiqdan belgacha ${d.seam} sm da tiking, yorib dazmollang.`,
    });
    add({
      title: "Yeng o'mizini qiyshiq bekka bilan ishlash",
      parts: ['armhole'],
      view: 'side',
      time: 35,
      text: `Ko'ylak matosidan 45° burchakda 3.5 sm enli tasma kesing (har o'miz uchun ~${(I.armLen + 5).toFixed(0)} sm). Uni o'mizga yuzma-yuz qo'yib 0.7 sm da tiking, ichkariga to'liq ag'darib, 0.5 sm buklab, chetidan 2 mm qoldirib bostiring.`,
      tips: ["Bekkani tikishda biroz tortib turing — o'miz ichkariga yaxshi yotadi va «quloq» bo'lib chiqmaydi."],
    });
  } else if (openSleeve) {
    add({
      title: "Yengni ochiq usulda o'rnatish",
      parts: ['sleeves', 'armhole'],
      view: 'side',
      time: 35,
      text: "Yon choklar tikilmasdan oldin yeng boshini o'mizga yuzma-yuz qo'ying: yeng boshi o'rtasidagi kertik — yelka chokiga, bitta kertik — oldga, ikkitasi — orqaga. Yeng tomondan qarab tiking.",
      tips: [`Yeng boshi posadkasi ${(I.sleeve.capLen - I.armLen).toFixed(1)} sm — asosan yeng tepasiga, kertiklar oralig'iga taqsimlang.`],
    });
    add({
      title: "Yon chok va yeng chokini birga tikish",
      parts: ['side', 'sleeves'],
      view: 'side',
      time: 20,
      text: "Yeng etagidan qo'ltiqqacha, so'ngra belgacha bitta uzluksiz chiziq bilan tiking. Qo'ltiq choklari ustma-ust tushishi kerak.",
    });
  } else {
    add({
      title: "Yon choklar",
      parts: ['side'],
      view: 'side',
      time: 15,
      text: `Ko'ylak lifining yon choklarini ${d.seam} sm da tiking, yorib dazmollang.`,
    });
    add({
      title: "Yengni tayyorlash (posadka)",
      parts: ['sleeves'],
      view: 'side',
      time: 25,
      text: `Yeng chokini tiking va yorib dazmollang. Yeng boshida kertiklar oralig'ida chetidan 0.7 va 1.2 sm da ikki qator yirik chok (5 mm) yuring. Iplarni tortib, yeng boshini o'miz uzunligiga (${I.armLen.toFixed(1)} sm) keltiring — posadka ${(I.sleeve.capLen - I.armLen).toFixed(1)} sm.`,
      tips: ["Posadkani bir tekis taqsimlab, yeng boshini dazmolda «bug'» bilan shakllantiring — burmalar yo'qoladi, faqat hajm qoladi."],
    });
    add({
      title: "Yengni o'mizga o'rnatish",
      parts: ['sleeves', 'armhole'],
      view: 'side',
      time: 35,
      text: "Yengni ko'ylak ichiga yuzma-yuz kiriting: qo'ltiq choklari, yelka choki va old/orqa kertiklar mos tushsin. To'g'nag'ichlab, avval smetka qiling, keyin yeng tomondan 1 sm da tiking.",
      tips: [
        "Kiyib ko'ring: yeng biroz oldinga qarab osilishi kerak (qo'lning tabiiy holati).",
        "Chok haqlarini birga overloklab, yeng tomonga yotqizing.",
      ],
    });
  }

  // ------ YUBKA ------
  if (d.skirt === 'burmali') {
    add({
      title: "Yubkani burmalash",
      parts: ['skirt', 'waist'],
      time: 30,
      text: "Yubka yon choklarini tiking (orqa markazni molniya uchun ochiq qoldiring). Bel qirqimidan 0.7 va 1.3 sm da ikki qator eng uzun chok yuring, uchlarida iplarni uzun qoldiring. Pastki iplarni tortib, yubka belini lif beli uzunligiga yig'ing.",
      tips: ["Burmalarni yon choklar va markaz bo'yicha 4 qismga bo'lib, har qismga teng taqsimlang."],
    });
  } else if (circle) {
    add({
      title: "Klyosh yubkani yig'ish",
      parts: ['skirt'],
      time: 25,
      text: "Yubka bo'laklarining yon choklarini tiking. Bel chizig'iga kromka lenta (staylent) yopishtiring yoki 1 sm da mustahkamlovchi chok yuring — qiyshiq ip cho'zilib ketmasin.",
      tips: ["Yon choklar qiyshiq ipga yaqin: tikishda matoni tortmang, ostidan qog'oz qo'ying."],
    });
  } else {
    add({
      title: "Yubka vitochkalari va yon choklari",
      parts: ['skirt', 'darts'],
      time: 25,
      text: `Yubka vitochkalarini tikib, markazga qarab dazmollang. Yon choklarni bel kertiklarini moslab tiking.${d.skirt === 'tugri' && I.skirtLen > 50 ? " Orqa markazda shlitsa joyini molniyadan pastga qoldiring." : ''}`,
    });
  }

  add({
    title: "Lif va yubkani belda ulash",
    parts: ['waist'],
    time: 20,
    text: "Yubkani lifga yuzma-yuz qo'yib, yon choklar, old markaz va vitochkalarni (lif va yubka vitochkalari bir chiziqda) moslab to'g'nag'ichlang va 1.5 sm da tiking. Chok haqlarini birga overloklab, lif tomonga dazmollang.",
    tips: [`Hisob bo'yicha bel choki: ${(2 * (I.frontWS + I.backWS)).toFixed(1)} sm — lif va yubkada bir xil.`],
  });

  add({
    title: "Yashirin molniya o'rnatish",
    parts: ['zip'],
    view: 'back',
    time: 40,
    text: `Orqa markazga ${I.zipLen} sm yashirin molniya. Molniya tishlarini dazmol bilan yoyib oling (past haroratda). Maxsus yashirin molniya lapkasi bilan har tomonini tishga maksimal yaqin tiking: molniya bo'yin chetidan 1.5 sm pastdan boshlanadi. So'ng oddiy lapka bilan molniya ostidan etakkacha orqa markaz chokini tiking.`,
    tips: [
      "Bel chokining ikki tomoni molniya yopilganda aniq bir chiziqda bo'lishi kerak — avval bel chokida belgi qo'yib oling.",
      d.skirt === 'tugri' && I.skirtLen > 50 ? "Shlitsa: chap tomon qanotini o'ngining ustiga yotqizib, yuqori diagonal chetini bostiring." : "Chokni yorib dazmollang.",
    ],
  });

  add({
    title: "Obtachkani molniyaga mahkamlash",
    parts: ['neck', 'zip'],
    view: 'back',
    time: 15,
    text: "Obtachka uchlarini molniya lentasi ustiga buklab, qo'lda yashirin chok bilan tiking. Bo'yin tepasiga ichkaridan kichik ilgak (kryuchok) qadang.",
    tips: ["Obtachkani yelka choklariga ichkaridan 2–3 qo'l chok bilan «bog'lab» qo'ying — tashqariga chiqmaydi."],
  });

  if (!sleeveless) {
    add({
      title: "Yeng etagini ishlash",
      parts: ['sleeves'],
      view: 'side',
      time: 15,
      text: `Yeng etagini ${d.sleeve === 'kalta' ? 2.5 : 3} sm buklab dazmollang, qirqimini overloklab yoki 0.5 sm ichkariga qayirib, mashinada yoki yashirin qo'l chok bilan tiking.`,
    });
  }

  add({
    title: circle ? "Etakni tekislash va ishlash" : "Etakni ishlash",
    parts: ['hem'],
    time: circle ? 60 : 30,
    text: circle
      ? "Ko'ylakni kamida 24 soat ilib qo'ying — qiyshiq ip joylari cho'zilib, etak notekis bo'ladi. So'ng manekinda poldan bir xil balandlikda (o'lchagich bilan) etak chizig'ini belgilab, ortiqchasini qirqing. Etakni 0.5 sm dan ikki marta buklab ingichka chok bilan ishlang."
      : `Primerkada belgilangan chiziq bo'yicha etakni ${d.hem} sm buklang. Qirqimni overloklab, yashirin (potayniy) chok bilan qo'lda yoki maxsus lapkada tiking.`,
    tips: [
      d.skirt === 'trapetsiya' ? "Trapetsiya etagi biroz egri: buklashdan oldin chok haqi bo'ylab yirik chok yurib, ortiqcha hajmni tortib oling." : null,
      "Yuz tomonida chok ko'rinmasligi uchun har ignada matodan faqat 1–2 ip oling.",
    ].filter(Boolean),
  });

  add({
    title: "Yakuniy dazmollash va sifat nazorati",
    parts: ['all'],
    time: 25,
    text: "Ip qoldiqlarini qirqing, smetka iplarini olib tashlang. Ko'ylakni teskari tomondan, choklarni dazmol yostiqchasida bosib dazmollang.",
    tips: [
      "Tekshiring: yon choklar tik tushadimi, bel choki gorizontalmi, molniya silliq yopiladimi.",
      "Vitochka uchlari bo'rtib turmasligi, yeng boshida burmalar yo'qligi.",
      "Etak poldan hamma joyda bir xil balandlikda.",
    ],
  });

  return S;
}
