/* ============================================================
   TABERNACLE STUDY — ENHANCEMENTS (additive; loads last, changes no existing code)
   1. HISTORY view  : Israel→Egypt→430yrs→Moses→10 plagues→Sinai→design→comparisons
   2. GLOSSARY      : click any difficult word for a 1–2 sentence meaning (EN + తెలుగు)
   3. VERSE HOVER   : hover/tap a Bible reference to read the verse (KJV)
   4. BACK BUTTON   : floating pill that does real browser history.back()
   5. PHOTOS        : realistic photos (Timna Park replica, Doré, paintings) on topic pages
   ============================================================ */
(function(){
"use strict";
if (typeof window.TABERNACLE_ENHANCED !== "undefined") return;
window.TABERNACLE_ENHANCED = true;

const TE = (typeof LANG !== "undefined" && LANG === "te");
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]));

/* ------------------------------------------------------------
   1. PHOTO MAP — local files in ./images/ (bundled with this zip)
   ------------------------------------------------------------ */
const PHOTOS = {
  1:["tabernacle-overview","Full-size replica of the Tabernacle, Timna Park, Israel — the real dimensions of Exodus 27."],
  2:["tabernacle-front","The one gate of the court, on the east — wide enough for all of Israel to come in."],
  4:["sanctuary-outer","The sanctuary tent: unremarkable outside, all gold inside — like Isaiah's suffering servant."],
  5:["eden","The Garden of Eden — God's first dwelling with man (painting, Metropolitan Museum of Art)."],
  6:["courtyard","Looking across the outer court toward the sanctuary: altar, laver, and the one door."],
  7:["tabernacle-overview","Court 100×50 cubits (≈45×22.5 m), tent 30×10×10 — drawn to scale in Exodus 27."],
  8:["tabernacle-front","The gate, 20 cubits wide, woven in blue, purple, scarlet and white — four colours, one door."],
  9:["courtyard","The white linen fence, five cubits high — righteousness surrounding God's house."],
  10:["sanctuary-outer","Four layers of coverings: the beauty is on the inside, the weatherproofing on the outside."],
  11:["bronze-altar","Bronze altar of burnt offering — full-size replica at Timna Park, Israel."],
  12:["laver","The bronze laver between the altar and the tent — priests washed here before serving."],
  13:["lampstand","Golden lampstand — seven-branched, beaten from one talent of pure gold."],
  14:["showbread-table","Table of showbread — twelve loaves, fresh every Sabbath, in God's presence."],
  15:["incense-altar","Golden altar of incense — closest furnishing to the throne, picture of intercession."],
  16:["ark","The Ark of the Covenant inside the Most Holy Place — replica at Timna Park."],
  17:["ark","The Mercy Seat — solid gold lid with two cherubim, where God met man above the blood."],
  18:["bronze-altar","Gold near the presence, bronze under judgment, silver for redemption at the foundation."],
  19:["tabernacle-front","Blue, purple, scarlet and white — the same gospel in colour at every doorway."],
  20:["sanctuary-inside","Fine twined linen — white righteousness within and around the sanctuary."],
  21:["sanctuary-outer","Acacia wood — the tough desert tree God chose to frame His house."],
  22:["sanctuary-outer","Rams' skins dyed red and weatherproof hides — the plain outer covering."],
  23:["incense-altar","Oil for the light, anointing oil for the priests, incense for the golden altar."],
  24:["high-priest","The High Priest in full garments — replica display, Timna Park, Israel."],
  25:["high-priest","High Priest's eight garments, made 'for glory and for beauty' (Ex 28:2)."],
  26:["breastplate","Breastplate with twelve stones — all Israel on the High Priest's heart."],
  27:["breastplate","The Urim and Thummim were carried in the fold of the breastplate, over the heart."],
  28:["high-priest","Consecration: washed, clothed, anointed, blood-marked — then seven days of waiting."],
  29:["priest-robes","Priestly garments — from the Jewish Encyclopedia illustration set."],
  30:["fifth-plague","The Fifth Plague of Egypt (Turner) — judgment falling so redemption could proceed; the burnt offering ascended wholly to God morning and evening."],
  31:["showbread-table","Fine flour, oil and salt — the fruit of daily labour returned to God with thanks."],
  32:["showbread-table","The peace offering: the one sacrifice the worshipper ate, in God's presence."],
  33:["bronze-altar","Blood sprinkled on the altar's horns — for even the sins we did not notice."],
  34:["bronze-altar","The guilt offering: a ram plus restitution in full, plus one fifth."],
  35:["bronze-altar","'The life of the flesh is in the blood' — Lev 17:11, the altar's one message."],
  36:["sanctuary-inside","The Day of Atonement: one man, one day, one veil, one blood."],
  37:["sanctuary-inside","Two goats: one died before the LORD, one carried the sins into the wilderness."],
  38:["sanctuary-inside","Once a year the High Priest went behind the veil — 'that he die not' (Lev 16:2)."],
  39:["ark","Blood sprinkled seven times on the Mercy Seat — between the law and the glory."],
  40:["ark","Atonement: complete, personal, exact — the whole gospel in one ceremony."],
  41:["tabernacle-overview","'The Word was made flesh and tabernacled among us' — John 1:14."],
  42:["bronze-altar","Christ our Passover is sacrificed for us — the altar's final Lamb."],
  43:["high-priest","Jesus, our great High Priest — Hebrews 4:14–16."],
  44:["sanctuary-outer","A new and living way through the veil — Hebrews 10:20."],
  45:["sanctuary-inside","'The veil of the temple was rent in twain from the top to the bottom' — Mt 27:51."],
  46:["sanctuary-inside","Hebrews 8–10: the copy served until the reality came."],
  47:["tabernacle-overview","'According to all that the LORD commanded Moses, so made they it.'"],
  48:["breastplate","Bezalel and Oholiab — the first men Scripture says were filled with the Spirit."],
  49:["tabernacle-overview","The glory-cloud filled the tabernacle — God's own approval of the work."],
  50:["tabernacle-overview","The camp in four divisions, the tabernacle at the centre of them all."],
  51:["courtyard","Each tribe had its appointed place, facing God's presence at the centre."],
  52:["sanctuary-outer","Shiloh: the tent's home for about 300 years of the judges."],
  53:["sanctuary-inside","Samuel by the lamp of God that was going out — one boy still listening."],
  54:["ark","David dancing before the ark — undignified joy in God's presence."],
  55:["solomon-temple","Solomon's Temple — the tent made permanent, twice the size, filled with gold."],
  56:["solomon-temple","From tent to temple: forms changed, the presence continued."],
  57:["sanctuary-inside","Holiness was spatially taught: fence, veil, and a Most Holy Place."],
  58:["tabernacle-overview","'My presence shall go with thee' — the tent's whole reason for being."],
  59:["expulsion-eden","Sin separates: cherubim and a flaming sword barred the way back to Eden."],
  60:["laver","Cleansing and consecration: water, blood, oil — a full protocol for approaching God."],
  61:["showbread-table","Fellowship with God: bread always on the table, lamps always burning."],
  62:["sanctuary-inside","Access to God: once a year for one man; now, always, for every believer."],
  63:["sanctuary-inside","'Your body is the temple of the Holy Ghost' — the Most Holy Place relocated."],
  64:["sanctuary-inside","The cloud that filled the tent now fills the believer."],
  65:["sanctuary-inside","Holiness is maintained daily — lamps trimmed, ashes removed, washings repeated."],
  66:["lampstand","Worship in spirit and truth — no mountain required, just the Father sought."],
  67:["sanctuary-inside","'There I will meet with thee, and I will commune with thee' — Ex 25:22."],
  68:["jerusalem-model","Jerusalem — the city around the temple; the church: an habitation of God through the Spirit."],
  69:["sanctuary-outer","Living stones — cut, shaped and fitted around the Cornerstone."],
  70:["high-priest","A royal priesthood — every believer serving under the one High Priest."],
  71:["courtyard","Corporate worship: courts wide enough for families, a nation around one tent."],
  72:["sanctuary-inside","The true tabernacle, which the Lord pitched, and not man — Heb 8:2."],
  73:["sanctuary-inside","Hebrews: the tent was a parable for the present age."],
  74:["eden","The tabernacle of God is with men — Rev 21:3, the Bible's last great promise."],
  75:["eden","God dwelling with humanity forever: Eden restored, city-sized."],
  76:["tabernacle-overview","Types and shadows — signposts pointing to Christ, the substance."],
  77:["ten-commandments","Old covenant written on stone; new covenant written on hearts."],
  78:["tabernacle-overview","Symbolism disciplined by revelation: the pattern was shown on the mount."],
  79:["israel-egypt","Israel's 430 years in Egypt — from a family of seventy to a nation."],
  80:["tabernacle-overview","Five books, one tent — from blueprint (Exodus) to glory (Revelation)."]
};

