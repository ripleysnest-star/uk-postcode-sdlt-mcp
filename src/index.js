export const UK_POSTCODE_AREAS = {"AB": ["Aberdeen", "Scotland"], "AL": ["St Albans", "East of England"], "B": ["Birmingham", "West Midlands"], "BA": ["Bath", "South West"], "BB": ["Blackburn", "North West"], "BD": ["Bradford", "Yorkshire"], "BH": ["Bournemouth", "South West"], "BL": ["Bolton", "North West"], "BN": ["Brighton", "South East"], "BR": ["Bromley", "London"], "BS": ["Bristol", "South West"], "BT": ["Belfast", "Northern Ireland"], "CA": ["Carlisle", "North West"], "CB": ["Cambridge", "East of England"], "CF": ["Cardiff", "Wales"], "CH": ["Chester", "North West"], "CM": ["Chelmsford", "East of England"], "CO": ["Colchester", "East of England"], "CR": ["Croydon", "London"], "CT": ["Canterbury", "South East"], "CV": ["Coventry", "West Midlands"], "CW": ["Crewe", "North West"], "DA": ["Dartford", "South East"], "DD": ["Dundee", "Scotland"], "DE": ["Derby", "East Midlands"], "DG": ["Dumfries", "Scotland"], "DH": ["Durham", "North East"], "DL": ["Darlington", "North East"], "DN": ["Doncaster", "Yorkshire"], "DT": ["Dorchester", "South West"], "DY": ["Dudley", "West Midlands"], "E": ["East London", "London"], "EC": ["Central London", "London"], "EH": ["Edinburgh", "Scotland"], "EN": ["Enfield", "London"], "EX": ["Exeter", "South West"], "FK": ["Falkirk", "Scotland"], "FY": ["Blackpool", "North West"], "G": ["Glasgow", "Scotland"], "GL": ["Gloucester", "South West"], "GU": ["Guildford", "South East"], "HA": ["Harrow", "London"], "HD": ["Huddersfield", "Yorkshire"], "HG": ["Harrogate", "Yorkshire"], "HP": ["Hemel Hempstead", "South East"], "HR": ["Hereford", "West Midlands"], "HS": ["Outer Hebrides", "Scotland"], "HU": ["Hull", "Yorkshire"], "HX": ["Halifax", "Yorkshire"], "IG": ["Ilford", "London"], "IP": ["Ipswich", "East of England"], "IV": ["Inverness", "Scotland"], "KA": ["Kilmarnock", "Scotland"], "KT": ["Kingston upon Thames", "London"], "KW": ["Kirkwall", "Scotland"], "KY": ["Kirkcaldy", "Scotland"], "L": ["Liverpool", "North West"], "LA": ["Lancaster & Lake District", "North West"], "LD": ["Llandrindod Wells", "Wales"], "LE": ["Leicester", "East Midlands"], "LL": ["Llandudno", "Wales"], "LN": ["Lincoln", "East Midlands"], "LS": ["Leeds", "Yorkshire"], "LU": ["Luton", "East of England"], "M": ["Manchester", "North West"], "ME": ["Medway", "South East"], "MK": ["Milton Keynes", "South East"], "ML": ["Motherwell", "Scotland"], "N": ["North London", "London"], "NE": ["Newcastle upon Tyne", "North East"], "NG": ["Nottingham", "East Midlands"], "NN": ["Northampton", "East Midlands"], "NP": ["Newport", "Wales"], "NR": ["Norwich", "East of England"], "NW": ["North West London", "London"], "OL": ["Oldham", "North West"], "OX": ["Oxford", "South East"], "PA": ["Paisley", "Scotland"], "PE": ["Peterborough", "East of England"], "PH": ["Perth", "Scotland"], "PL": ["Plymouth", "South West"], "PO": ["Portsmouth", "South East"], "PR": ["Preston", "North West"], "RG": ["Reading", "South East"], "RH": ["Redhill", "South East"], "RM": ["Romford", "London"], "S": ["Sheffield", "Yorkshire"], "SA": ["Swansea", "Wales"], "SE": ["South East London", "London"], "SG": ["Stevenage", "East of England"], "SK": ["Stockport", "North West"], "SL": ["Slough", "South East"], "SM": ["Sutton", "London"], "SN": ["Swindon", "South West"], "SO": ["Southampton", "South East"], "SP": ["Salisbury", "South West"], "SR": ["Sunderland", "North East"], "SS": ["Southend-on-Sea", "East of England"], "ST": ["Stoke-on-Trent", "West Midlands"], "SW": ["South West London", "London"], "SY": ["Shrewsbury", "West Midlands"], "TA": ["Taunton", "South West"], "TD": ["Galashiels", "Scotland"], "TF": ["Telford", "West Midlands"], "TN": ["Tonbridge", "South East"], "TQ": ["Torquay", "South West"], "TR": ["Truro", "South West"], "TS": ["Cleveland", "North East"], "TW": ["Twickenham", "London"], "UB": ["Southall", "London"], "W": ["West London", "London"], "WA": ["Warrington", "North West"], "WC": ["Central London", "London"], "WD": ["Watford", "East of England"], "WF": ["Wakefield", "Yorkshire"], "WN": ["Wigan", "North West"], "WR": ["Worcester", "West Midlands"], "WS": ["Walsall", "West Midlands"], "WV": ["Wolverhampton", "West Midlands"], "YO": ["York", "Yorkshire"], "ZE": ["Lerwick", "Scotland"]};

