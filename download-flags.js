const fs = require('fs');
const path = require('path');
const https = require('https');

// Array of all 50 states in order from smallest to largest
const US_STATES = [
  "Rhode Island", "Delaware", "Connecticut", "New Jersey", "New Hampshire",
  "Vermont", "Massachusetts", "Hawaii", "Maryland", "West Virginia",
  "South Carolina", "Maine", "Indiana", "Kentucky", "Tennessee",
  "Virginia", "Ohio", "Pennsylvania", "Mississippi", "Louisiana",
  "Alabama", "Arkansas", "North Carolina", "New York", "Iowa",
  "Illinois", "Wisconsin", "Florida", "Missouri", "Oklahoma",
  "Washington", "Georgia", "Michigan", "North Dakota", "South Dakota",
  "Nebraska", "Kansas", "Idaho", "Utah", "Minnesota",
  "Wyoming", "Oregon", "Colorado", "Nevada", "Arizona",
  "New Mexico", "Montana", "California", "Texas", "Alaska"
];

// Canada's 10 provinces + 3 territories, smallest to largest (total area).
// None of these collide with a U.S. state name, so they share /assets.
const CA_PROVINCES = [
  "Prince Edward Island", "Nova Scotia", "New Brunswick", "Newfoundland and Labrador",
  "Yukon", "Manitoba", "Saskatchewan", "Alberta", "British Columbia",
  "Ontario", "Northwest Territories", "Quebec", "Nunavut"
];

// Mexico's 31 states + Mexico City, smallest to largest (total area).
const MX_STATES = [
  "Mexico City", "Tlaxcala", "Morelos", "Aguascalientes", "Colima",
  "Querétaro", "Hidalgo", "State of Mexico", "Tabasco", "Nayarit",
  "Guanajuato", "Puebla", "Yucatán", "Quintana Roo", "Sinaloa",
  "Campeche", "Michoacán", "San Luis Potosí", "Guerrero", "Nuevo León",
  "Baja California", "Veracruz", "Chiapas", "Baja California Sur", "Zacatecas",
  "Jalisco", "Tamaulipas", "Oaxaca", "Durango", "Coahuila",
  "Sonora", "Chihuahua"
];

const STATES = [...US_STATES, ...CA_PROVINCES, ...MX_STATES];

