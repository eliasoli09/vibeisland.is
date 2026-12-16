export type Division = "pl" | "ch" | "l1" | "l2";

/** base, second colour, pattern, sleeves and trim: a plain drawn shirt, not the club's crest or sponsor kit. */
export type KitSpec = {
  base: string;
  second?: string;
  pattern?: "stripes" | "hoops" | "halves" | "quarters" | "band";
  sleeve?: string;
  trim?: string;
};

export type Club = {
  id: string;
  /** Short name, the way fans say it. */
  name: string;
  full: string;
  nickname: string;
  division: Division;
  kit: KitSpec;
};

export const DIVISIONS: readonly { id: Division; name: string }[] = [
  { id: "pl", name: "Premier League" },
  { id: "ch", name: "Championship" },
  { id: "l1", name: "League One" },
  { id: "l2", name: "League Two" },
];

const W = "#ffffff";
const K = "#17181c";

type Row = [id: string, name: string, full: string, nickname: string, kit: KitSpec];

// Divisions as of the 2026-27 season. The ids are also the keys in the database (lastclub.clubs).
const pl: Row[] = [
  ["arsenal", "Arsenal", "Arsenal", "The Gunners", { base: "#e3131b", sleeve: W, trim: W }],
  ["aston-villa", "Aston Villa", "Aston Villa", "The Villans", { base: "#6d0f39", sleeve: "#95bfe5", trim: "#95bfe5" }],
  ["bournemouth", "Bournemouth", "AFC Bournemouth", "The Cherries", { base: "#d71a21", second: K, pattern: "stripes", sleeve: "#d71a21", trim: K }],
  ["brentford", "Brentford", "Brentford", "The Bees", { base: "#e30613", second: W, pattern: "stripes", trim: K }],
  ["brighton", "Brighton", "Brighton & Hove Albion", "The Seagulls", { base: "#0057b8", second: W, pattern: "stripes", trim: W }],
  ["chelsea", "Chelsea", "Chelsea", "The Blues", { base: "#0a3f9c", trim: W }],
  ["coventry", "Coventry", "Coventry City", "The Sky Blues", { base: "#7cc3ef", trim: W }],
  ["crystal-palace", "Crystal Palace", "Crystal Palace", "The Eagles", { base: "#1b458f", second: "#c9142b", pattern: "stripes", sleeve: "#1b458f", trim: "#c9142b" }],
  ["everton", "Everton", "Everton", "The Toffees", { base: "#00399c", trim: W }],
  ["fulham", "Fulham", "Fulham", "The Cottagers", { base: W, trim: K }],
  ["hull", "Hull", "Hull City", "The Tigers", { base: "#f39a13", second: K, pattern: "stripes", trim: K }],
  ["ipswich", "Ipswich", "Ipswich Town", "The Tractor Boys", { base: "#2149ad", sleeve: W, trim: W }],
  ["leeds", "Leeds", "Leeds United", "The Whites", { base: W, trim: "#e8b923" }],
  ["liverpool", "Liverpool", "Liverpool", "The Reds", { base: "#c4102c", trim: W }],
  ["man-city", "Man City", "Manchester City", "The Citizens", { base: "#79b4e3", trim: W }],
  ["man-united", "Man United", "Manchester United", "The Red Devils", { base: "#d81f26", trim: K }],
  ["newcastle", "Newcastle", "Newcastle United", "The Magpies", { base: W, second: K, pattern: "stripes", sleeve: K, trim: W }],
  ["nottingham-forest", "Forest", "Nottingham Forest", "The Tricky Trees", { base: "#d90a14", trim: W }],
  ["sunderland", "Sunderland", "Sunderland", "The Black Cats", { base: "#e31b23", second: W, pattern: "stripes", sleeve: "#e31b23", trim: K }],
  ["tottenham", "Spurs", "Tottenham Hotspur", "The Lilywhites", { base: W, trim: "#132257" }],
];

