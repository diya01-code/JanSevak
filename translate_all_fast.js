const fs = require('fs');
const path = require('path');
const translate = require('google-translate-api-x');

const enJsonPath = path.join(__dirname, 'src', 'i18n', 'locales', 'en.json');
const localesDir = path.join(__dirname, 'src', 'i18n', 'locales');

const langs = [
  { code: 'hi', tCode: 'hi' },
  { code: 'bn', tCode: 'bn' },
  { code: 'te', tCode: 'te' },
  { code: 'mr', tCode: 'mr' },
  { code: 'ta', tCode: 'ta' },
  { code: 'gu', tCode: 'gu' },
  { code: 'kn', tCode: 'kn' },
  { code: 'ml', tCode: 'ml' },
  { code: 'pa', tCode: 'pa' },
  { code: 'or', tCode: 'or' },
  { code: 'as', tCode: 'as' },
  { code: 'ne', tCode: 'ne' },
  { code: 'kok', tCode: 'gom' }, // Konkani
  { code: 'mni', tCode: 'mni-Mtei' },
  { code: 'mai', tCode: 'mai' },
  { code: 'doi', tCode: 'doi' },
  { code: 'ks', tCode: 'ks' }, 
  { code: 'sat', tCode: 'sat' },
  { code: 'lus', tCode: 'lus' }, 
  { code: 'sd', tCode: 'sd' },
  { code: 'sa', tCode: 'sa' },
];

function flattenObj(obj, prefix = '') {
  let result = {};
  for (const k in obj) {
    const p = prefix ? `${prefix}.${k}` : k;
    if (typeof obj[k] === 'object' && obj[k] !== null) {
      Object.assign(result, flattenObj(obj[k], p));
    } else {
      result[p] = obj[k];
    }
  }
  return result;
}

function unflattenObj(obj) {
  const result = {};
  for (const p in obj) {
    const keys = p.split('.');
    let current = result;
    for (let i = 0; i < keys.length - 1; i++) {
      if (!current[keys[i]]) current[keys[i]] = {};
      current = current[keys[i]];
    }
    current[keys[keys.length - 1]] = obj[p];
  }
  return result;
}

async function main() {
  const enObj = JSON.parse(fs.readFileSync(enJsonPath, 'utf8'));
  const flatEn = flattenObj(enObj);
  const keys = Object.keys(flatEn);
  const texts = Object.values(flatEn);

  for (const l of langs) {
    console.log(`Translating to ${l.code} (${l.tCode})...`);
    try {
      // translate api supports arrays natively, batches them
      const res = await translate(texts, { to: l.tCode, client: 'gtx' });
      const translatedFlat = {};
      
      // Sometimes it returns an array, sometimes a single object if 1 item
      const resultsArray = Array.isArray(res) ? res : [res];
      
      for (let i = 0; i < keys.length; i++) {
        translatedFlat[keys[i]] = resultsArray[i] ? resultsArray[i].text : texts[i];
      }

      const finalObj = unflattenObj(translatedFlat);
      fs.writeFileSync(
        path.join(localesDir, `${l.code}.json`), 
        JSON.stringify(finalObj, null, 2),
        'utf8'
      );
      console.log(`Done ${l.code}.json`);
    } catch (e) {
      console.error(`Failed ${l.code}.json:`, e.message);
    }
  }
}

main().catch(console.error);