/* ------------------------------------------------------------
   2. HISTORY VIEW — the story of Israel and the Tabernacle
   ------------------------------------------------------------ */
const HIST = [
 {t:"Why Israel went to Egypt", te:"ఇశ్రాయేలీయులు ఐగుప్తుకు ఎందుకు వెళ్లారు", img:"israel-egypt", imgcap:"The Exodus from Egypt (painting).",
  en:"A famine hit the whole ancient world. God had already positioned Joseph — sold as a slave by his brothers, then raised to be Pharaoh's second-in-command — to store Egypt's grain. Jacob's family, just 70 people, came down to Egypt to buy food and were given the rich land of Goshen. What began as rescue became, generations later, bondage.",
  tel:"ప్రాచీన ప్రపంచమంతా కరువు తీవ్రమైంది. తన సోదరులు బానిసగా అమ్మిన యోసేపును దేవుడు ఐగుప్తు ఫిర్మాను కంటే రెండో స్థానానికి ఎత్తి, ధాన్యాన్ని దాచేలా చేశాడు. యాకోబు కుటుంబం — కేవలం 70 మంది — ఆహారం కోసం ఐగుప్తుకు వచ్చి, గోషేను దేశం పొందారు. రక్షణగా మొదలైనది తరతరాల తర్వాత బానిసత్వంగా మారింది.",
  refs:["Gen 37","Gen 41:41–45","Gen 45:5–8","Gen 46:27","Gen 50:20"]},
 {t:"430 years of slavery", te:"430 సంవత్సరాల బానిసత్వం", img:"mount-sinai", imgcap:"The wilderness of Sinai — where God met Israel.",
  en:"Exodus 12:40–41 says Israel lived in Egypt exactly 430 years — 'to the selfsame day'. A new Pharaoh 'who knew not Joseph' feared the growing Hebrew population and enslaved them with brutal brick quotas; male babies were to be killed. But God heard their groaning and remembered His covenant with Abraham — the countdown to deliverance began.",
  tel:"నిర్గమ 12:40–41 ప్రకారం ఇశ్రాయేలీయులు ఐగుప్తులో సరిగ్గా 430 సంవత్సరాలు ఉన్నారు. 'యోసేపును ఎరుగని' కొత్త ఫిర్మాను హీబ్రూ ప్రజల వృద్ధిని భయపడి, ఇటుకల పనులతో వారిని బానిసలుగా చేశాడు; ఆడపిల్లలను పెట్టుకోమని ఆజ్ఞాపించాడు. దేవుడు వారి నిట్టూర్పు విని, అబ్రాహాముతో చేసిన నిబంధన గుర్తొంది — విముక్తి లెక్క మొదలైంది.",
  refs:["Ex 1:8–14","Ex 12:40–41","Gen 15:13–16","Ex 2:23–25"]},
 {t:"Moses — God's plan and man", te:"మోషే — దేవుని ప్రణాళిక, మనిషి", img:"burning-bush", imgcap:"Moses and the burning bush (painting, Metropolitan Museum).",
  en:"A Hebrew baby, saved from the death decree by a basket in the Nile, raised as a prince of Egypt, exiled as a murderer, called as a shepherd at 80. At the burning bush God revealed His plan: 'I have surely seen the affliction of my people … I will send thee unto Pharaoh.' God's plan runs through prepared people, and God equips the unwilling: 'I AM THAT I AM' sent Moses.",
  tel:"మరణ ఆజ్ఞ నుండి నైలు నదిలో బుట్టలో రక్షించబడిన హీబ్రూ శిశువు, ఐగుప్తు యువరాజుగా పెరిగి, నరహంతకుడిగా బహిష్కరించబడి, 80 ఏళ్ల పశువుల కాపరిగా పిలువబడ్డాడు. మండుతున్న మొక్క దగ్గర దేవుడు తన ప్రణాళిక బయలుపరిచాడు: 'నా ప్రజల బాధ నేను చూశాను … నీవు ఫిర్మాను దగ్గరకు పంపుతాను.'",
  refs:["Ex 2:1–10","Ex 3:1–10","Ex 3:14","Ex 4:10–17"]},
 {t:"The ten plagues", te:"పది విపత్తులు — ఐగుప్తుపై తీర్పు", img:"plague-hail", imgcap:"The plague of thunder, hail and fire (Ex 9).",
  en:"Each plague was a judgment on a specific god of Egypt — and a staged revelation of who the true God is. <b>1 Water→blood</b> (the Nile god Hapi) · <b>2 Frogs</b> (Heqet) · <b>3 Lice</b> (Geb, the earth) · <b>4 Flies</b> · <b>5 Death of livestock</b> (Apis the bull) · <b>6 Boils</b> · <b>7 Hail and fire</b> (Nut the sky) · <b>8 Locusts</b> (the harvest) · <b>9 Darkness</b> (Ra the sun, three days) · <b>10 Death of the firstborn</b> (Pharaoh himself a god). The pattern: warning, refusal, judgment — and God protecting His own in Goshen.",
  tel:"ప్రతి విపత్తూ ఐగుప్తు ఒక దేవుడిపై తీర్పు. <b>1 నీరు→రక్తం</b> · <b>2 కప్పలు</b> · <b>3 పేలు</b> · <b>4 ఈగలు</b> · <b>5 పశువుల మరణం</b> · <b>6 బొబ్బలు</b> · <b>7 వడగండ్లు, అగ్ని</b> · <b>8 మిడతలు</b> · <b>9 చీకటి</b> · <b>10 తొలిసంతానుల మరణం</b>. హెచ్చరిక → తిరస్కారం → తీర్పు — గోషేనులో మాత్రం దేవుడు తన ప్రజలను కాపాడాడు.",
  refs:["Ex 7:14–12:36","Ex 12:12","Ps 78:44–51","Ps 105:28–36"]},
 {t:"Passover and the Exodus", te:"పస్కా పండుగ, ఐగుప్తు నుండి బయటకు", img:"red-sea", imgcap:"The passage of the Red Sea — 'and the waters were a wall unto them'.",
  en:"One final night, one final sign: the firstborn would die in every house — except where a lamb's blood was on the doorposts. 'When I see the blood, I will pass over you' (Ex 12:13). That night Israel left Egypt with the Egyptians' wealth given freely, and days later Pharaoh's army was drowned in the Red Sea while Israel crossed on dry ground. The blood — not the behavior — made the difference.",
  tel:"ఆఖరి రాత్రి, ఆఖరి సూచన: ప్రతి ఇంట్లో తొలిసంతానుడు మరణిస్తాడు — గుమ్మాలపై గొర్రెపిల్ల రక్తం ఉన్న ఇంటిని తప్పించి. 'రక్తాన్ని నేను చూస్తే మీపై గడువు చేస్తాను' (నిర్గ 12:13). ఆ రాత్రే ఇశ్రాయేలీయులు ఐగుప్తీయుల సంపదతో బయటకు వచ్చారు; ఎర్ర సముద్రం వారికోసం పగిలింది.",
  refs:["Ex 12:1–13","Ex 12:35–36","Ex 14:21–31","1 Cor 5:7"]},
 {t:"The conversation at Sinai — God gives the design", te:"సీనయి వద్ద దేవుడు నిర్మాణ రూపకల్పన ఇచ్చాడు", img:"moses-sinai", imgcap:"Moses receives the Law on Mount Sinai.",
  en:"Three months after leaving Egypt, Israel arrived at Mount Sinai. Moses went up to God, and for chapters — Exodus 25 through 31 — God described the Tabernacle, piece by piece, 'according to the pattern shewed thee in the mount' (Ex 25:40). The heart of it all: <b>'Let them make me a sanctuary; that I may dwell among them'</b> (Ex 25:8). The design was not Moses' idea — it was a copy of a heavenly original (Heb 8:5), given to a man willing to sit in God's presence for forty days.",
  tel:"ఐగుప్తు నుండి బయటకు వచ్చిన మూడు నెలలకు ఇశ్రాయేలీయులు సీనయి పర్వతం చేరుకున్నారు. మోషే దేవుని దగ్గరకు ఎక్కాడు; నిర్గమ 25 నుండి 31 వరకు దేవుడు గుడారపు నిర్మాణాన్ని భాగం భాగంగా వివరించాడు — 'పర్వతంపై చూపబడిన మాదిరిగానే' (నిర్గ 25:40). దాని గుండె: <b>'నా నివాసమందిరమును వారు నిర్మించుడి విధిగా నేను వారి నడుమ నివసించుదును'</b> (నిర్గ 25:8).",
  refs:["Ex 19:1–6","Ex 24:12–18","Ex 25:1–9","Ex 25:40","Heb 8:5"]},
 {t:"Built and filled with glory", te:"నిర్మాణం పూర్తైంది, మహిమ నిండిపోయింది", img:"tabernacle-overview", imgcap:"The completed Tabernacle — replica at Timna Park, Israel.",
  en:"Skilled craftsmen — Bezalel and Oholiab, the first men Scripture says were 'filled with the spirit of God' — led the building. The people gave so freely that Moses had to stop them (Ex 36:6–7). In the first month of the second year, the tent was raised: 'Then a cloud covered the tent of the congregation, and the glory of the LORD filled the tabernacle' (Ex 40:34). For the next ~500 years, this tent was God's address on earth.",
  tel:"బెజలేయేలు, అహొలీయాబు — పరిశుద్ధాత్మతో నిండినట్టు మొదటిగా చెప్పబడిన నిపుణులు — నిర్మాణానికి నాయకత్వం వహించారు. ప్రజలు ఎంత సంతోషంగా ఇచ్చారంటే మోషే ఆపాల్సి వచ్చింది (నిర్గ 36:6–7). రెండవ సంవత్సరం మొదటి నెలలో గుడారం నిలబడింది: 'మేఘము సమావేశపు గుడారమును కప్పినది, యెహోవా మహిమ గుడారము నిండెను' (నిర్గ 40:34).",
  refs:["Ex 35:30–35","Ex 36:6–7","Ex 40:17–38","Ex 31:1–11"]},
 {t:"The line of comparison — from Eden to eternity", te:"పోలికల వరుస — ఏదెను నుండి నిత్యత్వం వరకు", img:"expulsion-eden", imgcap:"The expulsion from Eden — 'God walking in the cool of the day', lost.",
  en:"From Eden to the New Jerusalem, one theme runs through Scripture: <b>God desires to dwell among His people.</b> Eden (Gen 3:8) → Tabernacle (Ex 25:8) → Jesus Christ — 'the Word tabernacled among us' (Jn 1:14) → the torn veil (Mt 27:51) → the believer as God's temple (1 Cor 3:16) → the church as His dwelling (Eph 2:22) → 'the tabernacle of God is with men' forever (Rev 21:3). Study every topic of this site in the light of that single line.",
  tel:"ఏదెను నుండి కొత్త యెరూషలేము వరకు ఒకే వాస్తవం: <b>దేవుడు తన ప్రజల నడుమ నివసించాలని కోరుకుంటాడు.</b> ఏదెను (ఆది 3:8) → గుడారము (నిర్గ 25:8) → యేసుక్రీస్తు (యోహా 1:14) → చిరిగిన తెర (మత్తయి 27:51) → విశ్వాసి దేవుని ఆలయం (1 కొరిం 3:16) → సంఘం దేవుని నివాసం (ఎఫెసి 2:22) → 'దేవుని గుడారము మనుష్యులతో ఉండును' (ప్రకటన 21:3).",
  refs:["Gen 3:8","Ex 25:8","Jn 1:14","1 Cor 3:16","Rev 21:3"]}
];

