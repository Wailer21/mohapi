const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, 'data');

function ensureFile(file, fallback = '[]'){
  const full = path.join(dataDir, file);
  if(!fs.existsSync(full)){
    fs.writeFileSync(full, fallback);
  }
  return full;
}

function readJSON(file){
  const full = ensureFile(file);
  const text = fs.readFileSync(full, 'utf-8') || '[]';
  try{
    return JSON.parse(text);
  }catch(e){
    console.error('JSON parse error for', file, e);
    return [];
  }
}

function writeJSON(file, data){
  const full = ensureFile(file);
  fs.writeFileSync(full, JSON.stringify(data, null, 2));
}

function nextId(items){
  if(!Array.isArray(items) || items.length === 0) return Date.now();
  const max = items.reduce((m, x) => x.id && x.id > m ? x.id : m, 0);
  return (Number(max) || 0) + 1;
}

module.exports = { readJSON, writeJSON, nextId };