// Direct clean SVG source mapping from Wikimedia Commons
const WIKI_SLUGS = {
  "Rhode Island": "Flag_of_Rhode_Island.svg",
  "Delaware": "Flag_of_Delaware.svg",
  "Connecticut": "Flag_of_Connecticut.svg",
  "New Jersey": "Flag_of_New_Jersey.svg",
  "New Hampshire": "Flag_of_New_Hampshire.svg",
  "Vermont": "Flag_of_Vermont.svg",
  "Massachusetts": "Flag_of_Massachusetts.svg",
  "Hawaii": "Flag_of_Hawaii.svg",
  "Maryland": "Flag_of_Maryland.svg",
  "West Virginia": "Flag_of_West_Virginia.svg",
  "South Carolina": "Flag_of_South_Carolina.svg",
  "Maine": "Flag_of_Maine.svg",
  "Indiana": "Flag_of_Indiana.svg",
  "Kentucky": "Flag_of_Kentucky.svg",
  "Tennessee": "Flag_of_Tennessee.svg",
  "Virginia": "Flag_of_Virginia.svg",
  "Ohio": "Flag_of_Ohio.svg",
  "Pennsylvania": "Flag_of_Pennsylvania.svg",
  "Mississippi": "Flag_of_Mississippi.svg",
  "Louisiana": "Flag_of_Louisiana.svg",
  "Alabama": "Flag_of_Alabama.svg",
  "Arkansas": "Flag_of_Arkansas.svg",
  "North Carolina": "Flag_of_North_Carolina.svg",
  "New York": "Flag_of_New_York_%28state%29.svg",
  "Iowa": "Flag_of_Iowa.svg",
  "Illinois": "Flag_of_Illinois.svg",
  "Wisconsin": "Flag_of_Wisconsin.svg",
  "Florida": "Flag_of_Florida.svg",
  "Missouri": "Flag_of_Missouri.svg",
  "Oklahoma": "Flag_of_Oklahoma.svg",
  "Washington": "Flag_of_Washington_%28state%29.svg",
  "Georgia": "Flag_of_Georgia_%28U.S._state%29.svg",
  "Michigan": "Flag_of_Michigan.svg",
  "North Dakota": "Flag_of_North_Dakota.svg",
  "South Dakota": "Flag_of_South_Dakota.svg",
  "Nebraska": "Flag_of_Nebraska.svg",
  "Kansas": "Flag_of_Kansas.svg",
  "Idaho": "Flag_of_Idaho.svg",
  "Utah": "Flag_of_Utah.svg",
  "Minnesota": "Flag_of_Minnesota.svg",
  "Wyoming": "Flag_of_Wyoming.svg",
  "Oregon": "Flag_of_Oregon.svg",
  "Colorado": "Flag_of_Colorado.svg",
  "Nevada": "Flag_of_Nevada.svg",
  "Arizona": "Flag_of_Arizona.svg",
  "New Mexico": "Flag_of_New_Mexico.svg",
  "Montana": "Flag_of_Montana.svg",
  "California": "Flag_of_California.svg",
  "Texas": "Flag_of_Texas.svg",
  "Alaska": "Flag_of_Alaska.svg",

  "Prince Edward Island": "Flag_of_Prince_Edward_Island.svg",
  "Nova Scotia": "Flag_of_Nova_Scotia.svg",
  "New Brunswick": "Flag_of_New_Brunswick.svg",
  "Newfoundland and Labrador": "Flag_of_Newfoundland_and_Labrador.svg",
  "Yukon": "Flag_of_Yukon.svg",
  "Manitoba": "Flag_of_Manitoba.svg",
  "Saskatchewan": "Flag_of_Saskatchewan.svg",
  "Alberta": "Flag_of_Alberta.svg",
  "British Columbia": "Flag_of_British_Columbia.svg",
  "Ontario": "Flag_of_Ontario.svg",
  "Northwest Territories": "Flag_of_the_Northwest_Territories.svg",
  "Quebec": "Flag_of_Quebec.svg",
  "Nunavut": "Flag_of_Nunavut.svg",

  "Mexico City": "Flag_of_Mexico_City%2C_Mexico.svg",
  "Tlaxcala": "Flag_of_Tlaxcala.svg",
  "Morelos": "Flag_of_Morelos.svg",
  "Aguascalientes": "Flag_of_Aguascalientes.svg",
  "Colima": "Flag_of_Colima.svg",
  "Querétaro": "Flag_of_Queretaro.svg",
  "Hidalgo": "Flag_of_Hidalgo.svg",
  "State of Mexico": "Flag_of_the_State_of_Mexico.svg",
  "Tabasco": "Flag_of_Tabasco.svg",
  "Nayarit": "Flag_of_Nayarit.svg",
  "Guanajuato": "Flag_of_Guanajuato.svg",
  "Puebla": "Flag_of_Puebla.svg",
  "Yucatán": "Flag_of_Yucatan.svg",
  "Quintana Roo": "Flag_of_Quintana_Roo.svg",
  "Sinaloa": "Flag_of_Sinaloa.svg",
  "Campeche": "Flag_of_Campeche.svg",
  "Michoacán": "Flag_of_Michoacan.svg",
  "San Luis Potosí": "Flag_of_San_Luis_Potosi.svg",
  "Guerrero": "Flag_of_Guerrero.svg",
  "Nuevo León": "Flag_of_Nuevo_Leon.svg",
  "Baja California": "Flag_of_Baja_California.svg",
  "Veracruz": "Flag_of_Veracruz.svg",
  "Chiapas": "Flag_of_Chiapas.svg",
  "Baja California Sur": "Flag_of_Baja_California_Sur.svg",
  "Zacatecas": "Flag_of_Zacatecas.svg",
  "Jalisco": "Flag_of_Jalisco.svg",
  "Tamaulipas": "Flag_of_Tamaulipas.svg",
  "Oaxaca": "Flag_of_Oaxaca.svg",
  "Durango": "Flag_of_Durango.svg",
  "Coahuila": "Flag_of_Coahuila.svg",
  "Sonora": "Flag_of_Sonora.svg",
  "Chihuahua": "Flag_of_Chihuahua.svg"
};