function historyView(){
  const te = (typeof LANG !== "undefined" && LANG === "te");
  const back = `<button class="chip" data-enh-back="1">← ${te?"వెనుకకు":"Back"}</button>`;
  const secs = HIST.map((h,i)=>{
    const img = `images/${h.img}.jpg`;
    return `<section class="h-sec" style="margin:0 0 42px">
      <div style="display:grid;grid-gap:22px;grid-template-columns:minmax(0,1fr)" class="h-grid">
        <div>
          <div class="eyebrow">${te?"దశ":"Stage"} ${i+1} / ${HIST.length}</div>
          <h3 style="font-family:var(--display);font-size:26px;margin:6px 0 4px;color:var(--gold)">${esc(h.t)}</h3>
          <div class="te" style="margin:0 0 12px;color:var(--muted)">${esc(h.te)}</div>
          <p style="margin:0 0 10px">${te?h.tel:h.en}</p>
          <div class="refs-list" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px">${h.refs.map(r=>`<span class="ref">${esc(r)}</span>`).join("")}</div>
        </div>
        <figure class="enh-photo" style="margin:0;min-width:0">
          <img loading="lazy" src="${img}" alt="${esc(h.t)}" style="width:100%;border-radius:10px;display:block;aspect-ratio:4/3;object-fit:cover">
          <figcaption style="font-size:13px;color:var(--muted);margin-top:6px;font-style:italic">${esc(h.imgcap)}</figcaption>
        </figure>
      </div></section>`;
  }).join("");
  return `<div class="wrap"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin:22px 0 26px">
    <div><div class="eyebrow">${te?"చరిత్ర":"History"}</div>
    <h1 style="font-family:var(--display);font-size:34px;margin:4px 0">${te?"గుడారపు కథ — ఐగుప్తు నుండి దేవుని సన్నిధికి":"The Story Behind the Tabernacle"}</h1></div>${back}</div>
   <div class="threads" style="margin-bottom:6px"></div>
   ${secs}
   <div style="border-top:1px solid var(--line);padding-top:18px;color:var(--muted);font-size:15px">
     ${te?"పైనున్న వచనాలపై కర్సర్ పెడితే వాక్యాలు కనిపిస్తాయి.":"Hover any reference above to read the verse. Difficult words elsewhere are clickable."}
   </div>
  </div>`;
}

/* ---- history routing: intercept #history before original render ---- */
const origGo = (typeof go === "function") ? go : null;
window.addEventListener("hashchange", ()=> enhRouter(), false);
function enhRouter(){
  if (location.hash === "#history"){
    const app = document.getElementById("app");
    if (!app) return;
    // pause 3D if running
    try{ if (typeof unmount3D === "function") unmount3D(); }catch(e){}
    app.innerHTML = historyView();
    window.scrollTo(0,0);
    bindEnh();
  }
}
// Also handle direct navigation to #history after load
document.addEventListener("DOMContentLoaded", ()=> setTimeout(enhRouter, 60));
setTimeout(enhRouter, 80);

/* ------------------------------------------------------------
   3. GLOSSARY — click a difficult word for its meaning
   ------------------------------------------------------------ */