export function decodePostcodeArea(postcode) {
  const clean = String(postcode || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const m = clean.match(/^([A-Z]{1,2})(\d)/);
  if (!m) return { valid: false, area: null, town: null, region: null };
  const area = m[1];
  const info = UK_POSTCODE_AREAS[area];
  if (!info) return { valid: false, area, town: null, region: null };
  return { valid: true, area, town: info[0], region: info[1] };
}

export function calculateUKStampDuty(price, nation = 'england', buyer = 'standard') {
  const p = Math.max(0, Number(price) || 0);
  const runBands = (bands) => {
    let tax = 0, prev = 0;
    for (const [cap, rate] of bands) {
      if (p > prev) { tax += (Math.min(p, cap) - prev) * rate; prev = cap; }
    }
    return Math.round(tax);
  };
  if (nation === 'scotland') {
    const z = buyer === 'ftb' ? 175000 : 145000;
    let tax = runBands([[z,0],[250000,0.02],[325000,0.05],[750000,0.10],[Infinity,0.12]]);
    if (buyer === 'additional' && p >= 40000) tax += Math.round(p * 0.08);
    return { tax, regime: 'Scotland LBTT', effectiveRatePct: p > 0 ? +((tax / p) * 100).toFixed(2) : 0 };
  }
  if (nation === 'wales') {
    const bands = buyer === 'additional'
      ? [[180000,0.05],[250000,0.085],[400000,0.10],[750000,0.125],[1500000,0.15],[Infinity,0.17]]
      : [[225000,0],[400000,0.06],[750000,0.075],[1500000,0.10],[Infinity,0.12]];
    const tax = runBands(bands);
    return { tax, regime: 'Wales LTT', effectiveRatePct: p > 0 ? +((tax / p) * 100).toFixed(2) : 0 };
  }
  const bands = (buyer === 'ftb' && p <= 500000)
    ? [[300000,0],[500000,0.05]]
    : [[125000,0],[250000,0.02],[925000,0.05],[1500000,0.10],[Infinity,0.12]];
  let tax = runBands(bands);
  if (buyer === 'additional' && p >= 40000) tax += Math.round(p * 0.05);
  return { tax, regime: 'England & NI SDLT', effectiveRatePct: p > 0 ? +((tax / p) * 100).toFixed(2) : 0 };
}