const ch: Row[] = [
  ["birmingham", "Birmingham", "Birmingham City", "Blues", { base: "#1a44b0", trim: W }],
  ["blackburn", "Blackburn", "Blackburn Rovers", "Rovers", { base: "#1554a6", second: W, pattern: "halves", trim: "#1554a6" }],
  ["bolton", "Bolton", "Bolton Wanderers", "The Trotters", { base: W, trim: "#1d2e63" }],
  ["bristol-city", "Bristol City", "Bristol City", "The Robins", { base: "#dd1f26", trim: W }],
  ["burnley", "Burnley", "Burnley", "The Clarets", { base: "#6f1d46", sleeve: "#8fcbea", trim: "#8fcbea" }],
  ["cardiff", "Cardiff", "Cardiff City", "The Bluebirds", { base: "#0c4fb0", trim: W }],
  ["charlton", "Charlton", "Charlton Athletic", "The Addicks", { base: "#d3111d", trim: W }],
  ["derby", "Derby", "Derby County", "The Rams", { base: W, trim: K }],
  ["lincoln", "Lincoln", "Lincoln City", "The Imps", { base: "#d8151c", second: W, pattern: "stripes", trim: K }],
  ["middlesbrough", "Boro", "Middlesbrough", "Boro", { base: "#dc1420", second: W, pattern: "band", trim: W }],
  ["millwall", "Millwall", "Millwall", "The Lions", { base: "#0b2355", trim: W }],
  ["norwich", "Norwich", "Norwich City", "The Canaries", { base: "#fbe60d", trim: "#00833f" }],
  ["portsmouth", "Portsmouth", "Portsmouth", "Pompey", { base: "#12309a", trim: "#d8232a" }],
  ["preston", "Preston", "Preston North End", "The Lilywhites", { base: W, trim: "#14264f" }],
  ["qpr", "QPR", "Queens Park Rangers", "The Hoops", { base: W, second: "#1d5ba4", pattern: "hoops", trim: "#1d5ba4" }],
  ["sheffield-united", "Sheff United", "Sheffield United", "The Blades", { base: "#e51a21", second: W, pattern: "stripes", trim: K }],
  ["southampton", "Southampton", "Southampton", "The Saints", { base: W, second: "#d71920", pattern: "stripes", sleeve: W, trim: K }],
  ["stoke", "Stoke", "Stoke City", "The Potters", { base: "#df2a35", second: W, pattern: "stripes", sleeve: W, trim: "#1b449c" }],
  ["swansea", "Swansea", "Swansea City", "The Swans", { base: W, trim: K }],
  ["watford", "Watford", "Watford", "The Hornets", { base: "#fbe122", sleeve: K, trim: K }],
  ["west-brom", "West Brom", "West Bromwich Albion", "The Baggies", { base: "#16295f", second: W, pattern: "stripes", trim: W }],
  ["west-ham", "West Ham", "West Ham United", "The Hammers", { base: "#7a1f3d", sleeve: "#59b3e4", trim: "#59b3e4" }],
  ["wolves", "Wolves", "Wolverhampton Wanderers", "Wolves", { base: "#fbb117", trim: K }],
  ["wrexham", "Wrexham", "Wrexham", "The Red Dragons", { base: "#cf1126", trim: W }],
];

const l1: Row[] = [
  ["barnsley", "Barnsley", "Barnsley", "The Tykes", { base: "#d5131b", trim: W }],
  ["blackpool", "Blackpool", "Blackpool", "The Seasiders", { base: "#f5821f", trim: W }],
  ["bradford", "Bradford", "Bradford City", "The Bantams", { base: "#7b1e34", second: "#fdb427", pattern: "stripes", trim: K }],
  ["bromley", "Bromley", "Bromley", "The Ravens", { base: W, sleeve: K, trim: K }],
  ["burton", "Burton", "Burton Albion", "The Brewers", { base: "#fddd1c", second: K, pattern: "stripes", trim: K }],
  ["cambridge", "Cambridge", "Cambridge United", "The U's", { base: "#f9a61a", second: K, pattern: "stripes", sleeve: "#f9a61a", trim: K }],
  ["doncaster", "Doncaster", "Doncaster Rovers", "Rovers", { base: "#e1151d", second: W, pattern: "hoops", trim: K }],
  ["huddersfield", "Huddersfield", "Huddersfield Town", "The Terriers", { base: "#1674c9", second: W, pattern: "stripes", trim: K }],
  ["leicester", "Leicester", "Leicester City", "The Foxes", { base: "#0c3fa8", trim: "#fdbe11" }],
  ["leyton-orient", "Orient", "Leyton Orient", "The O's", { base: "#cf1a24", trim: W }],
  ["luton", "Luton", "Luton Town", "The Hatters", { base: "#f57f20", trim: "#152c5c" }],
  ["mansfield", "Mansfield", "Mansfield Town", "The Stags", { base: "#f9c716", trim: "#16489d" }],
  ["mk-dons", "MK Dons", "Milton Keynes Dons", "The Dons", { base: W, trim: "#c8102e" }],
  ["notts-county", "Notts County", "Notts County", "The Magpies", { base: K, second: W, pattern: "stripes", trim: "#c9a13b" }],
  ["oxford", "Oxford", "Oxford United", "The U's", { base: "#fddc04", trim: "#12275a" }],
  ["peterborough", "Peterborough", "Peterborough United", "Posh", { base: "#1350a8", trim: W }],
  ["plymouth", "Plymouth", "Plymouth Argyle", "The Pilgrims", { base: "#01573a", trim: W }],
  ["reading", "Reading", "Reading", "The Royals", { base: "#134aa1", second: W, pattern: "hoops", trim: "#134aa1" }],
  ["sheffield-wednesday", "Sheff Wed", "Sheffield Wednesday", "The Owls", { base: "#1a55ad", second: W, pattern: "stripes", trim: K }],
  ["stevenage", "Stevenage", "Stevenage", "The Boro", { base: W, sleeve: "#dd1a28", trim: "#dd1a28" }],
  ["stockport", "Stockport", "Stockport County", "The Hatters", { base: "#1c5fb8", second: W, pattern: "band", trim: W }],
  ["wigan", "Wigan", "Wigan Athletic", "The Latics", { base: "#1a57b0", second: W, pattern: "stripes", trim: "#1a57b0" }],
  ["wimbledon", "Wimbledon", "AFC Wimbledon", "The Dons", { base: "#1e3f95", trim: "#fbe000" }],
  ["wycombe", "Wycombe", "Wycombe Wanderers", "The Chairboys", { base: "#13284f", second: "#73b4e2", pattern: "quarters", trim: W }],
];