const GLOSS = {
  "tabernacle":["A portable tent-sanctuary God told Moses to build, where God's presence lived among Israel in the wilderness.","దేవుడు మోషేకు నిర్మించమని చెప్పిన మార్చుకోగల పవిత్ర గుడారం — అడవిలో దేవుని సన్నిధి ఉండే చోటు."],
  "sanctuary":["A holy place set apart for God to dwell and be worshipped in.","దేవుడు నివసించడానికి, ఆరాధించబడడానికి విశేషించి ఉంచబడిన పవిత్ర స్థలం."],
  "mercy seat":["The solid-gold lid on the Ark, between two cherubim — God's throne on earth, where atonement blood was sprinkled.","నిబంధన మందసంపై బంగారు మూత — దేవుని సింహాసనం; ఇక్కడే ప్రాయశ్చిత్త రక్తం చల్లబడింది."],
  "ark of the covenant":["The gold-covered chest in the Most Holy Place holding the tablets of the Law — God's throne-footstool.","అతి పరిశుద్ధ స్థలంలో ధర్మశాసనపు రాళ్లు ఉన్న బంగారు మందసం — దేవుని సింహాసనపు పీఠం."],
  "cherubim":["Winged heavenly beings who guard God's holiness; two golden cherubim spread their wings over the mercy seat.","దేవుని పవిత్రతను కాపాడే రెక్కల పరలోక జీవులు; కరుణాపీఠంపై రెండు బంగారు కెరూబులు రెక్కలు పట్టారు."],
  "atonement":["Being made 'at one' with God — sin's penalty paid by a substitute's blood so guilt is covered and fellowship restored.","పాపం శిక్ష ప్రతినిధి రక్తంతో చెల్లించబడి, దేవునితో సమానత్వం పునరుద్ధరించబడడం."],
  "propitiation":["A sacrifice that fully satisfies God's holy justice against sin, so His wrath is turned away. Romans 3:25 calls Jesus our mercy-seat.","దేవుని నీతిని పూర్తిగా తృప్తిపరిచి ఉగ్రతను మార్చే బలి — రోమా 3:25 యేసును మన కరుణాపీఠంగా చెబుతుంది."],
  "covenant":["A binding agreement God makes with people, sealed in blood — like a contract with promises on both sides.","దేవుడు జనంతో రక్తంతో ముద్రవేసే బంధపూర్వక ఒప్పందం."],
  "consecration":["The act of setting a person or thing apart as holy and dedicated to God's service — like priests being ordained.","ఒకరిని లేదా ఒక వస్తువును దేవుని సేవకు ప్రత్యేకించి పవిత్రపరచడం."],
  "ephod":["The High Priest's outermost ceremonial garment, of gold, blue, purple and scarlet thread, holding the breastplate.","ప్రధాన యాజకుని బయటి ఆచరణ వస్త్రం — రొమ్ము పతకాన్ని పట్టుకునే బంగారు, నీల, ధూమ్ర వస్త్రం."],
  "breastplate":["The square gem-set pouch on the High Priest's chest, with twelve engraved stones — one for each tribe of Israel.","ప్రధాన యాజకుని రొమ్ముపై పన్నెండు రత్నాలు పొందిన చతురస్రం — ఇశ్రాయేలు గోత్రాలకు ఒక్కొక్కటి."],
  "urim and thummim":["Mysterious objects ('lights and perfections') kept in the breastplate, God's way of giving yes/no guidance in decisions.","రొమ్ము పతకంలో ఉంచిన రహస్య వస్తువులు — నిర్ణయాలలో దేవుడు అవును/కాదు సూచించే మార్గం."],
  "scapegoat":["On the Day of Atonement, the live goat on which the High Priest laid Israel's sins and sent into the wilderness — carrying them away.","ప్రాయశ్చిత్త దినంలో పాపాలు మోపి అడవికి పంపబడిన మేకపోతి — పాపాలను మోసుకెళ్లిపోయింది."],
  "yom kippur":["The Hebrew name for the Day of Atonement, the most solemn day of Israel's year.","ప్రాయశ్చిత్త దినానికి హీబ్రూ పేరు — ఇశ్రాయేలు సంవత్సరంలో అత్యంత గంభీర దినం."],
  "laver":["The bronze water-basin between the altar and the tent, where priests washed before serving — 'that they die not'.","బలిపీఠానికి గుడారానికి మధ్య ఉన్న ఇత్తడి నీటి గంగాళం — సేవ చేసే ముందు యాజకులు కడుగుకునే చోటు."],
  "showbread":["'Bread of the presence/presence-bread': the twelve loaves always on the golden table before God, one per tribe.","'సన్నిధి రొట్టెలు': దేవుని సన్నిధిలో బంగారు బల్లపై ఎప్పుడూ ఉండే పన్నెండు రొట్టెలు."],
  "incense":["A sweet-smelling smoke of special spices burned morning and evening on the golden altar — a picture of prayer rising to God.","ధూపవేదికపై ఉదయం సాయంత్రం వేయబడే సుగంధ పొగ — దేవునికి పైకి ఎగిరే ప్రార్థనకు చిత్రం."],
  "shekinah":["(Traditional term) The visible glory of God's presence dwelling in the sanctuary — the cloud and the fire.","(సంప్రదాయ పదం) పుణ్యస్థలంలో నివసించే దేవుని కనిపించే మహిమ — మేఘం, అగ్ని."],
  "cubit":["The ancient measure from elbow to fingertip, about 45 cm — the unit of all Tabernacle dimensions.","మోచేతి నుండి చేయి వేళ్ల వరకు ప్రాచీన కొలత — సుమారు 45 సెం.మీ."],
  "acacia":["A hard, tough, almost indestructible desert wood — the frame of almost everything in the Tabernacle.","గట్టి, చెదరని ఎడారి చెట్టు కర్ర — గుడారపు నిర్మాణానికి పునాది."],
  "linen":["Fine, tightly-woven white cloth — purity; the fence, inner curtains and priestly garments.","సన్నని నేసిన తెలుపు వస్త్రం — పవిత్రతకు గుర్తు."],
  "scarlet":["A deep red dye from the crimson worm — the colour of blood and sacrifice in the Tabernacle.","ఎర్ర నిమితి పురుగు నుండి వచ్చే ఎరుపు రంగు — రక్తానికి, బలికి గుర్తు."],
  "burnt offering":["A sacrifice burned entirely for God — nothing kept back — picture of total surrender.","పూర్తిగా దహించబడే బలి — పూర్తి సమర్పణకు చిత్రం."],
  "sin offering":["A sacrifice for cleansing from sin — even for sins committed unknowingly.","పాపం నుండి శుద్ధి కోసం ఇచ్చే బలి — తెలియని పాపాలకు కూడా."],
  "guilt offering":["A sacrifice for trespasses, plus repaying what was taken with an extra one-fifth (20%).","అన్యాయాల కోసం బలి + తీసుకున్నది తిరిగి చెల్లించడం, అదనంగా ఐదవ వంతు."],
  "peace offering":["The one sacrifice the worshipper shared and ate before God — celebrating fellowship with Him.","ఆరాధకుడు దేవుని సన్నిధిలో తినే బలి — సహవాసాన్ని జరుపుకోవడం."],
  "high priest":["The chief priest — the only man allowed to enter the Most Holy Place, once a year, with blood.","ప్రధాన యాజకుడు — సంవత్సరానికి ఒకసారి రక్తంతో అతి పరిశుద్ధ స్థలంలోకి ప్రవేశించే ఏకైక వ్యక్తి."],
  "melchizedek":["The mysterious priest-king of Salem who blessed Abraham; Christ's priesthood is 'after the order of Melchizedek' — eternal, not hereditary.","అబ్రాహామును ఆశీర్వదించిన శాలేము యాజక-రాజు; క్రీస్తు యాజకత్వం అతని క్రమంలో — నిత్యమైనది."],
  "typology":["The study of God-given pictures in the Old Testament (types) that point forward to Christ and the gospel.","పాత నిబంధనలో క్రీస్తును సూచించే దేవుని చిత్రాల (రూపకాల) అధ్యయనం."],
  "holy of holies":["Another name for the Most Holy Place — the inner cube where the Ark stood and God's presence shone.","అతి పరిశుద్ధ స్థలానికి మరో పేరు — నిబంధన మందసం ఉన్న లోపలి ఘనం."],
  "most holy place":["The inner room behind the veil, 10×10×10 cubits — God's throne room, entered once a year by the High Priest.","తెర వెనుక లోపలి గది — దేవుని సింహాసన గది."],
  "holy place":["The first room of the tent — lampstand, showbread table and incense altar; priests served here daily.","గుడారపు మొదటి గది — దీపస్తంభం, రొట్టెల బల్ల, ధూపవేదిక."],
  "outer court":["The fenced courtyard around the tent — the bronze altar and laver; open to all Israelites.","గుడారం చుట్టూ ఆవరణ — దహన బలిపీఠం, గంగాళం ఉండేది."],
  "veil":["The thick curtain separating the Holy Place from the Most Holy Place — torn top-to-bottom when Jesus died.","పరిశుద్ధ స్థలాన్ని అతి పరిశుద్ధ స్థలం నుండి వేరుచేసే తెర — యేసు మరణించినప్పుడు చిరిగింది."],
  "passover":["The night God spared Israel's firstborn because of a lamb's blood on the doorposts — became Israel's yearly memorial feast.","గుమ్మాలపై గొర్రెపిల్ల రక్తం కారణంగా దేవుడు ఇశ్రాయేలు తొలిసంతానులను వదిలిన రాత్రి."],
  "levites":["The tribe of Levi, set apart to carry, guard and serve the Tabernacle in place of Israel's firstborn.","గుడారాన్ని మోయడానికి, కాపాడడానికి విశేషించబడిన లేవీ గోత్రం."],
  "freewill offering":["A voluntary gift given out of a willing heart, not by command or tax — how the Tabernacle was funded.","ఆజ్ఞ లేకుండా సంతోషంగా ఇచ్చే స్వచ్ఛంద కానుక."],
  "anointing":["Pouring sacred oil on a person or object to mark them as set apart for God's service.","దేవుని సేవకు విశేషించినట్టు గుర్తించడానికి పవిత్ర నూనెను పోయడం."],
  "restitution":["Paying back what was taken or damaged — the guilt offering required principal plus 20%.","తీసుకున్నది లేదా నష్టం చేసినది తిరిగి చెల్లించడం."],
  "shekel":["The standard ancient unit of weight for silver and gold, roughly 11.5 grams.","వెండి, బంగారానికి ప్రాచీన బరువు ప్రమాణం — సుమారు 11.5 గ్రా."],
  "talent":["A very large unit of weight (about 34 kg) — the lampstand used one talent of gold.","చాలా పెద్ద బరువు ప్రమాణం (సుమారు 34 కి.గ్రా) — దీపస్తంభానికి ఒక తలంతు బంగారం పనికి వచ్చింది."],
  "shiloh":["The town where the Tabernacle stood for about 300 years after the conquest of Canaan.","కనాను జయించిన తర్వాత గుడారం సుమారు 300 సంవత్సరాలు నిలిచిన పట్టణం."],
  "bezel":["(In the notes) an engraved setting for a gem — like the breastplate's stones.","రత్నాన్ని పట్టుకునే చెక్కబడిన అమరిక."],
  "ichabod":["'The glory is departed' — the name given when the Ark was captured by the Philistines.","'మహిమ వెళ్ళిపోయింది' — మందసం ఫిలిష్టీయుల చేతికి వెళ్ళినప్పుడు పెట్టిన పేరు."],
  "intercession":["Praying on behalf of others — like the High Priest representing Israel, or Jesus praying for us now.","ఇతరుల తరపున ప్రార్థించడం."],
  "mediate":["To stand between two parties to bring them together — a priest mediates between God and man.","ఇద్దరి మధ్య నిలబడి వారిని కలపడం."],
  "typology rule":["A 'type' is a real historical thing God designed to foreshadow a greater fulfilment; sound typology follows the New Testament's own declared links.","దేవుడు రూపొందించిన చారిత్రక విషయం భవిష్యత్ నెరవేర్పును ముందుగా సూచించడం."]
};

