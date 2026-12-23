# Maradék: nexensites.hu újraépítés

Ág: `redesign/kek-ujraepites`. A `main` ágon az éles oldal van, ahhoz nem nyúlunk. Élesítés, merge és push csak Imi kifejezett igenje után.

## Kész

- Munkák: amíg a `lib/works.ts` üres, a Munkáink szakasz, menüpont, láblécsor és sitemap-bejegyzés nem jelenik meg, a `/portfolio` a főoldalra visz. Amint bekerül egy engedélyezett ügyfél, minden magától visszajön.
- „[IMI: …]" szöveg és üres keret sehol nem látszik.
- Demókérés: a cégnév és az iparág végigmegy a főoldaltól a kvízen át az űrlapig, siker után a `/thank-you` oldalra visz.
- Kompakt sütisáv, ragadós gomb nem takar űrlapot, a foglalás nem kínál hétvégét és munkaszüneti napot.
- Új látvány: beírható vázlat a hero mellett, görgetett hatlépéses jelenet, nagy betűs előnyök, rajzolt csomagok.
- favicon.ico és PNG ikonok.

- Ellenőrzés production builden (2026-12-23): 24 oldal, nincs hibás link vagy horgony; mobil LCP lassú 4G-n 1,7–2,1 mp, CLS 0; kontraszt mindenhol legalább 4,5; Lighthouse mobil akadálymentesség és SEO 100 a főoldalon és a /demo oldalon; űrlapok tesztadattal, e-mail és adatbázis nélkül.
- Minden cikknek van megosztási képe, a régi kalkulátorra mutató link javítva.

## Következő lépés

- Imi megnézi az oldalt. Igen után: push, Vercel-előnézet, ott egy próbaküldés valódi kulcsokkal (e-mail és adatbázis), aztán élesítés.
- Külön ágon, élesítés után: Next.js 14 frissítése (támogatása 2025 októberében lejárt).

## Imi döntésére vár

- Melyik szerződött ügyfél kerülhet ki a Munkáink oldalra (név és engedély kell).
- Google-értékelő link (`NEXT_PUBLIC_GOOGLE_REVIEW_URL`, lásd `.env.example`). Addig a `/velemeny` oldal e-mailt kínál.
- Webshophoz ajánlott csomag a kvízben (`lib/quiz.ts`).
- Jogi szövegek átnézése: ÁSZF, adatkezelés, sütik, impresszum.
- Push, előnézet, élesítés.
- A piaci ársávokat bemutató blogcikk maradjon-e (saját ár nincs benne).
- Cloudflare az éles oldalon kitiltja az AI-robotokat, miközben a GEO-oldal a beengedésüket ígéri.
- `/termekek` és `/zoldhaz-energy`: régi, nyilvános oldalak, nem nyúltunk hozzájuk.
- Gmail-cím vagy saját domaines e-mail-cím legyen-e kiírva.
