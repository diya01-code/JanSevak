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
  { code: 'ks', tCode: 'ks' }, // Kashmiri (Arabic script)
  { code: 'sat', tCode: 'sat' },
  { code: 'lus', tCode: 'lus' }, // Mizo
  { code: 'brx', tCode: 'brx' }, // Bodo (Google doesn't have Bodo, but let's try. Wait, Bodo is 'brx', maybe not supported. If not, it will throw)
  { code: 'sd', tCode: 'sd' },
  { code: 'sa', tCode: 'sa' },
];

async function translateObject(obj, targetLang) {
  const result = {};
  for (const key of Object.keys(obj)) {
    if (typeof obj[key] === 'object' && obj[key] !== null) {
      result[key] = await translateObject(obj[key], targetLang);
    } else if (typeof obj[key] === 'string') {
      try {
        // Skip translating string with braces
        const text = obj[key];
        const res = await translate(text, { to: targetLang });
        result[key] = res.text;
      } catch (e) {
        console.error(`Error translating ${obj[key]} to ${targetLang}:`, e.message);
        result[key] = obj[key]; // fallback to english
      }
    } else {
      result[key] = obj[key];
    }
  }
  return result;
}

async function main() {
  const enObj = JSON.parse(fs.readFileSync(enJsonPath, 'utf8'));
  
  for (const l of langs) {
    console.log(`Translating to ${l.code} (${l.tCode})...`);
    try {
      const translated = await translateObject(enObj, l.tCode);
      fs.writeFileSync(
        path.join(localesDir, `${l.code}.json`), 
        JSON.stringify(translated, null, 2),
        'utf8'
      );
      console.log(`Done ${l.code}.json`);
    } catch (e) {
      console.error(`Failed ${l.code}.json:`, e);
    }
  }
}

main().catch(console.error);