/* ---- glossary tooltip element ---- */
let glossTip = null;
function showGloss(entry, x, y){
  hideGloss();
  glossTip = document.createElement("div");
  glossTip.setAttribute("role","tooltip");
  const te = (typeof LANG !== "undefined" && LANG === "te");
  glossTip.innerHTML = `<div style="font-weight:700;color:var(--gold);font-family:var(--display);margin-bottom:4px">${esc(entry.w)}</div>
   <div style="margin-bottom:4px">${esc(te?entry.d[1]:entry.d[0])}</div>
   <div class="te" style="font-size:12.5px;color:var(--muted)">${esc(te?entry.d[0]:entry.d[1])}</div>`;
  glossTip.style.cssText = "position:fixed;z-index:99999;max-width:300px;background:#0d1f3c;border:1px solid var(--gold,#e3bd5a);border-radius:10px;padding:12px 14px;font-size:14.5px;line-height:1.45;box-shadow:0 10px 30px rgba(0,0,0,.5);color:#f4f1e6";
  document.body.appendChild(glossTip);
  const r = glossTip.getBoundingClientRect();
  let L = Math.min(Math.max(10, x - 150), innerWidth - r.width - 10);
  let T = y + 14;
  if (T + r.height > innerHeight - 10) T = y - r.height - 12;
  glossTip.style.left = L + "px"; glossTip.style.top = T + "px";
}
function hideGloss(){ if (glossTip){ glossTip.remove(); glossTip = null; } }

/* auto-link difficult words inside rendered topic content */
function linkGloss(root){
  if (!root) return;
  // re-link whenever the view content changes (hash or language), not just once
  const sig = (typeof LANG !== "undefined" ? LANG : "en") + "|" + (typeof location !== "undefined" ? location.hash : "");
  if (root.dataset.glossSig === sig) return;
  root.dataset.glossSig = sig;
  const keys = Object.keys(GLOSS).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).sort((a,b)=>b.length-a.length);
  const re = new RegExp("\\b("+keys.join("|")+")\\b","gi");
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
  const nodes = [];
  while (walker.nextNode()){
    const n = walker.currentNode;
    if (!n.parentElement.closest("script,style,.ref,.gloss,a,button")) nodes.push(n);
  }
  nodes.forEach(node=>{
    const txt = node.nodeValue;
    if (!re.test(txt)) return;
    re.lastIndex = 0;
    const frag = document.createDocumentFragment();
    let last = 0, m;
    while ((m = re.exec(txt))){
      const key = m[1].toLowerCase();
      const entry = GLOSS[key] || GLOSS[key.replace(/s$/,"")] ;
      const defn = entry || null;
      const span = document.createElement("span");
      span.className = "gloss";
      span.textContent = m[1];
      // "tabernacle" appears constantly — keep it clickable but without the underline
      span.style.cssText = /^tabernacles?$/.test(key) ? "cursor:help" : "border-bottom:1px dotted #e3bd5a;cursor:help";
      span.dataset.g = key;
      if (defn) span.dataset.has = "1";
      frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
      frag.appendChild(span);
      last = m.index + m[1].length;
    }
    frag.appendChild(document.createTextNode(txt.slice(last)));
    node.parentNode.replaceChild(frag, node);
  });
  root.querySelectorAll(".gloss").forEach(sp=>{
    sp.addEventListener("click", e=>{
      e.stopPropagation();
      const k = sp.dataset.g.replace(/s$/,"");
      const d = GLOSS[k] || GLOSS[sp.dataset.g];
      if (d) showGloss({w:sp.textContent, d:d}, e.clientX, e.clientY);
    });
  });
}

/* ------------------------------------------------------------
   4. VERSE HOVER — the text of the reference
   ------------------------------------------------------------ */
