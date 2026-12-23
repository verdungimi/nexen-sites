# Maradék: nexensites.hu újraépítés

Ág: `redesign/kek-ujraepites`. A `main` ágon az éles oldal van, ahhoz nem nyúlunk. Élesítés, merge és push csak Imi kifejezett igenje után.

## Kész

- Munkák: amíg a `lib/works.ts` üres, a Munkáink szakasz, menüpont, láblécsor és sitemap-bejegyzés nem jelenik meg, a `/portfolio` a főoldalra visz. Amint bekerül egy engedélyezett ügyfél, minden magától visszajön.
- „[IMI: …]" szöveg és üres keret sehol nem látszik.
- Demókérés: a cégnév és az iparág végigmegy a főoldaltól a kvízen át az űrlapig, siker után a `/thank-you` oldalra visz.
- Kompakt sütisáv, ragadós gomb nem takar űrlapot, a foglalás nem kínál hétvégét és munkaszüneti napot.
- Új látvány: beírható vázlat a hero mellett, görgetett hatlépéses jelenet, nagy betűs előnyök, rajzolt csomagok.
- favicon.ico és PNG ikonok.

## Következő lépés

- Teljes ellenőrzés production builden: minden oldal 390 és 1440 px, linkek, kontraszt, LCP, CLS.

## Imi döntésére vár

- Melyik szerződött ügyfél kerülhet ki a Munkáink oldalra (név és engedély kell).
- Google-értékelő link (`NEXT_PUBLIC_GOOGLE_REVIEW_URL`, lásd `.env.example`). Addig a `/velemeny` oldal e-mailt kínál.
- Webshophoz ajánlott csomag a kvízben (`lib/quiz.ts`).
- Jogi szövegek átnézése: ÁSZF, adatkezelés, sütik, impresszum.
- Push, előnézet, élesítés.
