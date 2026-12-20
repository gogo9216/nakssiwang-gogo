// Photo album (v9.1): every photo taken in photo mode is also kept inside the game, in IndexedDB
// (local storage is far too small for pictures). A record holds the full JPEG as a Blob, a small
// thumbnail for the grid, and where and when it was taken.
const DB = 'nakssiwang-album', STORE = 'photos';
export const ALBUM_MAX = 300;
let dbp = null;
function db() {
  if (!dbp) {
    dbp = new Promise((res, rej) => {
      if (!window.indexedDB) { rej(new Error('no indexedDB')); return; }
      const r = indexedDB.open(DB, 1);
      r.onupgradeneeded = () => r.result.createObjectStore(STORE, { keyPath: 'id', autoIncrement: true });
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
    dbp.catch(() => { dbp = null; });
  }
  return dbp;
}
function tx(mode, fn) {
  return db().then((d) => new Promise((res, rej) => {
    const t = d.transaction(STORE, mode);
    const out = fn(t.objectStore(STORE));
    t.oncomplete = () => res(out && 'result' in out ? out.result : undefined);
    t.onerror = () => rej(t.error);
    t.onabort = () => rej(t.error);
  }));
}
/** rec: { t, blob, thumb, w, h, loc, spot, when, filter, uri } -> new id */
export const albumAdd = (rec) => tx('readwrite', (s) => s.add(rec));
export const albumPut = (rec) => tx('readwrite', (s) => s.put(rec));
export const albumDel = (id) => tx('readwrite', (s) => s.delete(id));
export const albumGet = (id) => tx('readonly', (s) => s.get(id));
export const albumCount = () => tx('readonly', (s) => s.count());
/** every photo without its big Blob (newest first) */
export function albumList() {
  return db().then((d) => new Promise((res, rej) => {
    const out = [];
    const r = d.transaction(STORE, 'readonly').objectStore(STORE).openCursor(null, 'prev');
    r.onsuccess = () => {
      const c = r.result;
      if (!c) { res(out); return; }
      const { blob, ...meta } = c.value;
      out.push(meta);
      c.continue();
    };
    r.onerror = () => rej(r.error);
  }));
}
/** a small JPEG of a canvas for the grid */
export function thumbOfCanvas(c, w = 320) {
  const t = document.createElement('canvas');
  t.width = w; t.height = Math.round(c.height * w / c.width);
  t.getContext('2d').drawImage(c, 0, 0, t.width, t.height);
  return t.toDataURL('image/jpeg', 0.78);
}
export const blobOfCanvas = (c) => new Promise((res) => c.toBlob(res, 'image/jpeg', 0.92));
export function blobToB64(blob) {
  return new Promise((res) => { const r = new FileReader(); r.onload = () => res(String(r.result)); r.readAsDataURL(blob); });
}