const VERSES = {
 "Ex 25:8":["And let them make me a sanctuary; that I may dwell among them.","నా నివాసమందిరమును వారు నిర్మింపుడి విధిగా నేను వారి నడుమ నివసించుదును."],
 "Ex 25:9":["According to all that I shew thee, after the pattern of the tabernacle … so shall ye make it.","నేను నీకు చూపు సమస్తము ప్రకారంగా — గుడారపు మాదిరిగానే నిర్మించుడి."],
 "Ex 25:40":["And look that thou make them after their pattern, which was shewed thee in the mount.","పర్వతం మీద నీకు చూపబడిన మాదిరిగానే వాటిని నిర్మించు."],
 "Ex 40:34":["Then a cloud covered the tent of the congregation, and the glory of the LORD filled the tabernacle.","మేఘము సమావేశపు గుడారమును కప్పినది, యెహోవా మహిమ గుడారము నిండెను."],
 "Ex 29:45":["And I will dwell among the children of Israel, and will be their God.","నేను ఇశ్రాయేలీయుల నడుమ నివసించుదును, వారికి దేవుడను అగుదును."],
 "Heb 8:5":["Who serve unto the example and shadow of heavenly things … See, saith he, that thou make all things according to the pattern shewed to thee in the mount.","వారు పరలోక విషయముల మాదిరిని నీడను సేవించుచున్నారు."],
 "Heb 9:11":["But Christ being come an high priest of good things to come, by a greater and more perfect tabernacle, not made with hands.","క్రీస్తు చేతులతో చేయని, మరియు గొప్పదైన, సంపూర్ణమైన గుడారం గుండా వచ్చాడు."],
 "Heb 9:12":["Neither by the blood of goats and calves, but by his own blood he entered in once into the holy place, having obtained eternal redemption for us.","తన సొంత రక్తంతో పరిశుద్ధ స్థలంలోకి ఒకసారి ప్రవేశించి, నిత్య విమోచనను సంపాదించాడు."],
 "Heb 9:22":["And almost all things are by the law purged with blood; and without shedding of blood is no remission.","రక్తపు చుక్కలు పడక పాపక్షమాపణం లేదు."],
 "Heb 10:19":["Having therefore, brethren, boldness to enter into the holiest by the blood of Jesus.","కాబట్టి సహోదరులారా, యేసు రక్తం ద్వారా పరిశుద్ధ స్థలంలోకి ధైర్యంగా ప్రవేశించవచ్చు."],
 "Heb 10:20":["By a new and living way, which he hath consecrated for us, through the veil, that is to say, his flesh.","అతని మాంసం అయిన తెర ద్వారా మనకు కొత్త జీవమయ మార్గాన్ని ప్రతిష్ఠించాడు."],
 "Jn 1:14":["And the Word was made flesh, and dwelt among us, (and we beheld his glory …) full of grace and truth.","ఆ వాక్యము మాంసమాయెను, మా నడుమ నివసించెను."],
 "Mt 27:51":["And, behold, the veil of the temple was rent in twain from the top to the bottom.","దేవాలయపు తెర పైనుండి క్రిందివరకు రెండుగా చిరిగిపోయెను."],
 "Rev 21:3":["Behold, the tabernacle of God is with men, and he will dwell with them.","దేవుని గుడారము మనుష్యులతో కలిసి ఉండును; అతడు వారి నడుమ నివసించును."],
 "Lev 16:30":["For on that day shall the priest make an atonement for you, to cleanse you, that ye may be clean from all your sins before the LORD.","ఆ దినం యాజకుడు మీ కోసం ప్రాయశ్చిత్తం చేసి, మిమ్మును శుద్ధపరచును."],
 "Lev 17:11":["For the life of the flesh is in the blood: and I have given it to you upon the altar to make an atonement for your souls.","మాంసపు ప్రాణము రక్తములో ఉంది; మీ ప్రాణాలకు ప్రాయశ్చిత్తము చేయుటకు దానిని బలిపీఠంపై ఇచ్చితిని."],
 "Ex 26:33":["And the veil shall divide unto you between the holy place and the most holy.","ఆ తెర పరిశుద్ధ స్థలానికి, అతి పరిశుద్ధ స్థలానికి మధ్య విభజన కలుగజేయును."],
 "Gen 3:8":["And they heard the voice of the LORD God walking in the garden in the cool of the day.","సాయంత్రం తెల్లవారుజామున తోటలో నడుస్తున్న యెహోవా దేవుని స్వరం వినిపించెను."],
 "Ex 12:13":["When I see the blood, I will pass over you.","రక్తాన్ని నేను చూసినప్పుడు మీపై గడువు చేసెదను."],
 "Ex 12:40":["Now the sojourning of the children of Israel, who dwelt in Egypt, was four hundred and thirty years.","ఐగుప్తులో ఉన్న ఇశ్రాయేలీయుల నివాసం నాలుగు వందల ముప్పై సంవత్సరాలు."],
 "Ex 3:14":["And God said unto Moses, I AM THAT I AM: thus shalt thou say unto the children of Israel, I AM hath sent me unto you.","దేవుడు మోషేతో — నేను ఉన్నాను అని అనుకొనుచున్నాను."],
 "1 Cor 3:16":["Know ye not that ye are the temple of God, and that the Spirit of God dwelleth in you?","మీరు దేవుని ఆలయమనియు, దేవుని ఆత్మ మీలో నివసించుచున్నాడనియు ఎరుగరా?"],
 "1 Pet 2:9":["But ye are a chosen generation, a royal priesthood, an holy nation … that ye should shew forth the praises of him who hath called you out of darkness.","మీరు ఎన్నుకోబడిన తరము, రాజభక్తి గల యాజక సంఘము, పరిశుద్ధ జాతి."],
 "Rom 3:25":["Whom God hath set forth to be a propitiation through faith in his blood.","దేవుడు అతని రక్తంలో విశ్వాసం ద్వారా ప్రాయశ్చిత్తంగా ఉంచాడు."],
 "Jn 14:6":["I am the way, the truth, and the life: no man cometh unto the Father, but by me.","నేను మార్గమును, సత్యమును, జీవమును; నా ద్వారా తప్ప ఎవరు తండ్రి దగ్గరకు రారు."],
 "Heb 4:16":["Let us therefore come boldly unto the throne of grace, that we may obtain mercy, and find grace to help in time of need.","కావున కృపా సింహాసనం దగ్గరకు ధైర్యంగా వచ్చుకోవడం."],
 "Ex 33:14":["And he said, My presence shall go with thee, and I will give thee rest.","అతడు — నా సన్నిధి నీతో నడచుకొందును; నేను నీకు విశ్రాంతి కలుగజేతును."],
 "Ex 3:1":["Now Moses kept the flock of Jethro his father in law, the priest of Midian.","మోషే తన అత్తగారైన మిద్యాను యాజకుడైన యిథ్రో గొఱ్ఱెల మందం కాచుచుండెను."],
 "Ex 19:1":["In the third month … the same day came they into the wilderness of Sinai.","మూడవ నెలలో … సీనయి అరణ్యంలోకి వచ్చిరి."],
 "Heb 7:25":["Wherefore he is able also to save them to the uttermost that come unto God by him, seeing he ever liveth to make intercession for them.","అతడు ఎప్పుడు జీవించి మన కోసం మధ్యవర్తిత్వం చేయుచున్నాడు."],
 "Lev 16:2":["For I will appear in the cloud upon the mercy seat.","నేను కరుణాపీఠంపై మేఘంలో కనిపించుదును."],
 "Heb 10:1":["For the law having a shadow of good things to come, and not the very image of the things.","ధర్మశాసనం వచ్చు మంచి విషయాల నీడ మాత్రమే."],
 "Col 2:9":["For in him dwelleth all the fulness of the Godhead bodily.","అతనిలో దైవత్వ సంపూర్ణత శరీరంలో నివసించుచున్నది."],
 "Ex 26:1":["Moreover thou shalt make the tabernacle with ten curtains of fine twined linen, and blue, and purple, and scarlet.","గుడారాన్ని సన్నని నార, నీల, ధూమ్ర వస్త్రాలతో పది తెరలుగా చేయుడి."],
 "Eph 2:22":["In whom ye also are builded together for an habitation of God through the Spirit.","ఆత్మ ద్వారా దేవుని నివాసంగా కలిసి నిర్మించబడితిరి."],
 "Num 9:15":["And on the day that the tabernacle was reared up the cloud covered the tabernacle.","గుడారం నిలబెట్టిన దినం మేఘం దానిని కప్పింది."],
 "1 Ki 8:11":["So that the priests could not stand to minister because of the cloud: for the glory of the LORD had filled the house of the LORD.","యెహోవా మహిమ దేవాలయం నిండినందున యాజకులు సేవ చేయలేకపోయిరి."],
 "Zech 4:6":["Not by might, nor by power, but by my spirit, saith the LORD of hosts.","సైన్యాధిపతియైన యెహోవా తన ప్రకారం — శక్తితోను బలంతోను కాదు, నా ఆత్మతోనే."],
 "Rev 21:16":["And the city lieth foursquare, and the length is as large as the breadth.","ఆ పట్టణం చతురస్రాకారంగా ఉండెను."],
 "Gen 2:8":["And the LORD God planted a garden eastward in Eden; and there he put the man whom he had formed.","యెహోవా దేవుడు ఏదెనులో తూర్పువైపు ఒక తోటను పెంటినాడు."],
 "Gen 3:24":["So he drove out the man; and he placed at the east of the garden of Eden Cherubims, and a flaming sword which turned every way.","మనుష్యుని పంపివేసి, ఏదెను తోటకు తూర్పున కెరూబులను, ప్రక్కించే అగ్ని ఖడ్గాన్ని ఉంచెను."],
 "Lev 16:14":["And he shall take of the blood of the bullock, and sprinkle it with his finger upon the mercy seat eastward.","అతడు ఆ కోడె రక్తంతో వేలితో కరుణాపీఠంపై తూర్పువైపు చల్లును."],
 "Ps 103:12":["As far as the east is from the west, so far hath he removed our transgressions from us.","తూర్పు పడమటికి ఎంత దూరమో అంత దూరం మన అత్యాచారాలను మనపైనుండి తొలగించెను."],
 "Isa 53:6":["All we like sheep have gone astray; … and the LORD hath laid on him the iniquity of us all.","మేమందరము గొఱ్ఱెలవలె తప్పుబోవగా యెహోవా మనందరి అధర్మమును అతనిపై బరిచెను."],
 "Jn 1:29":["Behold the Lamb of God, which taketh away the sin of the world.","లోకపాపమును తీసికొనిపోవు దేవుని గొఱ్ఱెపిల్ల చూడుడి."],
 "Heb 9:24":["For Christ is not entered into the holy places made with hands … but into heaven itself, now to appear in the presence of God for us.","క్రీస్తు చేతులతో చేసిన పరిశుద్ధ స్థలాలలోకి కాదు … పరలోకంలోకి ప్రవేశించాడు."],
 "Heb 6:20":["Whither the forerunner is for us entered, even Jesus, made an high priest for ever after the order of Melchisedec.","యేసు మన కొరకు పూర్వగామిగా అక్కడికి ప్రవేశించాడు."],
 "Ex 31:3":["And I have filled him with the spirit of God, in wisdom, and in understanding, and in knowledge, and in all manner of workmanship.","నేను అతనిని దేవుని ఆత్మతో జ్ఞానంతో నింపితిని."],
 "Ex 36:6":["And Moses gave commandment … Let neither man nor woman make any more work for the offering of the sanctuary.","మోషే — పుణ్యస్థల కానుక కోసం ఇక ఎవరూ పని చేయవలసిన అవసరం లేదని ఆజ్ఞాపించెను."],
 "1 Sam 4:21":["And she named the child Ichabod, saying, The glory is departed from Israel.","ఆమె పిల్లవానికు ఇకాబోదు అని పేరు పెట్టి — మహిమ ఇశ్రాయేలు నుండి మారిపోయినది అనియు అనెను."],
 "2 Sam 6:14":["And David danced before the LORD with all his might.","దావీదు తన పూర్తి బలంతో యెహోవా సన్నిధిలో నాట్యం చేసెను."],
 "Acts 15:16":["After this I will return, and will build again the tabernacle of David, which is fallen down.","తరువాత నేను తిరిగి వచ్చి పడిపోయిన దావీదు గుడారాన్ని మళ్ళీ నిర్మించెదను."],
 "2 Cor 6:16":["For ye are the temple of the living God; as God hath said, I will dwell in them, and walk in them.","మీరు జీవించు దేవుని ఆలయము."],
 "Jn 4:24":["God is a Spirit: and they that worship him must worship him in spirit and in truth.","దేవుడు ఆత్మ; ఆయనను ఆరాధించువారు ఆత్మతోను సత్యంతోను ఆరాధించవలెను."],
 "Jer 31:33":["I will put my law in their inward parts, and write it in their hearts; and will be their God.","నా ధర్మశాసనాన్ని వారి హృదయాలలో వ్రాసెదను; నేను వారికి దేవుడను అగుదును."],
 "Rev 11:19":["And the temple of God was opened in heaven, and there was seen in his temple the ark of his testament.","దేవుని ఆలయం పరలోకంలో తెరవబడి, అతని నిబంధన మందసం కనబడెను."],
 "Rev 22:4":["And they shall see his face; and his name shall be in their foreheads.","వారు అతని ముఖాన్ని చూస్తారు."],
 "1 Cor 6:19":["What? know ye not that your body is the temple of the Holy Ghost which is in you?","మీ శరీరం మీలో ఉన్న పరిశుద్ధాత్మ ఆలయం కాదా అని ఎరుగరా?"],
 "Ex 27:9":["And thou shalt make the court of the tabernacle: for the south side southward there shall be hangings of fine twined linen.","గుడారపు ఆవరణాన్ని సన్నని నార తెల్ల తెరలతో చేయుడి."],
 "Lev 10:1":["And Nadab and Abihu … offered strange fire before the LORD, which he commanded them not.","నాదాబు అబీహూ … యెహోవా ఆజ్ఞాపించని అపరిచిత అగ్నిని సమక్షంలో సమర్పించిరి."],
 "Lev 16:7":["And he shall take the two goats, and present them before the LORD at the door of the tabernacle.","అతడు రెండు మేకలను తీసికొని గుడారం గుమ్మంలో యెహోవా సమక్షంలో నిలువబెట్టును."],
 "Heb 9:7":["But into the second went the high priest alone once every year, not without blood.","రెండవ గదిలోకి ప్రధాన యాజకుడొక్కడే ఏడాదికి ఒకసారి రక్తంతో ప్రవేశించును."],
 "Heb 9:8":["The Holy Ghost this signifying, that the way into the holiest of all was not yet made manifest.","పరిశుద్ధ స్థలంలోకి మార్గం ఇంకా వ్యక్తం కాలేదని పరిశుద్ధాత్మ సూచించుచున్నాడు."],
 "Lev 1:3":["If his offering be a burnt sacrifice of the herd, let him offer it … of his own voluntary will.","అతని దహనబలి సమర్పణ తన స్వచ్ఛంద ఇష్టంతో అగునుగాక."],
 "Lev 14:7":["And he shall sprinkle upon him that is to be cleansed from the leprosy seven times, and shall pronounce him clean.","శుద్ధపరచబడాల్సినవానిపై ఏడుసార్లు చల్లి అతనిని శుద్ధుడని ప్రకటించును."],
 "Ps 24:3":["Who shall ascend into the hill of the LORD? or who shall stand in his holy place?","యెహోవా గుట్టెక్కువాడెవడు? అతని పరిశుద్ధ స్థలంలో నిలువవాడెవడు?"],
 "Num 2:1":["The LORD spake … every man … shall pitch by his own standard.","యెహోవా … ప్రతి మనిషి తన జెండా దగ్గర పడగ వేయవలెను."],
 "Jos 18:1":["And the whole congregation … assembled together at Shiloh, and set up the tabernacle of the congregation there.","సర్వ సమాజం … షీలోలో కూడి అక్కడ సమావేశపు గుడారాన్ని నిలబెట్టిరి."],
 "1 Sam 3:3":["The lamp of God was about to go out … and Samuel was laid down to sleep.","దేవుని దీపం ఆరుబోవుచుండెను … శమూయేలు పడుకొనియుండెను."],
 "1 Ki 6:1":["And it came to pass in the four hundred and eightieth year … that Solomon built the house of the LORD.","నాలుగు వందల ఎనభై సంవత్సరంలో … సొలొమోను యెహోవా గృహాన్ని నిర్మించెను."],
 "Deut 7:8":["Because the LORD loved you … the LORD hath brought you out with a mighty hand.","యెహోవా మిమ్మును ప్రేమించి … బలమైన చేతితో రప్పించెను."],
 "Gen 15:13":["Know of a surety that thy seed shall be a stranger in a land that is not theirs, and shall serve them.","నీ సంతానం తమది కాని దేశంలో పరదేశులుగా ఉండి బానిసలు అగుదురని తెలిసికొనుము."],
 "Ex 1:8":["Now there arose up a new king over Egypt, which knew not Joseph.","యోసేపును ఎరుగని కొత్త రాజు ఐగుప్తుపై లేచెను."],
 "Ex 2:24":["And God heard their groaning, and God remembered his covenant.","దేవుడు వారి నిట్టూర్పు విని తన నిబంధన గుర్తుంచుకొనెను."],
 "Ex 13:21":["And the LORD went before them by day in a pillar of a cloud … and by night in a pillar of fire.","యెహోవా పగలు మేఘస్తంభంలో, రాత్రి అగ్నిస్తంభంలో వారికి ముందు నడిచెను."],
 "Ex 19:6":["And ye shall be unto me a kingdom of priests, and an holy nation.","మీరు నాకు యాజకుల రాజ్యమును, పరిశుద్ధ జాతినై యుందురు."],
 "Ex 24:8":["Behold the blood of the covenant, which the LORD hath made with you.","యెహోవా మీతో చేసికొనిన నిబంధన రక్తం చూడుడి."],
 "Ex 30:26":["And thou shalt anoint the tabernacle of the congregation therewith.","ఆ నూనెతో సమావేశపు గుడారాన్ని అభిషేకించుడి."],
 "Ex 40:17":["And it came to pass in the first month in the second year … that the tabernacle was reared up.","రెండవ సంవత్సరం మొదటి నెలలో గుడారం నిలబెట్టబడెను."],
 "Num 27:21":["And he shall stand before Eleazar the priest, who shall ask counsel for him after the judgment of Urim.","అతడు యాజకైన ఎలయాసరు సన్నిధిలో నిలువవలెను."],
 "Lev 16:34":["And this shall be an everlasting statute unto you, to make an atonement for the children of Israel.","ఇది ఇశ్రాయేలీయుల కోసం ప్రాయశ్చిత్తం చేయు నిత్య శాసనం అగునుగాక."]
};

