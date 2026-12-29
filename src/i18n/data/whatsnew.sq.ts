// Albanian strings of /whats-new (English and the field notes: src/i18n/strings/whatsnew.ts).
import type { WhatsNew } from '../strings/whatsnew';

export const whatsNew: WhatsNew = {
  title: 'Çfarë ka të re | Octapse',
  description: 'Çfarë ndryshoi në çdo version të Octapse, me fjalë të thjeshta.',
  kicker: 'Çfarë ka të re',
  h1: 'Çfarë ndryshoi, version pas versioni.',
  ledeSimple: 'Çdo version i Octapse në disa fjali të thjeshta, më i riu në krye. Kaloni te „Ekspert“ lart për hollësitë.',
  ledeExpert: 'Shënimet e versioneve, më i riu në krye. Versionet e testimit janë botime paraprake për testuesit; versioni i parë publik është v0.1.1.',
  listLabel: 'Versionet',
  feed: "Mund t'i ndiqni versionet e reja në çdo lexues feed-esh me {link}.",
  feedLink: 'adresën e feed-it',
  test: 'Version testimi',
  entries: {
    'v0.1.1': {
      s: [
        'Versioni i parë publik: për Linux, Android, Windows dhe Mac.',
        'Të reja që nga versioni i fundit i testimit: shënime të kyçura, historiku i versioneve, kalendar dhe kujtesa, vizatime dhe harta mendore.',
        'Ende nuk është provuar çdo pajisje. Nëse diçka nuk shkon, na shkruani.',
      ],
      e: [
        'Versioni i parë publik: aplikacioni Android i nënshkruar me çelësin e botimit, .deb, .rpm dhe .AppImage për Linux, program instalimi për Windows, aplikacion për Mac me çip Apple dhe Intel.',
        'Shënime të kyçura, historiku i versioneve, kopje rezervë që mund të rikthehen, vizatime, harta mendore, kalendar, planifikues, kujtesa, grafikë dhe më shumë formate eksporti.',
        'E kontrolluar me teste automatike dhe në makina prove, ende jo në një telefon të vërtetë, në një PC të vërtetë me Windows ose në nisjen e parë në një Mac privat.',
        'Në Mac mungojnë ende: kujtesat, regjistrimi i zërit, kyçja e aplikacionit dhe hapja e një shënimi nga Finder.',
      ],
    },
    'v0.1.0-m2.16': {
      s: [
        'Kërkimi e gjen një fjalë pavarësisht theksave ose shkronjave të mëdha: „cafe“ gjen „Café“, në shumë gjuhë dhe alfabete.',
        'Një datë që nuk është datë e vërtetë merr një shenjë të vogël, në vend që të përfundojë në listën tuaj „Sot“.',
        'Ruajtja i mban etiketat dhe komentet që menaxheri i skedarëve i ka shtuar një skedari.',
      ],
      e: [
        'Një rregull i vetëm normalizimi për kërkimin, kalimin e shpejtë, sugjerimet [[ dhe gjetjen në shënim: theksat, shkronjat e mëdha e të vogla dhe variantet e shkronjave në të gjitha shkrimet.',
        'Fjalët gjenden brenda fjalive në kinezisht, japonisht, tajlandisht, laosisht, khmerisht dhe birmanisht; dy shkronja nisin një kërkim sipas fillimit të fjalës.',
        'Një riemërtim ose një fshirje e ndërprerë nga një rrëzim ofron zhbërjen herën tjetër që hapet dosja.',
        'Një datë e pavlefshme @due(…) shënohet „not a date“ (nuk është datë) dhe lihet jashtë „Sot“ dhe „Në vijim“.',
        'Dosjet në rrjet rilexohen kur dritarja merr fokusin; atributet e zgjeruara të skedarëve mbeten pas ruajtjes.',
      ],
    },
    'v0.1.0-m2.15': {
      s: [
        'Një shirit veglash për formatimin edhe në kompjuter: shkronja të trasha, tituj, lista, tabela, figura dhe të tjera, secila me shkurtoren e vet të tastierës.',
        'Një tastierë matematike i shkruan formulat për ju, me shkronja greke, shigjeta dhe simbole në skeda.',
        'Kutitë me ngjyrë në shënime dhe teksti i theksuar duken ashtu siç i keni shkruar.',
      ],
      e: [
        'Shirit veglash formatimi në kompjuter, me një meny „Insert“; shkurtore si Ctrl+B, Ctrl+K, Ctrl+1–6 dhe Alt+F10 për të kaluar te shiriti.',
        'Rreshti i matematikës (∑ ose Alt+=): gjashtë skeda që fusin shabllone $…$; Tab kalon te vendi bosh i radhës.',
        'Shfaqen kutitë e theksimit me ikonë dhe shigjetë palosjeje, %%comments%%, ==highlights== dhe blloqet $$ që kalojnë mbi rreshta bosh.',
        'Mbarimet e rreshtave (LF, CRLF ose të përziera) mbeten saktësisht siç ishin kur redaktohet një shënim.',
      ],
    },
    'v0.1.0-m2.14': {
      s: [
        'Tërhiqni skedat në radhën që doni.',
        'Më e lehtë për t’u lexuar dhe për t’u përdorur pa mi: tekst më i errët, një unazë fokusi e qartë, rreshta më të lartë me tekst të madh të sistemit.',
        'Lexuesit e ekranit emërtojnë çdo buton dhe njoftojnë problemet menjëherë.',
      ],
      e: [
        'Rirenditja e skedave me tërheqje, me shtypje të gjatë ose me Ctrl+Shift+PageUp/PageDown.',
        'Telefonat: „Open a note by name“, „All commands“ (në anglisht, si në aplikacion) dhe kërkim i kufizuar në një dosje.',
        'Kalimi i shpejtë dhe sugjerimet [[ përputhen edhe me emrat alternativë të një shënimi.',
        'Rishikim i aksesueshmërisë: kontrast, përdorim i plotë me tastierë me fokus të dukshëm, rreshta që shkallëzohen, emra dhe rajone të gjalla për lexuesit e ekranit.',
        'Një librari për adresat e internetit u përditësua pas një njoftimi sigurie.',
      ],
    },
    'v0.1.0-m2.13': {
      s: [
        'Shtimi i figurave funksionon në Android.',
        'Fotot kërkojnë shumë më pak memorie.',
        'Çdo skedar mund të futet në një shënim, dhe kur e prekni, hapet në aplikacionin e duhur.',
      ],
      e: [
        'Rregullon importin e figurave në Android (m2.12 e refuzonte skedarin).',
        'Figurat shfaqen nga një kopje me madhësinë e ekranit në memorien e përkohshme të aplikacionit; skedari origjinal nuk ndryshohet kurrë.',
        '![[name.png]] e gjen një figurë në çdo dosje; skedarët e tjerë shfaqen si kartela të vogla me emër dhe madhësi dhe hapen në aplikacionin e sistemit. Programet dhe skriptet nuk hapen kurrë.',
        'Skriptet dhe lidhjet javascript: në shënime shfaqen si tekst dhe nuk ekzekutohen kurrë.',
      ],
    },
    'v0.1.0-m2.12': {
      s: [
        'Figura në shënime: ngjitni, lëshoni ose zgjidhni një foto, dhe ajo shfaqet menjëherë.',
        'Pika e vogël pranë një shënimi ju tregon nëse u ruajt, dhe pse jo.',
        'Niset më shpejt kur dosja ka shumë shënime.',
      ],
      e: [
        'Ngjitja, lëshimi ose zgjedhësi i fotove e kopjon skedarin të pandryshuar në një dosje bashkëngjitjesh dhe shkruan një lidhje Markdown.',
        'Shfaqen figurat ekzistuese nga lidhjet e figurave Markdown dhe ![[…]]; adresat e internetit nuk ngarkohen kurrë.',
        'Pika e gjendjes së ruajtjes e shpjegon veten kur e prekni ose e mbani të shtypur.',
        'Nisje më e shpejtë në një dosje që është indeksuar tashmë.',
      ],
    },
    'v0.1.0-m2.11': {
      s: [
        'Kërkimi tregon çdo përputhje me rreshtin e saj dhe e hap shënimin pikërisht te ajo fjalë.',
        'Gjeni brenda një shënimi me Ctrl+F, ose në menynë ⋯ në telefon.',
        'Në tablet dhe kompjuter, dy shënime krah për krah.',
      ],
      e: [
        'Një rresht për çdo përputhje, me numërim; një rresht e hap shënimin me përputhjen të zgjedhur; kur ktheheni mbrapa, vendi juaj ruhet.',
        'Gjetja në shënim nuk i merr parasysh theksat dhe shkronjat e mëdha, shënon çdo përputhje dhe i numëron, me ↑/↓.',
        'Panele të ndara krah për krah ose njëri mbi tjetrin (Ctrl+Alt+\\ dhe Ctrl+Alt+-), të rikthyera pas rinisjes.',
      ],
    },
    'v0.1.0-m2.10': {
      s: [
        'Shihni te cilat shënime lidhet një shënim, jo vetëm cilat shënime lidhen me të.',
        'Një rresht me datë shfaqet te „Në vijim“ dhe „Sot“, edhe pa kutizë.',
        'Ndihma shpjegon çdo pjesë të aplikacionit.',
      ],
      e: [
        'Lidhjet dalëse pranë lidhjeve kthyese, secila një herë me numrin e saj; lidhjet te shënime që nuk ekzistojnë ende vijnë të fundit.',
        'Rreshtat me datë pa kutizë shfaqen te „Në vijim“ para ditës së tyre dhe te „Sot“ në atë ditë.',
        'Kërkimi mund të shpalosë çdo rresht që përputhet në një shënim, hap pas hapi.',
        'Ndihma mbulon ekranin kryesor, shënimet, detyrat dhe datat, shënimin e ditës dhe Cilësimet.',
      ],
    },
    'v0.1.0-m2.9': {
      s: [
        'Shënimet duken të formatuara ndërsa shkruani; rreshti ku jeni tregon tekstin e thjeshtë.',
        'Formulat vizatohen si matematikë e vërtetë.',
        'Skeda në tablet dhe kompjuter, dhe shënimet tuaja të hapura rikthehen pas rinisjes.',
      ],
      e: [
        'Parapamje e drejtpërdrejtë: tituj, shkronja të trasha, lidhje dhe kod pa shenjat e tyre; kutiza që preken; rreshti i kursorit tregon Markdown.',
        '$…$ vizatohet me KaTeX, që ngarkohet vetëm kur një shënim përmban matematikë; burimi Markdown për çdo shënim me Ctrl+E.',
        'Shiriti i skedave (Ctrl+Tab, Ctrl+W), i rikthyer pas rinisjes; titujt nga frontmatter në listën e shënimeve.',
        'Lidhjet kthyese, Detyrat dhe Cilësimet tregojnë gjendjen e indeksit; Cilësimet mund ta rindërtojnë atë.',
      ],
    },
    'v0.1.0-m2.8': {
      s: [
        'Shënimi i ditës: një prekje hap faqen e sotme dhe e krijon herën e parë.',
        'Zgjidhni kur fillon dita juaj, për mbrëmjet e vona.',
      ],
      e: [
        'Shënimi i ditës nga butoni i kalendarit, Ctrl+D ose paleta e komandave; dosja, formati i emrit dhe shablloni te Cilësimet; nuk mbishkruan kurrë një shënim.',
        '„Day starts at“ (ora kur fillon dita, 00:00–06:00) për „Sot“, butonat e datës dhe shënimin e ditës.',
        'Teksti i kokës nuk pritet kurrë, dhe butonat ruajnë madhësinë e plotë për prekje në tablet.',
      ],
    },
    'v0.1.0-m2.7': {
      s: [
        'Një skedë „Detyrat“ me listat „Sot“ dhe „Në vijim“; shënojini detyrat si të kryera pikërisht aty.',
        'Një ikonë e re për aplikacionin.',
        'Më i lehtë dhe më i shpejtë, edhe në shënime shumë të gjata.',
      ],
      e: [
        '„Sot“ (në afat ose me afat të kaluar) dhe „Në vijim“; shënimi si e kryer ndryshon vetëm shenjën e kutizës (edhe Ctrl+L në redaktues).',
        'Ikonë e re e aplikacionit nga një vizatim vektorial, e mprehtë në çdo madhësi.',
        'Kod më i vogël i redaktuesit, më pak ngjarje indeksi, më pak memorie në dosje të mëdha, shkrim i shpejtë në paragrafë shumë të gjatë.',
      ],
    },
    'v0.1.0-m2.6': {
      s: [
        'Ngjyra të reja të ngrohta, dhe Cilësimet për temën, ngjyrën e theksit dhe madhësinë e tekstit.',
        'Kërkimi tregon sa herë shfaqet një fjalë në çdo shënim.',
      ],
      e: [
        'Cilësimet: tema, ngjyra e theksit, madhësia e tekstit.',
        'Kërkimi tregon numrin e përputhjeve për çdo shënim dhe rreshtat që përputhen; ndihma përmbledh temën ku ndodheni.',
      ],
    },
    'v0.1.0-m2.5': {
      s: ['Butonat tregojnë emrin e tyre kur kaloni miun sipër ose kur i mbani të shtypur.'],
      e: [
        'Shpjegime të shkurtra kur kaloni miun sipër dhe me fokusin e tastierës (me shkurtoren), si dhe me shtypje të gjatë, pa e aktivizuar butonin.',
        'Shiriti i veglave për prekje vepron kur ngrihet gishti.',
      ],
    },
    'v0.1.0-m2.4': {
      s: [
        'Riemërtoni një shënim dhe çdo lidhje drejt tij e ndjek; shënimet e fshira shkojnë në një dosje koshi. Të dyja mund të zhbëhen.',
        'Ndihmë brenda aplikacionit.',
      ],
      e: [
        'Riemërtim me përditësim të lidhjeve dhe fshirje në .trash/, të dyja me zhbërje; menyja me shtypje të gjatë, klikim të djathtë ose ⋯.',
        'Ndihmë brenda aplikacionit (? dhe F1); lidhjet kthyese e shpjegojnë veten dhe hapen te rreshti.',
        'm2.4.1: rreshti i temave të ndihmës nuk ngjishet më në telefon.',
      ],
    },
    'v0.1.0-m2.3': {
      s: [
        'Shkruani [[ për t’u lidhur me një shënim tjetër, dhe ndiqni një lidhje me një prekje.',
        'Një shirit poshtë në telefon, dhe ikona e aplikacionit në çdo platformë.',
      ],
      e: [
        'Sugjerime lidhjesh me [[, stil për lidhjet dhe ndjekja e lidhjeve.',
        'Navigim poshtë në telefon; shirit veglash për lista, matematikë, datën e sotme dhe afatet.',
      ],
    },
    'v0.1.0-m2.2': {
      s: [
        'Vijnë kërkimi, lidhjet mes shënimeve dhe etiketat.',
        'Aplikacioni përshtatet me telefona, tableta dhe kompjuterë.',
      ],
      e: [
        'Indeksi dhe navigimi: kërkimi, lidhjet kthyese, etiketat, kalimi i shpejtë dhe paleta e komandave.',
        'Tri klasa madhësie për pamjen, shirit anësor që fshihet, shirit veglash redaktimi për prekje; rilexim i dosjes tregon ecurinë e vet.',
      ],
    },
    'v0.1.0-m0.1': {
      s: ['Testi i parë fare: hapni një dosje, shihni shënimet tuaja, shkruani, dhe çdo ndryshim ruhet vetë.'],
      e: ['Pjesa e parë: hapja e një dosjeje, lista, redaktimi, ruajtja automatike dhe trajtimi i konflikteve.'],
    },
  },
  endHeadline: 'Shihni çfarë mund të bëjë sot.',
  endSecondary: 'Provoni demon interaktive',
};