const l2: Row[] = [
  ["accrington", "Accrington", "Accrington Stanley", "Stanley", { base: "#dc1a26", trim: W }],
  ["barnet", "Barnet", "Barnet", "The Bees", { base: "#f7941d", second: K, pattern: "stripes", trim: K }],
  ["bristol-rovers", "Bristol Rovers", "Bristol Rovers", "The Gas", { base: "#1d55a5", second: W, pattern: "quarters", trim: "#1d55a5" }],
  ["cheltenham", "Cheltenham", "Cheltenham Town", "The Robins", { base: "#c41e30", second: W, pattern: "stripes", trim: K }],
  ["chesterfield", "Chesterfield", "Chesterfield", "The Spireites", { base: "#1a4b9f", trim: W }],
  ["colchester", "Colchester", "Colchester United", "The U's", { base: "#1261b0", second: W, pattern: "stripes", trim: W }],
  ["crawley", "Crawley", "Crawley Town", "The Red Devils", { base: "#d9151b", trim: W }],
  ["crewe", "Crewe", "Crewe Alexandra", "The Railwaymen", { base: "#d6181f", trim: W }],
  ["exeter", "Exeter", "Exeter City", "The Grecians", { base: "#d41b23", second: W, pattern: "stripes", trim: K }],
  ["fleetwood", "Fleetwood", "Fleetwood Town", "The Cod Army", { base: "#d4151f", sleeve: W, trim: W }],
  ["gillingham", "Gillingham", "Gillingham", "The Gills", { base: "#1f4ea3", trim: W }],
  ["grimsby", "Grimsby", "Grimsby Town", "The Mariners", { base: W, second: K, pattern: "stripes", trim: "#d3202a" }],
  ["newport", "Newport", "Newport County", "The Exiles", { base: "#fbb41a", trim: K }],
  ["northampton", "Northampton", "Northampton Town", "The Cobblers", { base: "#7b1d37", trim: W }],
  ["oldham", "Oldham", "Oldham Athletic", "The Latics", { base: "#14489e", trim: W }],
  ["port-vale", "Port Vale", "Port Vale", "The Valiants", { base: W, trim: "#caa13a" }],
  ["rochdale", "Rochdale", "Rochdale", "The Dale", { base: K, second: "#1f63b5", pattern: "stripes", trim: W }],
  ["rotherham", "Rotherham", "Rotherham United", "The Millers", { base: "#d41c24", sleeve: W, trim: W }],
  ["salford", "Salford", "Salford City", "The Ammies", { base: "#c8102e", trim: W }],
  ["shrewsbury", "Shrewsbury", "Shrewsbury Town", "The Shrews", { base: "#1c4c9c", second: "#f8ae1c", pattern: "stripes", trim: "#f8ae1c" }],
  ["swindon", "Swindon", "Swindon Town", "The Robins", { base: "#dc161e", trim: W }],
  ["tranmere", "Tranmere", "Tranmere Rovers", "Rovers", { base: W, trim: "#1757ab" }],
  ["walsall", "Walsall", "Walsall", "The Saddlers", { base: "#d5232c", trim: W }],
  ["york", "York", "York City", "The Minstermen", { base: "#c71a2d", trim: "#172a5c" }],
];

const build = (division: Division, rows: Row[]): Club[] =>
  rows.map(([id, name, full, nickname, kit]) => ({ id, name, full, nickname, division, kit }));

export const CLUBS: readonly Club[] = [...build("pl", pl), ...build("ch", ch), ...build("l1", l1), ...build("l2", l2)];

const byId = new Map(CLUBS.map((club) => [club.id, club]));

export const findClub = (id: string | null | undefined) => (id ? byId.get(id) : undefined);
export const clubName = (id: string | null | undefined) => findClub(id)?.name ?? "Unknown club";
