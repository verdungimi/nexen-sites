// Single source of the blog posts. The list page, the post pages and the sitemap all read from here.
// `content` is plain HTML (p, h2, h3, ul/li, strong, a). Styling comes from `.prose-nexen`.

/** Groups of the list page, in the order they appear */
export const BLOG_TOPICS = [
  { id: "tervezes", title: "Tervezés és folyamat" },
  { id: "arak", title: "Árak és ajánlatok" },
  { id: "keresok", title: "Keresők és AI" },
] as const;

export interface BlogPost {
  slug: string;
  topic: (typeof BLOG_TOPICS)[number]["id"];
  title: string;
  /** Shorter text for the <title> tag (the site adds " | Nexen Sites", so keep this under ~44 characters) */
  seoTitle?: string;
  /** Short summary for the list page and the meta description */
  excerpt: string;
  /** ISO date (YYYY-MM-DD) of first publication */
  date: string;
  /** ISO date of the last content change. Defaults to `date`. Shown on the post and used in the sitemap. */
  updated?: string;
  readMinutes: number;
  keywords: string[];
  content: string;
}

const POSTS: Omit<BlogPost, "readMinutes">[] = [
  {
    slug: "mit-keszits-elo-weboldal-keszites-elott",
    topic: "tervezes",
    title: "Mit készíts elő, mielőtt weboldalt rendelsz?",
    seoTitle: "Mit készíts elő weboldal rendelése előtt?",
    excerpt:
      "Logó, képek, szakmai adatok, domain-hozzáférés és egy döntéshozó. Lista arról, mit gyűjts össze, hogy a weboldalad ne az anyagokra várjon.",
    date: "2026-12-24",
    keywords: ["weboldal készítés előkészítés", "mi kell egy weboldalhoz", "weboldal készítés folyamata", "domain hozzáférés"],
    content: `
<p>Egy céges weboldalhoz öt dolgot érdemes előre összeszedni: a logódat, a képeidet, a szolgáltatásaid pontos adatait, a domain és a tárhely hozzáférését, és annak a nevét, aki a végén rábólint. Kész szöveg nem kell hozzá, ha a készítő írja. Ha ez az öt megvan, a munka nem az anyagokra vár.</p>

<h2>Mi kell a legelején?</h2>
<p>Az első beszélgetéshez elég, ha három kérdésre tudod a választ:</p>
<ul>
<li><strong>Mit szeretnél többet eladni?</strong> Nem mindent egyszerre, hanem azt az egy-két szolgáltatást, amiből a legtöbb jó munkád van.</li>
<li><strong>Kinek?</strong> Lakossági ügyfélnek, cégnek, egy városban vagy az egész országban.</li>
<li><strong>Mit tegyen a látogató az oldalon?</strong> Hívjon fel, kérjen ajánlatot, vagy hagyja meg a számát.</li>
</ul>
<p>Ezekből már látszik, elég-e egyetlen oldal, vagy több aloldal kell. Ha ebben bizonytalan vagy, segít a <a href="/blog/landing-page-vagy-tobb-oldalas-weboldal-melyiket-valasszam">landing page és a többoldalas weboldal összehasonlítása</a>.</p>

<h2>Milyen képek kellenek?</h2>
<p>A saját képeid többet érnek, mint a vásárolt fotók, akkor is, ha telefonnal készültek. Az ügyfél a te munkádat, a te csapatodat és a te gépeidet akarja látni.</p>
<ul>
<li>Az eredeti fájlt küldd el, ne a Facebookról vagy Messengerről visszamentett képet. Azok tömörítettek, nagyban életlenek.</li>
<li>Természetes fényben, vízszintesen és függőlegesen is fotózz.</li>
<li>Ha van előtte-utána párod, azt mindenképp tedd bele.</li>
<li>Akinek felismerhető az arca, attól előbb kérj hozzájárulást.</li>
</ul>

<h2>Mit írj össze a szolgáltatásaidról?</h2>
<p>Megfogalmazni nem kell, vázlatpontokban is jó. Szolgáltatásonként ezt érdemes leírni:</p>
<ul>
<li>mi tartozik bele, és mi nem,</li>
<li>hol vállalod, és nagyjából mennyi idő alatt,</li>
<li>hogyan zajlik a munka az első hívástól az átadásig,</li>
<li>melyik három kérdést teszik fel a leggyakrabban az ügyfeleid.</li>
</ul>
<p>Az utolsó pont a leghasznosabb. Amit telefonon hetente elmondasz, arra az oldalnak is válaszolnia kell. Csak olyan számot és adatot írj le, ami igaz, és amit meg tudsz mutatni, ha rákérdeznek.</p>

<h2>Miért fontos, kinek a nevén van a domain?</h2>
<p>A domain az oldalad címe, például cegneved.hu. Ha egy korábbi készítő a saját nevére vagy a saját fiókjába vette, az új oldalhoz tőle kell engedélyt kérned. Ezt jobb előre rendezni, mint az élesítés napján.</p>
<table>
<thead><tr><th>Mi kell?</th><th>Hol keresd?</th></tr></thead>
<tbody>
<tr><th>Domain</th><td>A domain éves számláján szerepel a szolgáltató neve. Nála kérdezd meg, ki a domain használója.</td></tr>
<tr><th>Tárhely</th><td>A tárhelyszámlán vagy a régi készítő levelei között.</td></tr>
<tr><th>Google cégprofil</th><td>Abban a Google-fiókban, amelyikkel a cégedet a térképre feltették.</td></tr>
<tr><th>Mérés</th><td>Ha volt Google Analytics a régi oldalon, kérj hozzá tulajdonosi jogot.</td></tr>
</tbody>
</table>
<p>Jelszót ne küldj e-mailben. A legtöbb szolgáltatónál külön hozzáférést lehet adni, amit később egy kattintással visszavonsz.</p>

<h2>Ki döntsön a végén?</h2>
<p>Egy ember. Kérd ki a kollégáid véleményét, de a visszajelzést egyvalaki szedje össze egyetlen listába. Ha hárman három külön levélben kérnek három különböző dolgot, a módosítási körök erre mennek el.</p>

<h2>Rövid lista, amit kipipálhatsz</h2>
<ul>
<li>Logó, lehetőleg vektoros fájlban (SVG, PDF vagy AI)</li>
<li>Tíz-húsz saját kép eredeti méretben</li>
<li>Szolgáltatások vázlatpontokban, a gyakori kérdésekkel</li>
<li>Pontos cégadatok: név, cím, adószám, telefonszám, e-mail-cím</li>
<li>Domain, tárhely és Google cégprofil hozzáférése</li>
<li>Egy név: ki hagyja jóvá az oldalt</li>
</ul>

<h2>És ha még semmi nincs meg?</h2>
<p>Attól még elindulhatsz. Nálunk az <a href="/demo">ingyenes demóhoz</a> elég öt kérdésre válaszolni és megadni az elérhetőséged. A szövegeket mi írjuk, a domainnél és a tárhelynél pedig segítünk. A fenti lista akkor kell, ha a demo tetszett, és szerződünk: a három munkanap attól számít, hogy az anyagok megérkeztek. A teljes menetét a <a href="/folyamat">folyamat oldalon</a> találod.</p>
`,
  },
  {
    slug: "mikor-erdemes-lecserelni-a-regi-weboldalt",
    topic: "tervezes",
    title: "Mikor érdemes lecserélni a régi weboldaladat?",
    seoTitle: "Mikor cseréld le a régi weboldalad?",
    excerpt:
      "Nem attól rossz egy weboldal, hogy régi. Hat jel, hogy tényleg cserélni kell, mikor elég javítani, és mire figyelj, hogy a Google-ben ne vessz el.",
    date: "2026-12-24",
    keywords: ["weboldal csere", "weboldal újratervezés", "régi weboldal felújítása", "weboldal átirányítás"],
    content: `
<p>Akkor érdemes lecserélni a weboldaladat, ha telefonon nehezen használható, ha már nem azt mutatja, amit ma csinálsz, vagy ha senki nem tudja biztonságosan frissíteni. A kora önmagában nem ok. Ha az oldal gyors, érthető, és hoznak rajta megkeresést, elég javítani rajta.</p>

<h2>Hat jel, hogy cserélni kell</h2>
<h3>1. Telefonon nagyítani kell</h3>
<p>Nyisd meg az oldaladat a telefonodon. Ha két ujjal kell széthúznod, hogy elolvasd, vagy nem lehet egy érintéssel hívni a számodat, az érdeklődők egy része itt fordul vissza.</p>
<h3>2. Már nem azt csinálod, ami rajta van</h3>
<p>Régi szolgáltatások, elköltözött telephely, volt kollégák képei. Az ügyfél nem tudja, melyik adat igaz, ezért inkább mást hív fel.</p>
<h3>3. Nem tudsz rajta átírni semmit</h3>
<p>Ha egy telefonszám cseréjéhez is hetekig kell keresni valakit, az oldal előbb-utóbb elavul.</p>
<h3>4. Lassan nyílik meg</h3>
<p>Próbáld ki mobilneten, wifi nélkül. Ha másodpercekig fehér képernyőt látsz, azt az ügyfeled is látja. Pontosabb képet ad a Google ingyenes PageSpeed Insights eszköze.</p>
<h3>5. Nem frissül alatta a rendszer</h3>
<p>Az elavult bővítmények és rendszerek könnyebben feltörhetők. Ha évek óta senki nem frissítette, kérdezd meg, lehet-e még, vagy már csak újraépíteni érdemes.</p>
<h3>6. Nem tudod, hoz-e bármit</h3>
<p>Ha nincs mérés, nem látod, hányan hívtak vagy kértek ajánlatot az oldalról. Ez egyedül még nem ok a cserére, de amíg nem méred, csak találgatsz.</p>

<h2>Mikor elég javítani?</h2>
<table>
<thead><tr><th>Mi a gond?</th><th>Mi segít?</th></tr></thead>
<tbody>
<tr><th>Régi adatok, hiányzó szolgáltatás</th><td>Szövegfrissítés, egy-két új aloldal</td></tr>
<tr><th>Túl nagy képek miatt lassú</th><td>Képek tömörítése, felesleges szkriptek kivétele</td></tr>
<tr><th>Nehéz ajánlatot kérni</th><td>Rövidebb űrlap, hívható telefonszám</td></tr>
<tr><th>Nincs mérés</th><td>Mérés beállítása, és pár hónap adatgyűjtés a döntés előtt</td></tr>
<tr><th>Telefonon széteső, frissíthetetlen oldal</th><td>Általában új oldal, mert a foltozás gyakran több munka, mint az újraépítés</td></tr>
</tbody>
</table>

<h2>Mire figyelj, hogy a Google-ben ne vessz el?</h2>
<p>Egy csere akkor okozhat visszaesést, ha a régi oldalcímek egyszerűen megszűnnek. Ezt meg lehet előzni:</p>
<ul>
<li><strong>Készüljön lista a régi címekről.</strong> Minden aloldalé, amelyikre a Google-ből vagy máshonnan érkeznek.</li>
<li><strong>A megváltozott címek kapjanak átirányítást.</strong> Így a látogató és a kereső is az új oldalra jut, nem hibaüzenetre. Ezt 301-es átirányításnak hívják.</li>
<li><strong>Ami jól működött, maradjon meg.</strong> Ha egy szövegedre sokan érkeznek, ne töröld, hanem írd át.</li>
<li><strong>A régi oldalról legyen mentés,</strong> mielőtt lekapcsolják.</li>
<li><strong>Az új oldal címe kerüljön át</strong> a Google cégprofilodba és a Facebook-oldaladra is.</li>
</ul>
<p>Kisebb hullámzás ezek mellett is előfordulhat, amíg a Google újra bejárja az oldalt. Aki azt ígéri, hogy a helyezésed biztosan nem változik, olyat ígér, ami nem rajta múlik.</p>

<h2>Hogyan döntsd el tíz perc alatt?</h2>
<ol>
<li>Kérj meg valakit, aki nem ismeri a cégedet, hogy nyissa meg az oldalt a telefonján.</li>
<li>Fél perc után kérdezd meg, mit csinálsz, hol dolgozol, és hogyan érne el.</li>
<li>Kérd meg, hogy kérjen ajánlatot, és figyeld, hol akad el.</li>
</ol>
<p>Ha mindháromra könnyen megy, javíts, ne cserélj. Ha már az elsőnél bizonytalan, az oldal akadályoz, nem segít.</p>

<h2>Nézd meg egymás mellett a kettőt</h2>
<p>Könnyebb dönteni, ha látod is az újat. Az <a href="/demo">ingyenes demóhoz</a> add meg a mostani weboldalad címét, és egy napon belül elkészítjük, hogyan nézhetne ki. Ha a régi jobban tetszik, nem fizetsz semmit. Előtte érdemes elolvasni, <a href="/blog/mit-keszits-elo-weboldal-keszites-elott">mit készíts elő egy új oldalhoz</a>.</p>
`,
  },
  {
    slug: "mi-az-a-geo-es-miert-kell-a-weboldaladnak",
    topic: "keresok",
    title: "Mi az a GEO, és miért kell a weboldaladnak?",
    seoTitle: "Mi az a GEO? AI-keresőkre optimalizálás",
    excerpt:
      "A GEO azt jelenti, hogy a weboldalad az AI-keresőknek is érthető. Megmutatjuk, mi kell hozzá, mit tehetsz magad, és mit nem ígérhet senki.",
    date: "2026-11-10",
    keywords: ["GEO", "generative engine optimization", "AI kereső optimalizálás", "ChatGPT weboldal", "AI SEO"],
    content: `
<p>A GEO (Generative Engine Optimization) azt jelenti, hogy a weboldaladat az AI-keresőkre is felkészíted: úgy épül fel, hogy a ChatGPT, a Gemini, a Perplexity és a Claude megtalálja, megértse és idézni tudja. Nem a keresőoptimalizálás helyett van, hanem mellette. Garanciát senki nem adhat rá, hogy egy AI ajánlani fog, de az esélyedet lehet javítani.</p>

<h2>Miért lett ez most fontos?</h2>
<p>Egyre többen nem kulcsszavakat írnak a keresőbe, hanem megkérdeznek egy AI-asszisztenst: „Ki tud nekem hőszivattyút telepíteni Szegeden?” Az asszisztens ilyenkor weboldalakat olvas el, és azokból állítja össze a választ. Aki a forrásai között van, azt megemlíti. Aki nincs, az kimarad, akármilyen jó a munkája.</p>
<p>Egy kisvállalkozásnak ez azt jelenti, hogy a weboldalnak már nem csak az embereknek és a Google-nek kell érthetőnek lennie, hanem egy harmadik olvasónak is.</p>

<h2>Miben más a GEO, mint a SEO?</h2>
<table>
<thead><tr><th></th><th>SEO</th><th>GEO</th></tr></thead>
<tbody>
<tr><th>Cél</th><td>Jó hely a Google találati listáján</td><td>Megjelenés az AI válaszaiban</td></tr>
<tr><th>Ki olvassa az oldalt</th><td>A Google robotja</td><td>Az AI-keresők robotjai</td></tr>
<tr><th>Mi számít leginkább</th><td>Kulcsszavak, sebesség, hivatkozások</td><td>Egyértelmű, idézhető válaszok és következetes cégadatok</td></tr>
<tr><th>Mit lát az ügyfél</th><td>Egy linket, amire rákattinthat</td><td>Egy kész választ, benne a cég nevével</td></tr>
</tbody>
</table>
<p>A kettő egymásra épül. A gyors, jól szerkesztett, világosan megírt oldal mindkettőnek jó, a GEO ehhez tesz hozzá néhány lépést.</p>

<h2>Mi kell ahhoz, hogy az AI megtalálja az oldaladat?</h2>
<h3>Be kell engedni a robotjait</h3>
<p>Az AI-keresők saját robotokkal olvassák a weboldalakat. Ha a weboldal robots.txt fájlja vagy a tárhely botvédelme kitiltja őket, az oldalad számukra nem létezik. Ezt érdemes ellenőrizni, mert sok oldalon véletlenül van tiltva.</p>
<h3>A szövegnek ott kell lennie az oldalban</h3>
<p>Az AI-robotok többsége nem futtat JavaScriptet. Ha a szöveged csak a szkriptek lefutása után jelenik meg, a robot üres oldalt lát. Ezért a fontos tartalomnak a letöltött HTML-ben kell lennie.</p>
<h3>Egyenes válaszokat kell adni</h3>
<p>Az AI kérdésekre keres választ. Az az oldal, amelyik az első bekezdésben megmondja a lényeget, könnyen idézhető. Az, amelyik három bekezdésnyi bevezetővel indít, nem. Ugyanezért működnek jól a kérdés formájú alcímek és a gyakori kérdések.</p>
<h3>Gépnek is olvasható adatok</h3>
<p>A strukturált adat egy rövid, a látogató számára láthatatlan leírás az oldal kódjában: ki a cég, mit csinál, hol dolgozik, mikor érhető el. Ettől az AI-nak nem kell találgatnia.</p>
<h3>Mindenhol ugyanazok a cégadatok</h3>
<p>Az AI több forrásból rakja össze a képet. Ha a weboldaladon, a Google cégprofilodban és a Facebook-oldaladon más a cégnév, a cím vagy a telefonszám, bizonytalanná válik. Legyen mindenhol szóról szóra ugyanaz.</p>

<h2>Mit tehetsz meg te magad?</h2>
<ul>
<li>Kérj Google-értékelést az elégedett ügyfeleidtől.</li>
<li>Nézd át, hogy a cégneved, a címed és a telefonszámod mindenhol egyforma-e.</li>
<li>Regisztrálj szakmai katalógusokba és a Bing Places-re is.</li>
<li>Havonta kérdezd meg az AI-asszisztenseket azokról a szolgáltatásokról, amiket kínálsz, és jegyezd fel, megemlítenek-e.</li>
</ul>

<h2>Mit nem ígérhet senki?</h2>
<p>Azt, hogy az AI ajánlani fog. Az asszisztensek maguk döntik el, mit idéznek, és ez változik. Aki garantált megjelenést ígér, az olyat ígér, ami nem rajta múlik. A GEO-val azt lehet elérni, hogy semmi ne álljon az útjában annak, hogy megtaláljanak.</p>

<h2>Hogyan csináljuk mi?</h2>
<p>A Nexen Sitesnál a GEO alapjai minden csomagban benne vannak: beengedjük és ellenőrizzük az AI-robotokat, strukturált adatokat adunk meg, és válasz-első szövegeket írunk. A részleteket a <a href="/geo">GEO szolgáltatás oldalán</a> találod. Ha látnád, hogyan nézne ki ez a te cégeden, <a href="/demo">kérj ingyenes demót</a>.</p>
`,
  },
  {
    slug: "mennyibe-kerul-egy-weboldal-magyarorszagon",
    topic: "arak",
    title: "Mennyibe kerül egy weboldal Magyarországon 2026-ban?",
    seoTitle: "Mennyibe kerül egy weboldal 2026-ban?",
    excerpt:
      "Általános ársávok a magyar piacról: landing oldal, bemutatkozó oldal, céges weboldal. Mitől függ az ár, és mit kérdezz az ajánlatkérés előtt.",
    date: "2026-11-10",
    keywords: ["weboldal készítés árak", "mennyibe kerül egy weboldal", "weboldal ár 2026", "landing oldal ár"],
    content: `
<p>Egy weboldal ára Magyarországon 2026-ban nagyjából 90 ezer forinttól több millió forintig terjed. Egy landing oldal jellemzően 90–250 ezer, egy többoldalas céges weboldal 250–700 ezer forint, összetett esetben ennél jóval több. A különbséget a terjedelem, az egyedi tervezés és az adja, hogy ki írja a szöveget.</p>

<h2>Honnan vannak ezek a számok?</h2>
<p>Több hazai weboldalkészítő nyilvánosan közzétett, 2026-os árlistáját néztük át 2026 novemberében. A sávok tájékoztató jellegűek: nem hivatalos statisztika, hanem annak összefoglalása, amit a készítők maguk kiírnak. A Nexen Sites saját árát ez a cikk szándékosan nem tartalmazza, mert nálunk az ár a demo után, írásos ajánlatban szerepel.</p>

<h2>Mennyi a jellemző ár típusonként?</h2>
<table>
<thead><tr><th>Típus</th><th>Jellemző ársáv</th><th>Mire való</th></tr></thead>
<tbody>
<tr><th>Landing oldal</th><td>kb. 90–250 ezer Ft</td><td>Egy szolgáltatás vagy kampány, egyetlen cél</td></tr>
<tr><th>Bemutatkozó oldal</th><td>kb. 150–350 ezer Ft</td><td>Néhány oldalas, egyszerű online jelenlét</td></tr>
<tr><th>Többoldalas céges weboldal</th><td>kb. 250–700 ezer Ft</td><td>Több szolgáltatás, referenciák, komolyabb keresőoptimalizálás</td></tr>
</tbody>
</table>
<p>A piacon ennél olcsóbb és jóval drágább ajánlat is van. A legolcsóbbak jellemzően kész sablonra épülnek, a milliós tételek mögött többnyire nagyobb csapat és egyedi fejlesztés áll.</p>

<h2>Mitől függ az ár?</h2>
<ul>
<li><strong>Terjedelem.</strong> Egy egyoldalas landing és egy nyolc aloldalas céges weboldal között természetes a különbség: több szöveg, több tervezés, több tesztelés.</li>
<li><strong>Sablon vagy egyedi.</strong> A kész sablonból összeállított oldal olcsóbb. Az egyedileg tervezett és megírt oldal drágább, cserébe nem hasonlít száz másikra.</li>
<li><strong>Ki írja a szöveget.</strong> Sok ajánlat azt feltételezi, hogy a szöveget te adod. Ha a készítő írja, az munka, és benne kell lennie az árban.</li>
<li><strong>Funkciók.</strong> Időpontfoglalás, többnyelvűség, egyedi kalkulátor: mind külön tétel lehet.</li>
<li><strong>Keresőoptimalizálás és mérés.</strong> Van, ahol az alapok az ár részei, van, ahol külön kell kérni.</li>
</ul>

<h2>Milyen folyamatos költségekkel számolj?</h2>
<p>A weboldal az elkészülte után is pénzbe kerül, csak sokkal kevesebbe. A .hu domain évente néhány ezer forint, a tárhely jellemzően évi néhány tízezer. A karbantartás választható, a díja attól függ, mit tartalmaz: frissítést, biztonsági figyelést, kisebb módosításokat.</p>

<h2>Mit kérdezz, mielőtt ajánlatot kérsz?</h2>
<ul>
<li>Pontosan hány oldal és milyen funkciók vannak az árban?</li>
<li>Ki írja a szövegeket?</li>
<li>Hány módosítási kört tartalmaz az ár?</li>
<li>Kié lesz a kód és a dizájn, ha kifizettem?</li>
<li>Mikor kell fizetni: mekkora az előleg, és mikor esedékes a többi?</li>
<li>Mi történik, ha menet közben felmondanám?</li>
<li>Mennyi a fenntartás évente, és mit tartalmaz a karbantartás?</li>
</ul>
<p>Ha ezekre írásban kapsz választ, az ajánlatok összehasonlíthatók lesznek. Az árról és az ajánlatkérésről bővebben egy korábbi írásunkban is olvashatsz: <a href="/blog/premium-weboldal-keszites-aron-belul">mitől ér meg egy weboldal annyit, és mit kérdezz az árajánlatban</a>.</p>

<h2>Hogyan döntsd el, megéri-e?</h2>
<p>A legbiztosabb, ha fizetés előtt látod, mit kapsz. Mi ezért dolgozunk úgy, hogy előbb <a href="/demo">ingyenes demo weboldalt</a> készítünk a saját cégedre, és csak akkor fizetsz, ha tetszik. Árat ezután adunk, írásban, a pontos tartalommal.</p>
`,
  },
  {
    slug: "3-napos-weboldal-keszites-hogyan-mukodik",
    topic: "tervezes",
    title: "3 napos weboldal-készítés: így néz ki a folyamat a gyakorlatban",
    seoTitle: "3 napos weboldalkészítés: így zajlik",
    excerpt:
      "Konzultáció, szerkezet és szöveg, design, első élő változat, jóváhagyás. Megmutatjuk, mi történik a 3 munkanap alatt, és mi kell hozzá tőled.",
    date: "2024-12-15",
    keywords: ["3 napos weboldal", "weboldal készítés 3 nap alatt", "weboldal készítés folyamata", "céges weboldal"],
    content: `
<p>Amikor azt mondjuk, hogy az első működő változatot 3 munkanap alatt látod, sokan gyanakodni kezdenek: ennyi idő alatt csak sablon készülhet. A gyanú érthető, mert egy céges weboldal sok helyen hetekig vagy hónapokig készül. Ebben az írásban megmutatjuk, mi történik pontosan a 3 munkanap alatt, és miért nem a minőségből vesszük el az időt.</p>

<h2>Miért tart máshol hetekig?</h2>
<p>A legtöbb weboldalprojekt nem a munkától lassú, hanem a várakozástól. Hetekig készül a szöveg, mert senki nem felel érte. Napokig áll a design, mert nem dőlt el, mit kell mondania az oldalnak. A megrendelő és a kivitelező e-mailekben egyeztet, és minden kör újabb hetet visz el.</p>
<p>Mi úgy kerüljük ezt el, hogy a döntéseket előre hozzuk. A konzultáción összegyűjtünk mindent, ami a munkához kell, a szövegeket pedig mi írjuk. Így a 3 munkanap tényleg munkával telik, nem várakozással.</p>

<h2>A folyamat lépései</h2>

<h3>Indulás előtt: konzultáció</h3>
<p>Online beszélgetünk a cégedről, az ügyfeleidről és arról, mit csinál most a weboldalad, és mit nem. Megnézzük, milyen kérdésekkel keresnek meg a jó ügyfelek, és mi tartja vissza őket az ajánlatkéréstől. Ha kiderül, hogy nem vagyunk jó páros, ezt ott elmondjuk. Ha igen, írásos ajánlatot kapsz a terjedelemről, és megrendeléskor előleget fizetsz.</p>
<p>A 3 munkanap akkor indul, amikor a konzultáció megvolt, és megérkeztek tőled a szükséges anyagok: a logód, a képeid, ha vannak, és azok a szakmai részletek, amelyeket csak te tudsz.</p>

<h3>1. munkanap: szerkezet és szöveg</h3>
<p>A konzultáción elhangzottakból megírjuk az oldal szerkezetét és szövegeit. Itt dől el, milyen sorrendben kap választ a látogató a kérdéseire: mit csinálsz, kinek, miben vagy más, miért bízhat benned, és hogyan kérhet ajánlatot. A szöveget a te szakmai nyelveden írjuk, de úgy, hogy egy laikus ügyfél is értse.</p>

<h3>2. munkanap: design és fejlesztés</h3>
<p>A kész szerkezetre megtervezzük és felépítjük az oldalt, a céged arculatához igazítva. A telefonos nézet ugyanannyi figyelmet kap, mint az asztali, mert sok ügyfeled először telefonon találkozik az oldaladdal. Közben arra is figyelünk, hogy az oldal gyorsan betöltsön, és az ajánlatkérés minden képernyőn kényelmes legyen.</p>

<h3>3. munkanap: első élő változat</h3>
<p>Megkapod az élő előnézeti linket. Végigkattintod telefonon és gépen, és elmondod, mit módosítsunk. Két javítási kör benne van, így a visszajelzéseid alapján addig finomítjuk a szövegeket és a részleteket, amíg az oldal azt mondja, amit mondania kell.</p>

<h3>Jóváhagyás, élesítés, végösszeg</h3>
<p>Amikor elégedett vagy, jóváhagyod az oldalt. Ekkor élesítjük a saját domaineden, és ekkor fizeted ki a végösszeg hátralévő részét. A maradékot tehát olyan munkáért fizeted, amelyet már láttál és elfogadtál. Ha szeretnéd, havi gondozással ezután is mi figyelünk az oldalra.</p>

<h2>Mi kell ehhez tőled?</h2>
<p>A tempó nemcsak rajtunk múlik. Három dolog segít a legtöbbet:</p>
<ul>
<li><strong>Az anyagok időben.</strong> A logó, a képek és a szakmai részletek a konzultáció után minél hamarabb érkezzenek meg.</li>
<li><strong>Összefoglalt visszajelzés.</strong> Az első változatnál őszinte, konkrét észrevételeket kérünk, lehetőleg egy listában, nem napokon át részletekben.</li>
<li><strong>Egy döntéshozó.</strong> Ha többen szólnak bele egymástól függetlenül, a javítási körök elhúzódnak.</li>
</ul>
<p>Ha ezek megvannak, a 3 munkanap tartható, és a javítási körök sem húzódnak el.</p>

<h2>Mit jelent a 3 munkanap, és mit nem?</h2>
<p>A 3 munkanap az első működő, élő változatig tart. A javítási körök és az élesítés ezután jönnek, a te visszajelzéseid tempójában. Ha egy projekthez különleges funkció kell, például többnyelvűség vagy egy külső rendszerrel való összekötés, az ütemezést a konzultáción külön megbeszéljük.</p>

<p>Ha szeretnéd tudni, hogyan nézne ki mindez a te cégednél, <a href="/demo">kérd az ingyenes demót</a>. Előtte a teljes folyamatot is <a href="/folyamat">végignézheted</a>.</p>
`,
  },
  {
    slug: "landing-page-vagy-tobb-oldalas-weboldal-melyiket-valasszam",
    topic: "tervezes",
    title: "Landing page vagy több oldalas weboldal: melyiket válaszd?",
    seoTitle: "Landing page vagy többoldalas weboldal?",
    excerpt:
      "Egyetlen oldal egyetlen céllal, vagy teljes céges bemutatkozás több aloldallal? Megmutatjuk, mikor melyik hoz több ajánlatkérést.",
    date: "2024-12-10",
    keywords: ["landing page", "több oldalas weboldal", "egyoldalas weboldal", "céges weboldal", "weboldal tervezés"],
    content: `
<p>Egy új weboldalnál az egyik első kérdés, hogy elég-e egyetlen, hosszú oldal, vagy több aloldal kell. A jó válasz nem attól függ, melyik a divatosabb, hanem attól, hogyan dönt az ügyfeled, mielőtt felhív vagy ajánlatot kér.</p>

<h2>Mi a landing page?</h2>
<p>A landing page egyetlen, jól tagolt oldal, amelynek egy dolga van: rávenni a látogatót egy konkrét lépésre. Szolgáltató cégnél ez szinte mindig az ajánlatkérés, a visszahívás kérése vagy az időpontfoglalás. Nincs menü, amelyben elkalandozhat a látogató, minden szakasz ugyanabba az irányba viszi.</p>

<h2>Mikor elég egy landing page?</h2>
<ul>
<li>Egy fő szolgáltatásod van, vagy egyetlen szolgáltatást szeretnél kiemelni.</li>
<li>Hirdetésből érkeznek a látogatók, és pontosan azt kell látniuk, amire a hirdetésben kattintottak.</li>
<li>Rövid kampányt indítasz, például egy szezonális ajánlatra.</li>
<li>Gyorsan kell egy ajánlatkérésre tervezett oldal, amíg a teljes weboldal elkészül.</li>
</ul>

<h2>Mikor kell több oldalas weboldal?</h2>
<ul>
<li>Több, egymástól eltérő szolgáltatásod van, és mindegyiknek más az ügyfele.</li>
<li>Az ügyfeleid alaposan körülnéznek, mielőtt döntenek: referenciákat, csapatot, folyamatot keresnek.</li>
<li>Fontos, hogy a Google-ben szolgáltatásonként külön is megtaláljanak.</li>
<li>Hosszú távú, bizalomépítő bemutatkozásra van szükséged, nem csak egy kampányra.</li>
</ul>

<h2>Egy tipikus helyzet</h2>
<p>Vegyünk egy épületgépészeti céget, amely hőszivattyút, klímát és kazáncserét is vállal. Ha mindent egyetlen oldalra zsúfol, rosszul jár: aki hőszivattyút keres, más kérdésekre vár választ, mint aki csak egy klímát szereltetne fel. Ugyanez a cég viszont egy tavaszi klímakampányhoz jól használhat egy külön landing page-et, amely csak erről szól.</p>

<h2>Nem kell mindig választani</h2>
<p>A két megoldás jól kiegészíti egymást. Sok szolgáltató cégnek az a legjobb, ha van egy több oldalas céges weboldala, mellette pedig külön landing oldalak a hirdetett szolgáltatásokhoz. Így a hirdetésből érkező látogató azt látja, amire kattintott, a többiek pedig a teljes bemutatkozást találják.</p>

<h2>Terjedelem és időzítés</h2>
<p>Egy landing page kisebb terjedelmű, ezért kevesebb szöveget, egyeztetést és javítást igényel. Az első működő változatot mindkét esetben 3 munkanap alatt látod, a több oldalas weboldalnál viszont a konzultáción több döntést kell előre meghozni. Hogy nálad melyik éri meg jobban, azt az ügyfeleid döntési folyamata mondja meg, nem az oldalak száma.</p>

<p>Ha nem vagy biztos benne, melyik illik a cégedhez, <a href="/kapcsolat">írd meg, és visszahívunk</a>. A lehetséges terjedelmeket a <a href="/packages">szolgáltatásaink</a> között is áttekintheted.</p>
`,
  },
  {
    slug: "seo-optimalizalas-modern-weboldalhoz-tippek",
    topic: "keresok",
    title: "SEO-alapok céges weboldalhoz: amire tényleg érdemes figyelni",
    seoTitle: "SEO-alapok céges weboldalhoz",
    excerpt:
      "Gyors betöltés, jó mobilnézet, átlátható szerkezet, érthető szöveg és pontos Google cégprofil: az SEO-alapok egy szolgáltató cégnél, trükkök nélkül.",
    date: "2024-12-05",
    keywords: ["SEO optimalizálás", "weboldal SEO", "keresőoptimalizálás", "helyi SEO", "Google cégprofil"],
    content: `
<p>A keresőoptimalizálásról (SEO) sok a félreértés. Van, aki szerint néhány kulcsszó elég, és van, aki gyors, garantált első helyet ígér. Egyik sem igaz. Ebben az írásban azokat az alapokat vesszük sorra, amelyek egy szolgáltató cég weboldalánál valóban számítanak.</p>

<h2>Mit jelent az SEO egy szolgáltató cégnek?</h2>
<p>Azt, hogy a weboldalad úgy épül fel, hogy a Google megértse, mit csinálsz és hol, és azoknak mutassa meg, akik éppen ilyen szolgáltatást keresnek. Egy könyvelőirodának vagy egy tetőfedő cégnek nem országos forgalom kell, hanem az, hogy a környékbeli, valódi érdeklődők megtalálják.</p>

<h2>Technikai alapok</h2>

<h3>Gyors betöltés</h3>
<p>A lassú oldalt a látogatók hamar elhagyják, és a Google is figyeli, milyen élményt ad egy oldal. Optimalizált képek, felesleges elemek nélküli felépítés és megbízható tárhely: ezek nem látszanak, de minden látogatásnál számítanak.</p>

<h3>Mobilnézet</h3>
<p>A Google elsősorban az oldalad mobilos változata alapján értékel. Ha telefonon nehezen olvasható, vagy nehéz rajta ajánlatot kérni, az a helyezéseden és az érdeklődők számán is meglátszik.</p>

<h3>Átlátható szerkezet</h3>
<p>Minden fő szolgáltatásnak legyen saját oldala, érthető címmel és világos címsorokkal. Így a látogató és a Google is könnyen eligazodik, és egy konkrét keresésre a konkrét szolgáltatás oldala jelenhet meg.</p>

<h2>Tartalom</h2>

<h3>Az ügyfeleid szavaival</h3>
<p>A szakmai nyelv és az ügyfél nyelve gyakran eltér. Lehet, hogy te hőtermelő berendezés cseréjéről beszélsz, az ügyfeled viszont kazáncserét keres. Érdemes azokra a kifejezésekre építeni, amelyekkel a te ügyfeleid keresnek, és amelyekben reálisan esélyed van.</p>

<h3>Érdemi válaszok</h3>
<p>A Google azt az oldalt részesíti előnyben, amely válaszol a kereső kérdésére. Mit csinálsz pontosan, milyen területen, mennyi idő alatt, hogyan zajlik a munka, mire számíthat az ügyfél? Ha ezekre világosan válaszolsz, az a keresőnek és az érdeklődőnek is segít.</p>

<h2>Helyi láthatóság</h2>
<p>Szolgáltató cégeknél a helyi keresésekben a Google cégprofil gyakran legalább annyit számít, mint maga a weboldal. Legyen pontos a neved, a címed, a telefonszámod és a nyitvatartásod, egyezzenek ezek a weboldaladon szereplő adatokkal, és kérj értékelést az elégedett ügyfeleidtől.</p>

<h2>Hivatkozások</h2>
<p>Ha más, a szakmádhoz kapcsolódó oldalak linkelnek rád, például szakmai szövetségek, beszállítók vagy helyi cégkatalógusok, az növeli az oldalad hitelességét. Itt a minőség számít, nem a mennyiség: a megvásárolt linkcsomagok többet árthatnak, mint amennyit használnak.</p>

<h2>Mennyi idő alatt látszik az eredmény?</h2>
<p>A keresőoptimalizálás hosszú távú munka. A technikai alapokat és az átlátható szerkezetet az első naptól beépíthetjük, de a helyezések javulása hetekben és hónapokban mérhető, nem napokban. Ha valaki ennél gyorsabb, garantált eredményt ígér, érdemes megkérdezni, pontosan hogyan.</p>

<p>Minden oldalt keresőbarát szerkezettel, gyors betöltéssel és alapszintű SEO-beállításokkal adunk át, és segítünk rendbe tenni a Google cégprofilodat. Ha szeretnéd átnézni, hol tart most az oldalad, <a href="/kapcsolat">írj nekünk</a>, és visszahívunk.</p>
`,
  },
  {
    slug: "mobilbarat-weboldal-keszites-mi-a-fontos",
    topic: "tervezes",
    title: "Mobilbarát weboldal: mitől kérnek ajánlatot telefonról is?",
    seoTitle: "Mobilbarát weboldal: ajánlatkérés telefonról",
    excerpt:
      "Sok ügyfeled telefonon találkozik először a céged oldalával. Mitől lesz egy weboldal kényelmes mobilon, és miért múlik ezen az ajánlatkérések száma?",
    date: "2024-11-28",
    keywords: ["mobilbarát weboldal", "reszponzív weboldal", "mobil optimalizálás", "weboldal készítés"],
    content: `
<p>Egy leendő ügyfél gyakran munka közben, két hívás között vagy este otthon keres rá a cégedre, és ilyenkor a telefonja van a kezében. Ha az oldalad ott nehezen olvasható, lassan tölt be, vagy nem találja rajta a telefonszámodat, továbblép a következő találatra. A mobilbarát weboldal ezért nem technikai részlet, hanem ügyfélszerzési kérdés.</p>

<h2>Miért számít ennyire?</h2>
<ul>
<li>Sok ügyfeled először telefonon néz meg, és ez alapján dönti el, felhív-e.</li>
<li>A Google elsősorban a mobilos változat alapján értékeli az oldaladat.</li>
<li>Telefonon kevesebb a türelem: amit a látogató nem talál meg azonnal, azt nem keresgéli.</li>
<li>Ha telefonról is kényelmes ajánlatot kérni, több érdeklődő jut el a megkeresésig.</li>
</ul>

<h2>Nem elég, ha egymás alá rendeződik</h2>
<p>Sok régi oldal technikailag reszponzív, vagyis kisebb képernyőn egymás alá rendezi az elemeket. Ettől még lehet kényelmetlen: apró betűk, egymáshoz túl közeli gombok, hosszú bevezetők, amelyeken át kell görgetni. A mobilbarát oldal nem az asztali változat összenyomott mása, hanem telefonra végiggondolt felület.</p>

<h2>Mire figyelünk telefonos nézetben?</h2>

<h3>Olvasható szöveg</h3>
<p>Elég nagy betűméret, rövid bekezdések, jó kontraszt. A látogatónak ne kelljen nagyítania ahhoz, hogy megértse, mit kínálsz.</p>

<h3>Kéznél lévő kapcsolat</h3>
<p>A telefonszám legyen egy érintéssel hívható, az ajánlatkérés vagy az időpontfoglalás pedig mindig könnyen elérhető. Ha egy telefonszámért a lap aljára kell görgetni, sokan nem teszik meg.</p>

<h3>Kényelmes űrlapok</h3>
<p>Csak azt kérdezd, ami tényleg kell. A mezők legyenek elég nagyok, és a telefon a megfelelő billentyűzetet hozza fel: számokat a telefonszámhoz, @ jelet az e-mail-címhez.</p>

<h3>Elég nagy gombok</h3>
<p>A gomboknak és a linkeknek elég nagynak és egymástól elég távol kell lenniük ahhoz, hogy a látogató ne koppintson mellé.</p>

<h3>Gyors betöltés mobilneten</h3>
<p>Mobilneten minden felesleges nagy kép és külső szkript érezhetően lassít. Az optimalizált képek és a könnyű felépítés itt térülnek meg igazán.</p>

<h2>A telefonos nézet nálunk nem utólagos</h2>
<p>A telefonos nézetet ugyanolyan gondosan tervezzük, mint az asztalit, és az első élő változatot mindkettőn végignézed. Így már a javítási körök előtt kiderül, ha valami telefonon nem működik jól.</p>

<h2>Egy gyors önellenőrzés</h2>
<p>Nyisd meg most a saját oldaladat telefonon, és próbálj ki három dolgot:</p>
<ul>
<li>Érted-e néhány másodperc alatt, mit csinál a cég, és kinek?</li>
<li>Fel tudod-e hívni a céget egyetlen érintéssel?</li>
<li>El tudod-e küldeni az ajánlatkérést bosszankodás nélkül?</li>
</ul>
<p>Ha bármelyik nehézkes, ott most érdeklődőket veszítesz.</p>

<p>Ha szeretnéd, telefonon közösen is átnézzük a mostani oldaladat: <a href="/kapcsolat">hagyd meg a számod</a>, és hívunk.</p>
`,
  },
  {
    slug: "premium-weboldal-keszites-aron-belul",
    topic: "arak",
    title: "Mitől ér meg egy weboldal annyit, és mit kérdezz az árajánlatban?",
    seoTitle: "Mitől ér meg egy weboldal annyit?",
    excerpt:
      "Két weboldal-ajánlat között ritkán a design a valódi különbség. Megmutatjuk, mitől lesz egy weboldal befektetés, és mit kérdezz döntés előtt.",
    date: "2024-11-20",
    keywords: ["prémium weboldal", "weboldal árajánlat", "weboldal készítés", "weboldal megtérülése", "céges weboldal"],
    content: `
<p>Ha két-három ajánlatot kérsz egy weboldalra, jó eséllyel nagyon eltérő összegeket kapsz. Első ránézésre mindegyik ugyanazt ígéri: szép, mobilbarát, keresőbarát oldalt. A különbség a sorok között van, és ezt érdemes előre kibontani. Egy rosszul választott weboldal ugyanis nem a számlán drága, hanem az elmaradt megkeresésekben.</p>

<h2>A weboldal befektetés, nem költség</h2>
<p>Egy bejáratott szolgáltató cégnél egyetlen új megbízás értéke gyakran százezrekben vagy milliókban mérhető. Ha egy weboldal évente csak néhány jó ügyféllel többet hoz, az már többszörösen megtérülhet. Ha viszont jól néz ki, de senki nem kér rajta ajánlatot, akkor bármennyibe került, kidobott pénz. Ezért érdemes előbb látni, mit kapsz: az <a href="/demo">ingyenes demo</a> a saját cégedre készül, és csak akkor fizetsz, ha tetszik.</p>

<h2>Mitől lesz értéke egy weboldalnak?</h2>
<ul>
<li><strong>Átgondolt szöveg.</strong> A látogató azért kér ajánlatot, mert érti, mit kap, és bízik benned. Ezt a szöveg éri el, nem a díszítés.</li>
<li><strong>Az ügyfeleid döntésére épülő szerkezet.</strong> Milyen kérdéseket tesz fel egy ügyfél, mielőtt felhív, és milyen sorrendben kap rájuk választ?</li>
<li><strong>Egyszerű ajánlatkérés.</strong> Kevés, jól megválasztott mező, és ha kell, szűrőkérdések, hogy a komoly érdeklődők jussanak el hozzád.</li>
<li><strong>Mérés.</strong> Ha nem látod, honnan jönnek az érdeklődők, azt sem tudod, mi működik.</li>
<li><strong>Gondozás az átadás után.</strong> Frissítések, biztonsági figyelés és kisebb módosítások, hogy az oldal egy év múlva is ugyanúgy dolgozzon.</li>
</ul>

<h2>Mit kérdezz az árajánlatban?</h2>
<p>Ezekre a kérdésekre érdemes írásban választ kérni, mielőtt döntesz:</p>
<ul>
<li>Ki írja a szövegeket, és mire épülnek?</li>
<li>Hány aloldal és milyen funkciók tartoznak bele pontosan?</li>
<li>Hány javítási kör van benne, és mi számít külön munkának?</li>
<li>Mikor látod az első működő változatot, és mikor kerül élesbe az oldal?</li>
<li>Hogyan fizetsz: mekkora az előleg, és mikor esedékes a többi?</li>
<li>Kié lesz a kész oldal, és hozzáférsz-e mindenhez: a domainhez, a tárhelyhez, a méréshez?</li>
<li>Be lesz-e állítva a mérés, hogy lásd, honnan jönnek az érdeklődők?</li>
<li>Mi történik az átadás után, ha módosítani kell valamit?</li>
</ul>

<h2>Amikor érdemes óvatosnak lenni</h2>
<ul>
<li>Ha az ajánlatban csak annyi áll, hogy „weboldal készítése”, részletezés nélkül.</li>
<li>Ha a szövegírást teljesen rád hagyják, de ezt előre nem mondják ki.</li>
<li>Ha garantált első helyet ígérnek a Google-ben.</li>
<li>Ha a teljes összeget előre kérik, és nincs leírva, mit kapsz és mikor.</li>
</ul>

<h2>Hogyan adunk mi ajánlatot?</h2>
<p>Árat nem táblázatból adunk, hanem a konzultáció után, írásos ajánlatban, mert egy bemutatkozó oldal és egy többoldalas céges weboldal terjedelme nagyon eltér. Az ajánlatban szerepel, mit kapsz, mikor, és hogyan fizetsz: megrendeléskor előleget, a végösszeg hátralévő részét pedig akkor, amikor az elkészült oldalt jóváhagytad. Két javítási kör minden esetben benne van.</p>

<p>Ha szeretnél ilyen ajánlatot a saját cégedre, <a href="/demo">kérd az ingyenes demót</a>.</p>
`,
  },
  {
    slug: "weboldal-keszites-budapest-tippek-es-trendek",
    topic: "keresok",
    title: "Weboldal-készítés budapesti cégeknek: mi működik a helyi piacon?",
    seoTitle: "Weboldalkészítés budapesti cégeknek",
    excerpt:
      "Nagy verseny, sok hasonló ajánlat, gyorsan döntő ügyfelek. Gyakorlati tanácsok budapesti szolgáltató cégeknek a helyi keresésekhez.",
    date: "2024-11-15",
    keywords: ["weboldal készítés Budapest", "helyi SEO", "budapesti cégek weboldala", "Google cégprofil", "céges weboldal"],
    content: `
<p>Budapesten szinte minden szolgáltatásért tucatnyi cég versenyez ugyanazokért az ügyfelekért. Aki klímaszerelőt, fogorvost vagy könyvelőt keres, pár perc alatt több oldalt is megnyit, és gyorsan dönt: kit hív fel, és melyik oldalt zárja be. Ebben a helyzetben a weboldalnak nem elég léteznie, ki is kell emelkednie.</p>

<h2>A budapesti piac sajátosságai</h2>
<p>A nagy verseny miatt a látogató ritkán olvas végig egy oldalt. Már az első képernyőn el kell dőlnie, hogy jó helyen jár-e: mit csinálsz, melyik kerületekben vagy környéken dolgozol, és miért érdemes téged választania. Az általános szövegek, amelyek bármelyik cégre igazak lehetnének, itt különösen gyengén teljesítenek.</p>

<h2>Helyi keresés</h2>
<p>A helyi keresésekben, például „villanyszerelő XIII. kerület” vagy „könyvelő Buda”, a Google cégprofil és a weboldal együtt dolgozik. Érdemes:</p>
<ul>
<li>pontosan megadni, mely kerületekben vagy településeken vállalsz munkát,</li>
<li>a Google cégprofilt teljesen kitölteni, képekkel és friss adatokkal,</li>
<li>a cégnevet, a címet és a telefonszámot mindenhol ugyanúgy feltüntetni,</li>
<li>rendszeresen értékelést kérni az elégedett ügyfelektől.</li>
</ul>

<h2>Konkrét, magyar nyelvű tartalom</h2>
<p>A helyi ügyfél a saját kérdéseire keres választ. Mennyi idő alatt tudsz kijönni, vállalsz-e sürgős munkát, hogyan zajlik az első egyeztetés, milyen hasonló munkáid voltak már? A konkrét válaszok bizalmat építenek, és a keresőben is segítenek.</p>

<h2>Mi működik most?</h2>
<p>A divatos megoldásoknál többet érnek azok az alapok, amelyekre az ügyfél döntése épül. Jól teljesítenek azok az oldalak, amelyek:</p>
<ul>
<li>tiszták és könnyen átláthatók, felesleges díszítés nélkül,</li>
<li>gyorsan betöltenek, mobilneten is,</li>
<li>telefonon ugyanolyan kényelmesek, mint gépen,</li>
<li>egyértelmű, egy lépésben elérhető ajánlatkérést kínálnak,</li>
<li>valódi munkákat és valódi folyamatot mutatnak be.</li>
</ul>

<h2>Budapesti oldalhoz nem kell budapesti stúdió</h2>
<p>Mi Kecskemétről dolgozunk, de a konzultáció online zajlik, így budapesti cégekkel ugyanúgy dolgozunk, mint az ország bármely más részéről érkezőkkel. A helyi piacot a konzultáción a te ügyfeleiden keresztül ismerjük meg: kik ők, mit keresnek, és mi alapján választanak.</p>

<p>Budapesti cégként szeretnéd, hogy az oldalad kiemelkedjen a helyi versenyben? <a href="/demo">Kérd az ingyenes demót</a>, és nézd meg, milyen lehetne a te oldalad.</p>
`,
  },
];

/** Rough reading time at ~200 words per minute, never less than 1 minute. */
function estimateReadMinutes(html: string): number {
  const words = html.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export const BLOG_POSTS: BlogPost[] = POSTS.map((post) => ({
  ...post,
  readMinutes: estimateReadMinutes(post.content),
})).sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

/** Date of the last content change (falls back to the publication date). */
export function postUpdated(post: BlogPost): string {
  return post.updated ?? post.date;
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

/** "2024. december 15." */
export function formatPostDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("hu-HU", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