const assetsDir = path.join(__dirname, 'assets');
const TOTAL = STATES.length;
const MAX_RETRIES = 5;
const BASE_DELAY_MS = 1750; // delay between downloads, to stay polite to Wikimedia
const RETRY_BASE_MS = 1000; // backoff base for retries after a network error / 429 with no Retry-After
// A Retry-After longer than this means a real cooldown, not a blip — stop
// and report what's left rather than sit idle (or retry early, which can
// just extend the block).
const MAX_RETRY_AFTER_S = 180;
const API_BATCH_SIZE = 50; // the Commons API's per-request title limit

// Wikimedia's User-Agent policy asks for a way to reach the tool's owner.
const USER_AGENT = 'StateBallMerge/1.0 (https://github.com/jhli3/state-ball-merge)';

// Create /assets directory if it doesn't exist
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir);
}

// Accents are stripped so filenames stay plain ASCII ("Nuevo León" ->
// nuevo_leon.svg) — must match Game.config.fileNameFor() in js/config.js.
function normalizeName(state) {
  return state.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/ /g, '_');
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

// Thrown when Wikimedia asks for a cooldown longer than MAX_RETRY_AFTER_S,
// so run() can stop the whole batch instead of hammering through it.
class LongCooldownError extends Error {
  constructor(seconds) {
    super(`rate limited, server asked to wait ${seconds}s`);
    this.seconds = seconds;
  }
}

// Fetches a URL following redirects, resolving with { statusCode, headers, body } or rejecting on network error.
function fetch(targetUrl, depth = 0) {
  return new Promise((resolve, reject) => {
    if (depth > 5) return reject(new Error('Too many redirects'));

    https.get(targetUrl, { headers: { 'User-Agent': USER_AGENT } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        res.resume();
        return resolve(fetch(res.headers.location, depth + 1));
      }

      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => resolve({ statusCode: res.statusCode, headers: res.headers, body: Buffer.concat(chunks) }));
    }).on('error', reject);
  });
}

// Fetch with rate-limit handling shared by the API lookup and the downloads:
// on a 429/503, honor the server's Retry-After if it's short, give up the
// whole run (LongCooldownError) if it's long, and fall back to exponential
// backoff if the header is missing.
async function fetchPolitely(url, label) {
  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    let response;
    try {
      response = await fetch(url);
    } catch (err) {
      if (attempt === MAX_RETRIES) throw err;
      const backoff = RETRY_BASE_MS * Math.pow(2, attempt);
      console.log(`   ⏳ ${label}: ${err.message}, retrying in ${(backoff / 1000).toFixed(1)}s (attempt ${attempt + 1}/${MAX_RETRIES})`);
      await sleep(backoff);
      continue;
    }

    const { statusCode, headers } = response;
    if (statusCode !== 429 && statusCode !== 503) return response;

    const retryAfter = Number(headers['retry-after']);
    if (Number.isFinite(retryAfter) && retryAfter > MAX_RETRY_AFTER_S) throw new LongCooldownError(retryAfter);
    if (attempt === MAX_RETRIES) throw new Error(`rate limited (HTTP ${statusCode}) after ${MAX_RETRIES} retries`);

    const waitMs = Number.isFinite(retryAfter)
      ? retryAfter * 1000
      : RETRY_BASE_MS * Math.pow(2, attempt) + Math.floor(Math.random() * 300);
    console.log(`   ⏳ ${label}: HTTP ${statusCode}, retrying in ${(waitMs / 1000).toFixed(1)}s (attempt ${attempt + 1}/${MAX_RETRIES})`);
    await sleep(waitMs);
  }
}

// Resolves each state's direct upload.wikimedia.org URL through the Commons
// API, up to API_BATCH_SIZE files per request — one call instead of a
// Special:FilePath redirect chain per file (which counted against the rate
// limit twice for every flag).
async function resolveUploadUrls(states) {
  const urls = {};
  for (let i = 0; i < states.length; i += API_BATCH_SIZE) {
    const batch = states.slice(i, i + API_BATCH_SIZE);
    const titleFor = (state) => `File:${decodeURIComponent(WIKI_SLUGS[state]).replace(/_/g, ' ')}`;
    const api = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url&redirects=1&titles=' +
      encodeURIComponent(batch.map(titleFor).join('|'));

    const { statusCode, body } = await fetchPolitely(api, 'Commons API');
    if (statusCode !== 200) throw new Error(`Commons API returned HTTP ${statusCode}`);
    const { query } = JSON.parse(body.toString('utf8'));

    // Follow the API's normalized/redirected title back to the page it returned
    const rename = Object.fromEntries([...(query.normalized || []), ...(query.redirects || [])].map((r) => [r.from, r.to]));
    const pages = Object.values(query.pages);
    for (const state of batch) {
      let title = titleFor(state);
      while (rename[title]) title = rename[title];
      const page = pages.find((p) => p.title === title);
      if (page && page.imageinfo) urls[state] = page.imageinfo[0].url;
    }

    if (i + API_BATCH_SIZE < states.length) await sleep(BASE_DELAY_MS);
  }
  return urls;
}

