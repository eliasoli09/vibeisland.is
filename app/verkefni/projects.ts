export type Project = {
  number: string;
  slug: string;
  title: string;
  description: string;
  href: string;
  viewerPath: string;
  preview: string;
  previewAlt: string;
  status: string;
  tags: readonly string[];
  /** Render the live project on the index card instead of the preview image. */
  playInline?: boolean;
};

export const projects: readonly Project[] = [
  {
    number: "01",
    slug: "vallaeyjar",
    title: "Vallaeyjar",
    description:
      "Þrívíður heimur þar sem íslenskir fótboltavellir svífa á eyjum í geimnum. Skoðaðu íslenska knattspyrnuvelli, þar á meðal Laugardalsvöll, úr sæti, fljúgðu frjálst og bættu við þínum eigin völlum.",
    href: "/verkefni/vallaeyjar",
    viewerPath: "/projects/vallaeyjar/viewer.html",
    preview: "/projects/vallaeyjar/preview.png",
    previewAlt: "Kaplakriki á svífandi eyju í Vallaeyjum",
    status: "Gagnvirkt 3D verkefni",
    tags: ["Three.js", "Fótbolti", "Ísland"],
  },
  {
    number: "02",
    slug: "pixel-pong",
    title: "Pixel Pong",
    description:
      "Borðtennis, lofthokkí, blak og mínígolf í þrívídd með fimm gervigreindar-karakterum: Claude, Codex, Muse, Grok og Clawd. Spilaðu einn á móti einum eða tveir á móti tveimur, veldu leikham, þinn leikmann og andstæðing, safnaðu boostum, varastu pinnana á borðinu og forðastu slímið.",
    href: "/verkefni/pixel-pong",
    viewerPath: "/projects/pixel-pong/game.html",
    preview: "/projects/pixel-pong/preview.png",
    previewAlt: "Grok og Clawd spila borðtennis á neon borði með pinnum og þremur boltum á lofti",
    status: "Gagnvirkur 3D leikur",
    tags: ["Three.js", "Leikur", "Gervigreind"],
    playInline: true,
  },
  {
    number: "03",
    slug: "nordurljos",
    title: "Norðurljós",
    description:
      "Gagnvirkt ferðalag frá sólinni niður á íslenskan næturhiminn. Sjáðu hvernig norðurljósin myndast, af hverju þau eru græn, rauð og fjólublá, og hvenær og hvar best er að sjá þau á Íslandi.",
    href: "/verkefni/nordurljos",
    viewerPath: "/projects/nordurljos/app.html",
    preview: "/projects/nordurljos/preview.png",
    previewAlt: "Hermd norðurljós yfir íslensku stöðuvatni og fjöllum",
    status: "Gagnvirk vísindasíða",
    tags: ["WebGL", "Vísindi", "Ísland"],
  },
  {
    number: "04",
    slug: "svefnvelin",
    title: "Svefnvélin",
    description:
      "Gagnvirkur íslenskur vefur um svefn og líkamann, byggður á 300 þáttum af Huberman Lab. Skoðaðu þrívíða líffærafræði, prófaðu kreatínhermi með skammta- og tímavali, eða leitaðu í uppskriftum þáttanna.",
    href: "/verkefni/svefnvelin",
    viewerPath: "/projects/svefnvelin/index.html",
    preview: "/projects/svefnvelin/preview.png",
    previewAlt: "Forsíða Svefnvélarinnar með köflum um svefn og líkamann",
    status: "Gagnvirkur fræðsluvefur",
    tags: ["Svefn", "Líkaminn", "Three.js"],
  },
  {
    number: "05",
    slug: "byrjunarlid",
    title: "Byrjunarliðið",
    description:
      "Manstu byrjunarliðið? Frægir fótboltaleikir úr sögunni, íslenskir og erlendir: giskaðu á úrslitin og finndu alla ellefu í byrjunarliðinu, einn leikmann í einu. Nýr leikur á hverjum degi.",
    href: "/verkefni/byrjunarlid",
    viewerPath: "/verkefni/byrjunarlid",
    preview: "/projects/byrjunarlid/preview.png",
    previewAlt: "Fótboltavöllur með ellefu treyjum þar sem nöfn leikmanna eru falin",
    status: "Daglegur fótboltaleikur",
    tags: ["Fótbolti", "Leikur", "Ísland"],
  },
  {
    number: "06",
    slug: "boltavolvan",
    title: "Boltavölvan",
    description:
      "Hugsaðu þér mark eða leikmann úr efstu deild karla frá 1985. Boltavölvan spyr, prjónar eina umferð af lopapeysu við hvert svar og finnur rétta svarið meðal 2.868 leikmanna eða 14.591 marks.",
    href: "/verkefni/boltavolvan",
    viewerPath: "/projects/boltavolvan/index.html",
    preview: "/projects/boltavolvan/preview.png",
    previewAlt: "Völva með fótbolta í skotthúfunni og hálfprjónaða lopapeysu spyr já- og nei-spurningar",
    status: "Spurningaleikur",
    tags: ["Fótbolti", "Leikur", "Ísland"],
  },
  {
    number: "07",
    slug: "last-club-standing",
    title: "Last Club Standing",
    description:
      "Daglegur kosningaleikur á ensku með öllum 92 félögunum í fjórum efstu deildum Englands. Þú kýst eitt félag út á dag, talningin er leynileg og klukkan 20 á hverju kvöldi dettur eitt út. Eftir 92 daga stendur eitt eftir.",
    href: "/last-club-standing",
    viewerPath: "/last-club-standing",
    preview: "/projects/last-club-standing/preview.png",
    previewAlt: "Fótboltatreyjur enskra félaga hanga á snögum í búningsklefa við hlið skiltis með niðurtalningu",
    status: "Daglegur kosningaleikur",
    tags: ["Fótbolti", "Leikur", "England"],
  },
  {
    number: "08",
    slug: "tikitakatoe",
    title: "Tiki Taka Toe",
    description:
      "Níu reitir og níu leikmenn. Hver þarf að passa bæði við röðina og dálkinn: spilaði með FH og í Noregi, eða undir stjórn Heimis Hallgrímssonar og í Hollandi. Nýtt spjald á hverjum degi í þremur erfiðleikastigum, og endalaus leikur þar sem þú fyllir eins mörg spjöld og þú getur.",
    href: "/verkefni/tikitakatoe",
    viewerPath: "/verkefni/tikitakatoe",
    preview: "/projects/tikitakatoe/preview.png",
    previewAlt: "Spjald í límmiðaalbúmi með níu reitum þar sem leikmenn hafa verið límdir inn",
    status: "Daglegur fótboltaleikur",
    tags: ["Fótbolti", "Leikur", "Ísland"],
  },
  {
    number: "09",
    slug: "skidaleikur",
    title: "Ísland Skíðaleikur — Hlíðarfjall & Bláfjöll",
    description:
      "Þrívíður skíðaleikur í vafranum þar sem fjöllin eru byggð á raunverulegum hæðargögnum. Taktu stólalyftuna upp, renndu þér niður undir norðurljósum og safnaðu stigum fyrir brellur á Red Bull-stökkpöllunum. Spilaðu með lyklaborði eða fjarstýringu.",
    href: "/verkefni/skidaleikur",
    viewerPath: "/projects/skidaleikur/index.html",
    preview: "/projects/skidaleikur/preview.png",
    previewAlt: "Skíðamaður rennir sér niður Hlíðarfjall við hlið stólalyftu undir grænum norðurljósum",
    status: "Gagnvirkur 3D leikur",
    tags: ["Three.js", "Leikur", "Ísland"],
  },
  {
    number: "10",
    slug: "smaralind",
    title: "Smáralind 3D: Jólaskotleikur",
    description:
      "Þrívíður jólaskotleikur í Smáralind eftir lokun á aðventunni. Spilaðu liðabardaga, fánaleik eða sprengjuleik og skoðaðu verslunarmiðstöðina með jólaljósunum. Hægt er að spila með lyklaborði og mús, stýripinna (til dæmis PS5-stýripinna) eða á snertiskjá.",
    href: "/verkefni/smaralind",
    viewerPath: "/projects/smaralind/index.html",
    preview: "/projects/smaralind/preview.png",
    previewAlt: "Leikmaður með rauðan M4-riffil mætir vélmenni í bleikum hettugalla við stórt jólatré í miðri Smáralind",
    status: "Gagnvirkur 3D leikur",
    tags: ["Three.js", "Leikur", "Jól"],
  },
];

export function getProjectBySlug(slug: string): Project {
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    throw new Error(`Project metadata is missing for slug: ${slug}`);
  }

  return project;
}
