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

- Imi döntései (2026-12-23): webshopot nem készítünk, minden említése kikerült az oldalról; a régi `/termekek` és `/zoldhaz-energy` oldal törölve; az ÁSZF jó; az e-mail-cím marad; Google-értékelő link most nem kell; a munkák egyelőre rejtve maradnak. Élesítés jóváhagyva.

## Következő lépés

- Külön ágon: Next.js 14 frissítése (támogatása 2025 októberében lejárt).
- Munkák: ha Imi megnevezi az ügyfelet és megvan az engedély, `lib/works.ts`.
- Cloudflare: az AI-robotok (GPTBot, ClaudeBot) tiltásának feloldása a Cloudflare felületén.
- Google Analytics és Meta Pixel azonosító, ha indul a hirdetés.