// Downloads one state's flag from its resolved upload URL.
async function downloadSVG(state, url) {
  const fileName = `${normalizeName(state)}.svg`;
  if (!url) return { state, ok: false, reason: 'file not found on Commons' };

  try {
    const { statusCode, body } = await fetchPolitely(url, state);
    if (statusCode !== 200) {
      return { state, ok: false, reason: `HTTP ${statusCode}` };
    }

    const text = body.slice(0, 200).toString('utf8').trimStart();
    if (!text.startsWith('<?xml') && !text.startsWith('<svg') && !text.startsWith('<!DOCTYPE svg')) {
      return { state, ok: false, reason: 'response was not an SVG (unexpected content)' };
    }

    fs.writeFileSync(path.join(assetsDir, fileName), body);
    return { state, ok: true, fileName };
  } catch (err) {
    if (err instanceof LongCooldownError) throw err;
    return { state, ok: false, reason: err.message };
  }
}

async function run() {
  const alreadyDownloaded = new Set(
    fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir).filter((f) => f.endsWith('.svg')) : []
  );

  const skipped = [];
  const toFetch = STATES.filter((state) => {
    const fileName = `${normalizeName(state)}.svg`;
    if (alreadyDownloaded.has(fileName)) {
      skipped.push(state);
      return false;
    }
    return true;
  });

  console.log(`Found ${skipped.length}/${TOTAL} flags already in /assets — skipping those.`);
  console.log(`Downloading ${toFetch.length} remaining flag(s)...\n`);

  const succeeded = [];
  const failed = [];
  let cooldown = null;

  try {
    const urls = toFetch.length ? await resolveUploadUrls(toFetch) : {};

    for (let i = 0; i < toFetch.length; i++) {
      const state = toFetch[i];
      const progress = `(${i + 1}/${toFetch.length})`;
      const result = await downloadSVG(state, urls[state]);

      if (result.ok) {
        succeeded.push(result.state);
        console.log(`✅ ${progress} ${result.fileName}`);
      } else {
        failed.push({ state: result.state, reason: result.reason });
        console.error(`❌ ${progress} ${state}: ${result.reason}`);
      }

      if (i < toFetch.length - 1) {
        await sleep(BASE_DELAY_MS);
      }
    }
  } catch (err) {
    if (!(err instanceof LongCooldownError)) throw err;
    cooldown = err;
  }

  console.log('\n--- Summary ---');
  console.log(`Already had: ${skipped.length}`);
  console.log(`Downloaded:  ${succeeded.length}`);
  console.log(`Failed:      ${failed.length}`);
  if (failed.length) {
    console.log('\nFailed states (re-run this script to retry just these):');
    failed.forEach((f) => console.log(`  - ${f.state}: ${f.reason}`));
  }

  const totalHave = skipped.length + succeeded.length;
  if (cooldown) {
    const attempted = new Set([...succeeded, ...failed.map((f) => f.state)]);
    const left = toFetch.filter((s) => !attempted.has(s));
    const minutes = Math.ceil(cooldown.seconds / 60);
    console.log(`\n⛔ Stopped early: Wikimedia asked for a ${cooldown.seconds}s cooldown. Wait ~${minutes} min before re-running.`);
    console.log('Not yet attempted:');
    left.forEach((s) => console.log(`  - ${s}`));
  }
  if (totalHave === TOTAL) {
    console.log(`\n🎉 All ${TOTAL} state/province flag SVGs are present in /assets.`);
  } else {
    console.log(`\n${totalHave}/${TOTAL} flags in /assets. Run again to retry the ${TOTAL - totalHave} missing.`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