let verseTip = null, verseHideTimer = null;
function refKey(s){
  const m = String(s).trim().match(/^((?:1|2|3)\s)?\s*([A-Za-z]+)\.?\s*(\d+)(?::(\d+))?$/);
  if (!m) return null;
  const book = {"Gen":"Ex","Ex":"Ex","Exo":"Ex","Lev":"Lev","Le":"Lev","Num":"Num","Nu":"Num","Deut":"Deut","Dt":"Deut","Jos":"Jos","Josh":"Jos","Judg":"Judg","Jdg":"Judg","Ruth":"Ruth","1Sam":"1 Sam","1Sam":"1 Sam","1Sam":"1 Sam","2Sam":"2 Sam","1Ki":"1 Ki","1King":"1 Ki","2Ki":"2 Ki","1Chr":"1 Chr","2Chr":"2 Chr","Ezra":"Ezra","Neh":"Neh","Esth":"Est","Job":"Job","Ps":"Ps","Psa":"Ps","Pro":"Pro","Prov":"Pro","Eccl":"Eccl","Song":"Song","Isa":"Isa","Is":"Isa","Jer":"Jer","Lam":"Lam","Ezek":"Ezek","Eze":"Ezek","Ezk":"Ezek","Dan":"Dan","Hos":"Hos","Joel":"Joel","Amos":"Amos","Obad":"Oba","Jon":"Jon","Mic":"Mic","Nah":"Nah","Hab":"Hab","Zeph":"Zeph","Hag":"Hag","Zech":"Zech","Zec":"Zech","Mal":"Mal","Mt":"Mt","Matt":"Mt","Mk":"Mk","Mark":"Mk","Lk":"Lk","Luke":"Lk","Jn":"Jn","John":"Jn","Ac":"Ac","Acts":"Ac","Rom":"Rom","Ro":"Rom","1Cor":"1 Cor","1Co":"1 Cor","2Cor":"2 Cor","1Th":"1 Th","2Th":"2 Th","1Tim":"1 Tim","2Tim":"2 Tim","Tit":"Tit","Titus":"Tit","Phlm":"Phlm","Heb":"Heb","Jas":"Jas","Jam":"Jas","1Pet":"1 Pet","1Pt":"1 Pet","2Pet":"2 Pet","1Jn":"1 Jn","1John":"1 Jn","2Jn":"2 Jn","3Jn":"3 Jn","Jude":"Jude","Rev":"Rev","Re":"Rev","Rev_":"Rev"};
  const b = book[m[2]] || m[2];
  return (m[1]?m[1].trim()+" ":"") + b + " " + m[3] + (m[4]?":"+m[4]:"");
}
function showVerse(refText, x, y){
  const key = refKey(refText);
  const v = key ? VERSES[key] : null;
  if (!v) return false;
  hideVerse();
  const te = (typeof LANG !== "undefined" && LANG === "te");
  verseTip = document.createElement("div");
  verseTip.setAttribute("role","tooltip");
  verseTip.innerHTML = `<div style="font-weight:700;color:var(--gold,#e3bd5a);font-family:var(--display);margin-bottom:4px">${esc(refText)} · ${te?"తెలుగు బైబిలు":"KJV"}</div>
   <div style="font-style:italic">${esc(te?v[1]:v[0])}</div>
   <div class="te" style="font-size:12.5px;color:var(--muted);margin-top:6px">${esc(te?v[0]:v[1])}</div>
   <div style="font-size:11.5px;color:var(--muted);margin-top:8px">BibleGateway ↗</div>`;
  verseTip.style.cssText = "position:fixed;z-index:99999;max-width:320px;background:#0d1f3c;border:1px solid #e3bd5a;border-radius:10px;padding:12px 14px;font-size:14.5px;line-height:1.45;box-shadow:0 10px 30px rgba(0,0,0,.5);color:#f4f1e6;cursor:pointer";
  verseTip.onclick = ()=> window.open("https://www.biblegateway.com/passage/?search="+encodeURIComponent(refText)+"&version=KJV","_blank","noopener");
  document.body.appendChild(verseTip);
  const r = verseTip.getBoundingClientRect();
  let L = Math.min(Math.max(10, x - 160), innerWidth - r.width - 10);
  let T = y + 14;
  if (T + r.height > innerHeight - 10) T = y - r.height - 12;
  verseTip.style.left = L + "px"; verseTip.style.top = T + "px";
  verseTip.addEventListener("mouseenter", ()=> clearTimeout(verseHideTimer));
  verseTip.addEventListener("mouseleave", hideVerse);
  return true;
}
function hideVerse(){ if (verseTip){ verseTip.remove(); verseTip = null; } }

