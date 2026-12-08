/* ============================================================
   NIZWA TAMILAR SANGAMAM — site content
   Edit this one file to add news, events and wishes.
   Newest news first. Dates: YYYY-MM-DD.
   cat: "festival" | "meeting" | "kids" | "community" | "wishes"
   ============================================================ */

window.NTS = {

  /* Next big festival — drives the countdown on the Home page.
     TODO: replace the date with the confirmed Pongal Thiruvizha 2027 programme date and time (Oman time). */
  nextFestival: {
    ta: "பொங்கல் திருவிழா 2027",
    en: "Pongal Thiruvizha 2027",
    date: "2027-01-14T16:00:00+04:00",
    noteTa: "தேதி விரைவில் உறுதி செய்யப்படும்",
    noteEn: "Programme date to be confirmed"
  },

  news: [
    {
      date: "2026-12-03", cat: "festival",
      ta: "பொங்கல் திருவிழா 2027 – கலைநிகழ்ச்சி குழு கலந்தாய்வு",
      en: "Pongal 2027 – cultural programme team meets online",
      bodyTa: "பொங்கல் திருவிழா 2027 க்கான கலைநிகழ்ச்சி குழுவின் இணையவழி கலந்தாய்வு கூட்டம் நடைபெற்றது. நடனம், பாடல், நாடகம் – உங்கள் குழந்தைகளின் பங்கேற்பை இப்போதே பதிவு செய்யுங்கள்!",
      bodyEn: "The cultural programme team for Pongal Thiruvizha 2027 held its online planning meeting. Dance, songs, drama – register your children's participation now!"
    },
    {
      date: "2026-12-02", cat: "meeting",
      ta: "வழிகாட்டுதல் குழு (Steering Committee) கூட்டம்",
      en: "Steering Committee meeting for Pongal 2027",
      bodyTa: "பொங்கல் திருவிழா 2027 க்கான ஏற்பாடுகள் குறித்து வழிகாட்டுதல் குழுவின் கலந்தாய்வு கூட்டம் நடைபெற்றது.",
      bodyEn: "The Steering Committee met to plan the arrangements for Pongal Thiruvizha 2027 – venue, programme, food and volunteers."
    },
    {
      date: "2026-12-02", cat: "wishes",
      ta: "வாழ்த்தலாம் வாங்க!",
      en: "Come, let's wish them!",
      bodyTa: "இந்த வாரம் பிறந்த நாள் காணும் நம் குடும்ப உறுப்பினர்களுக்கு நிஸ்வா தமிழர் சங்கமம் சார்பாக இனிய பிறந்த நாள் வாழ்த்துகள்!",
      bodyEn: "Warm birthday wishes from Nizwa Tamilar Sangamam to every member of our family celebrating this week!"
    },
    {
      date: "2026-11-30", cat: "kids",
      ta: "குழந்தைகள் தினம் – சூப்பர் சிங்கர்",
      en: "Children's Day – Super Singer",
      bodyTa: "குழந்தைகள் தினத்தை முன்னிட்டு நடந்த சூப்பர் சிங்கர் நிகழ்ச்சியில் நம் இளம் குரல்கள் மேடையை அலங்கரித்தன. பாடிய அனைத்து குழந்தைகளுக்கும் பாராட்டுகள்!",
      bodyEn: "Our young voices lit up the stage at the Children's Day Super Singer. Congratulations to every child who sang!"
    },
    {
      date: "2026-12-01", cat: "community",
      ta: "பொங்கல் 2027 – தன்னார்வலர்கள் தேவை",
      en: "Pongal 2027 – volunteers wanted",
      bodyTa: "அலங்காரம், உணவு, மேடை, புகைப்படம் – உங்களால் இயன்ற பணியில் கைகொடுங்கள். தொடர்பு பக்கத்தில் பதிவு செய்யுங்கள்.",
      bodyEn: "Decoration, food, stage, photography – lend a hand where you can. Sign up on the Contact page."
    }
  ],

  /* Upcoming and recent events (Events page + Home). status: "upcoming" | "past" */
  events: [
    { date: "2027-01-14", status: "upcoming", icon: "pongal",
      ta: "பொங்கல் திருவிழா 2027", en: "Pongal Thiruvizha 2027",
      placeTa: "நிஸ்வா (இடம் விரைவில்)", placeEn: "Nizwa (venue to be announced)",
      descTa: "பொங்கல் வைத்தல், கோலப் போட்டி, கலைநிகழ்ச்சிகள், குழந்தைகள் விளையாட்டுகள், தமிழர் விருந்து.",
      descEn: "Pongal cooking, kolam contest, cultural shows, children's games and a Tamil feast." },
    { date: "2026-12-03", status: "past", icon: "meet",
      ta: "கலைநிகழ்ச்சி குழு கூட்டம்", en: "Cultural team meeting",
      placeTa: "இணையவழி", placeEn: "Online",
      descTa: "பொங்கல் 2027 நிகழ்ச்சி நிரல் திட்டமிடல்.", descEn: "Planning the Pongal 2027 programme." },
    { date: "2026-12-02", status: "past", icon: "meet",
      ta: "வழிகாட்டுதல் குழு கூட்டம்", en: "Steering Committee meeting",
      placeTa: "நிஸ்வா", placeEn: "Nizwa",
      descTa: "பொங்கல் 2027 ஏற்பாடுகள்.", descEn: "Pongal 2027 arrangements." },
    { date: "2026-11-30", status: "past", icon: "kids",
      ta: "குழந்தைகள் தினம் – சூப்பர் சிங்கர்", en: "Children's Day – Super Singer",
      placeTa: "நிஸ்வா", placeEn: "Nizwa",
      descTa: "குழந்தைகளுக்கான பாட்டுப் போட்டி.", descEn: "A singing contest for our children." }
  ],

  /* Social links and contact. TODO: add the association's real email / WhatsApp number. */
  contact: {
    facebook: "https://www.facebook.com/61571417621289/",
    instagram: "https://www.instagram.com/nizwatamilarsangamam/",
    email: "",          // TODO e.g. "nizwatamilarsangamam@gmail.com"
    whatsapp: "",       // TODO international format without +, e.g. "9689XXXXXXX"
    placeTa: "நிஸ்வா, அத் தாகிலியா, ஓமன் சுல்தானகம்",
    placeEn: "Nizwa, Ad Dakhiliyah, Sultanate of Oman"
  }
};