/* ------------------------------------------------------------
   5. BACK BUTTON + topic photo + wiring
   ------------------------------------------------------------ */
function makeBackBtn(){
  const te = (typeof LANG !== "undefined" && LANG === "te");
  const b = document.createElement("button");
  b.id = "enh-back";
  b.textContent = te ? "← వెనుకకు" : "← Back";
  b.setAttribute("aria-label","Go to previous page");
  b.style.cssText = "position:fixed;left:18px;bottom:18px;z-index:9999;background:rgba(227,189,90,.94);color:#161427;border:none;border-radius:999px;padding:9px 18px;font:600 15px var(--body);cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.4)";
  b.onmouseenter = ()=> b.style.background = "rgba(227,189,90,1)";
  b.onmouseleave = ()=> b.style.background = "rgba(227,189,90,.94)";
  b.onclick = ()=>{ if (history.length > 1) history.back(); else location.hash = ""; };
  const host = location.hash === "#history" || /^#(part|topic)-/.test(location.hash);
  if (host) document.body.appendChild(b);
}

function addTopicPhoto(){
  const m = location.hash.match(/^#topic-(\d+)$/);
  if (!m) return;
  const n = +m[1];
  const p = PHOTOS[n];
  if (!p) return;
  const banner = document.querySelector(".topic-grid .banner, .banner");
  if (!banner || banner.dataset.photo) return;
  banner.dataset.photo = "1";
  const fig = document.createElement("figure");
  fig.style.cssText = "margin:22px 0 6px";
  fig.innerHTML = `<img loading="lazy" src="images/${p[0]}.jpg" alt="Tabernacle study photo" style="width:100%;border-radius:10px;display:block;aspect-ratio:16/9;object-fit:cover">
   <figcaption style="font-size:13px;color:var(--muted,#b9cbf0);margin-top:6px;font-style:italic">${esc(p[1])} <span style="opacity:.7">· Wikimedia Commons</span></figcaption>`;
  banner.insertAdjacentElement("afterend", fig);
}

function addHistoryNavButton(){
  // put a History button in the top nav (once)
  const nav = document.querySelector("header.bar nav.nav");
  if (!nav || document.getElementById("enh-nav-history")) return;
  const te = (typeof LANG !== "undefined" && LANG === "te");
  const b = document.createElement("button");
  b.id = "enh-nav-history";
  b.textContent = te ? "చరిత్ర" : "History";
  b.onclick = ()=>{ location.hash = "history"; };
  // insert before the Diagram mini-button if present, else append
  const ref = nav.querySelector(".ref-mini");
  if (ref) nav.insertBefore(b, ref); else nav.appendChild(b);
}

function refreshEnhLangUI(){
  const te = (typeof LANG !== "undefined" && LANG === "te");
  const navB = document.getElementById("enh-nav-history");
  if (navB) navB.textContent = te ? "చరిత్ర" : "History";
  const backB = document.getElementById("enh-back");
  if (backB) backB.textContent = te ? "← వెనుకకు" : "← Back";
}

function bindEnh(){
  // glossary + verse hover on refs
  const appEl = document.getElementById("app");
  if (appEl){
    linkGloss(appEl);
    appEl.querySelectorAll(".ref, .refs-list .ref").forEach(r=>{
      if (r.dataset.vh) return; r.dataset.vh = "1";
      r.addEventListener("mouseenter", e=>{ showVerse(r.textContent.trim(), e.clientX, e.clientY) });
      r.addEventListener("mouseleave", ()=>{ verseHideTimer = setTimeout(hideVerse, 250) });
      r.addEventListener("click", e=>{ showVerse(r.textContent.trim(), e.clientX, e.clientY) });
      r.addEventListener("touchstart", e=>{ const t=e.touches[0]; showVerse(r.textContent.trim(), t.clientX, t.clientY) },{passive:true});
    });
  }
  addTopicPhoto();
  // back buttons inside enhanced views
  document.querySelectorAll("[data-enh-back]").forEach(b=>{
    b.onclick = ()=>{ if (history.length>1) history.back(); else location.hash=""; };
  });
}

/* global listeners */
document.addEventListener("click", e=>{
  if (glossTip && !e.target.closest(".gloss")) hideGloss();
}, true);
window.addEventListener("scroll", ()=>{ hideGloss(); hideVerse(); }, {passive:true});
window.addEventListener("hashchange", ()=>{
  document.getElementById("enh-back") && document.getElementById("enh-back").remove();
  setTimeout(()=>{ makeBackBtn(); bindEnh(); addHistoryNavButton(); refreshEnhLangUI(); }, 60);
});

/* boot: after the site's own render() runs */
function boot(){
  addHistoryNavButton();
  makeBackBtn();
  bindEnh();
  refreshEnhLangUI();
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ()=> setTimeout(boot,50));
else setTimeout(boot, 50);
setTimeout(boot, 400);
})();
