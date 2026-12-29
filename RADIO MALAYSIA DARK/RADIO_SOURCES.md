# RADIO MALAYSIA DARK (V2) — Sumber, Status & Panduan Kemas Kini

Dokumen ini ialah **rujukan utama** untuk app `index.html` (V2 · ada info) dan salinan V2 · tiada info. Tujuan: bila stesen rosak / perlu ditambah / perlu disemak, ejen/AI boleh terus tahu **website mana ada radio apa** dan apa tindakan yang dibenarkan.

## 1) Arahan Kemas Kini Automatik (UNTUK AI / EJEN MASA DEPAN)
**Baca bahagian ini dulu sebelum buat apa-apa perubahan.**

### Skop & peraturan wajib
- **Hanya stesen radio Malaysia.** Jangan tambah stesen luar negara (contoh Indonesia/Thailand/dll.) walaupun muncul dalam senarai/switcher.
- **Jangan tambah semula** stesen yang sudah ada dalam `index.html` (semak nama + URL). Semak juga senarai "Bermasalah / ditolak" di bawah.
- **Jangan buang masa** semak semula URL/laman yang sudah direkod sebagai rosak/token/tidak boleh diakses kecuali pengguna minta semak semula secara spesifik.
- **URL stabil sahaja.** Tolak URL bertoken/expiring (contoh ada `?md5=`, `expires=`, token sementara). Guna endpoint rasmi/stabil.
- **Sahkan sebelum tambah:** dapatkan URL strim sebenar (bukan halaman web sahaja), uji HTTP/Content-Type/boleh main (HLS/mpeg/aac). Rekod sumber.
- **Bila kedua-dua diberi (`index.html` + `.md`):** semak & kemas kini kedua-duanya (V2 aktif; sync V1 bila diminta/berkaitan).
- **PWA (online sahaja, minimum 5 fail):** `index.html` + `manifest.json` + `icon-192.png` + `icon-512.png` (`any maskable`) + `sw.js` (network-only, padam cache lama, tiada offline shell) + butang `Pasang App` (`beforeinstallprompt`). Boleh dipasang hanya bila dilayan HTTPS/localhost, bukan `file://`.
- **Penanda Relay HTTPS sentiasa dikemas kini (wajib):** lajur `Relay HTTPS` dalam **Seksyen 2**, jadual + skrip `STREAMS` dalam **Seksyen 1**, dan `RELAY_KEY` dalam `index.html` mesti **sepadan setiap masa** dengan senarai stesen ber-URL `http://`. Bila tambah stesen HTTP: pilih kunci unik, daftarkan dalam ketiga-tiganya, sahkan `https://radio-my-relay.zahiruddin.workers.dev/?s=<kunci>` balas `200 audio/*`. Bila stesen dibuang atau ditukar ke HTTPS: padam penanda `✅` / kunci berkenaan (kunci `langkawi` kekal sebagai simpanan). Jangan biarkan jadual lapsan.
- **Smooth Scroll (`smoothEngine` gaya kalendar V4 Mercury):** aktif melainkan `prefers-reduced-motion: reduce`; `html { scroll-behavior: auto; }` + `document.documentElement.style.scrollBehavior = 'auto'` bila aktif. Enjin `wheel` (`window`, `{ passive: false }`) + anchor `a[href^="#"]` dengan `LERP = 0.1`, `WHEEL_LINE = 100 / 6`, rAF eksponen `1 - Math.exp(-LERP * 60 * dt)`, berhenti bila `Math.round(animated) === Math.round(target)`. Sempadan atas/bawah: clamp + `if (e.cancelable) e.preventDefault()` (sama seperti kalendar); `scroll` sync hanya bila `!running`; `resize` clamp; anchor guna `targetScrollTop()` (kira `scroll-margin-top`) + `history.replaceState`. Tiada kelas `lenis*`, tiada `data-lenis-prevent*`, tiada `> 2px` native takeover. Jangan ubah/padam enjin ini bila mengemas kini `index.html`; sync kedua-dua V2.

### Prosedur bila pengguna minta "tambah/fix/semak"
1. Baca `index.html` (senarai stesen sedia ada) + dokumen ini (sumber & status rosak).
2. Cari calon dari **sumber yang dipetakan** dalam Seksyen 4 (utamakan sumber rasmi/stabil). Jangan guna sumber yang sudah ditanda rosak.
3. Sahkan strim (HTTP 200, jenis audio/HLS, tiada token expiring). Jika HTTP sahaja (mixed content), **wajib** daftarkan relay HTTPS (Seksyen 1) sebelum/bersama tambahan stesen.
4. Tambah stesen ke `index.html` (format `{ name, url, type }` ; type `m3u8/mp3/aac`) + kemas kini Seksyen 1 (jadual & `STREAMS` relay), **Seksyen 2 (lajur `Relay HTTPS`)**, 4/5 dalam MD ini; sahkan kiraan/stesen & penanda relay sepadan.
5. Jalankan semakan sintaks: `node --check` pada skrip (atau semakan setara) dan rekod.
6. Jika stesen rosak: cari pengganti dari laman yang sama/kumpulan yang sama (rujuk Seksyen 4), uji, ganti URL; jika tiada pengganti stabil, tandakan dalam Seksyen 5 (jangan padam rekod).

### Perintah pukal bila banyak stesen rosak (TANPA senaraikan satu-satu)
Bila pengguna kata **"fix semua yang rosak"**, **"semak semula yang rosak"**, **"baiki stesen rosak"**, atau **paste senarai daripada butang "Salin Senarai Rosak"** dalam Maintenance Mode:
1. **Jangan tanya satu-satu dan jangan minta senarai nama.** Ambil semua stesen rosak sekali gus: sama ada terus guna senarai yang dipaste, atau jalankan semakan senyap ke atas **semua stesen** dalam `index.html` (HTTP/ICY/HLS, timeout 15 saat, concurrency 2, retry 1 — sama seperti Maintenance Mode).
2. Untuk **setiap** stesen rosak: cari pengganti bermula dari **Seksyen 4A** (sumber rasmi: SYOK/Astro, RTM, Audio+, Media Prima, laman rasmi stesen), kemudian **4B** (direktori) jika tiada. Elak terus sumber/URL dalam **Seksyen 5**.
3. Sahkan setiap pengganti: **Malaysia sahaja**, URL stabil (tiada `?md5=` / `expires=` / token sementara), HTTP 200 + kandungan audio/HLS/ICY sepadan dengan identiti stesen; nota jika HTTP sahaja (mixed content).
4. Ganti URL dalam `index.html` (V2 aktif; **sync V1 & V2 - tiada info** bila berkaitan), kemas kini **Seksyen 2 (termasuk lajur `Relay HTTPS`), 3, 5, 8** dan **Seksyen 1 (jadual + `STREAMS` + `RELAY_KEY` jika status HTTP/HTTPS berubah)** dalam MD ini (rekod URL lama → baru + tarikh + sumber). Jangan padam rekod tanpa notifikasi; jika tiada pengganti stabil, kekalkan dan tandakan dalam Seksyen 5.2 / laporan.
5. Semak sintaks (`node --check`) + kiraan stesen, kemudian ringkaskan **satu jadual** sahaja: `Nama | URL lama | URL baru / status | Sumber`. Push ke GitHub hanya bila diminta (repo `zahiruddin0/HTML`, folder `RADIO MALAYSIA DARK`).

### Relay HTTPS untuk strim HTTP (10 stesen, 2026-12-28)
Bila app dibuka/pasang melalui **HTTPS**, browser menyekat mana-mana strim `http://` (*mixed content* → `Media error code 4`). 10 stesen di bawah **masih hidup** (HTTP 200 audio), jadi jangan tukar/buang strim asalnya — **lalukan melalui HTTPS relay** (Cloudflare Worker percuma, whitelist ketat, tiada token):

| Stesen | Kunci worker | URL asal (HTTP, kekal dalam `index.html`) |
|---|---|---|
| Radio KPKT | `kpkt` | `http://listen.kpkt.gov.my:8000/stream` |
| Nasyid FM | `nasyid` | `http://stereo.nasyidfm.com:8000/stream.nsv` |
| 3G FM | `3g` | `http://167.114.131.90:5232/;stream.aac` |
| KCFM Radio | `kcfm` | `http://www.kcfm.org:8000/stream` |
| Alam Seni FM | `alamseni` | `http://s1.cmesolution.my:6178/stream.mp3` |
| Radio Iras FM | `iras` | `http://167.114.131.90:5300/stream` |
| SkyChatzFM | `skychatz` | `http://java.skychatz.org:8080/;stream/1` |
| Perindu FM | `perindu` | `http://167.114.131.90:5744/stream` |
| Rentap Station | `rentap` | `http://cloud.tujuh.my:8000/stream` |
| Rentak Pelangi Muzik FM | `rentakpelangi` | `http://stream.tujuh.my/proxy/rpmfm/stream` |

**Cara pasang (sekali sahaja, percuma):**
1. Simpan skrip `cloudflare-relay.js` (juga disertakan penuh di bawah) — ia **whitelist 10 URL ini sahaja**, bukan open proxy.
2. Cloudflare Dashboard → **Workers & Pages → Create → Worker** → namakan mis. `radio-my-relay` → **Deploy** → **Edit code** → tampal skrip → **Deploy**.
3. **Sudah deploy & aktif:** `https://radio-my-relay.zahiruddin.workers.dev` (disahkan 2026-12-29: kesemua 10 kunci `?s=` balas HTTP 200 `audio/*` + CORS `*`, kunci lain 404). Jika perlu deploy semula pada akaun lain, gantikan subdomain anda.
4. URL tersebut **sudah ditetapkan kekal** pada pemboleh ubah `HTTPS_RELAY_BASE` dalam kedua-dua `index.html` (V2), jadi semua peranti terus berfungsi tanpa setup manual. Buka app → **Maintenance Mode → URL Relay HTTPS** untuk lihat/override setempat (`localStorage` peranti); app guna `https://<worker>/?s=<kunci>` untuk main & semak 10 stesen ini, manakala `infoUrl` / "Salin Senarai Rosak" kekal tunjuk URL asal.
5. Tekan **Mula Semak** — kesemua 10 patut jadi `OK`. Uji main balik setiap satu.

<details>
<summary>Skrip penuh `cloudflare-relay.js` (klik untuk salin)</summary>

```js
// ============================================================================
// Cloudflare Worker — HTTPS relay untuk 10 strim radio Malaysia yang HTTP sahaja
// ============================================================================
// Kenapa: app dipasang / dibuka melalui HTTPS (GitHub Pages), jadi browser
//         menyekat strim http:// (mixed content → "Media error code 4").
//         Strim asal sebenarnya masih hidup (HTTP 200 audio); worker ini
//         memajukannya melalui HTTPS tanpa token/expiring.
//
// Cara deploy (percuma, ~2 minit):
//   1. Log masuk https://dash.cloudflare.com → Workers & Pages → Create → Worker
//   2. Namakan contoh: radio-my-relay → Deploy
//   3. Klik "Edit code" → tampal keseluruhan fail ini → Deploy
//   4. Salin URL worker: https://radio-my-relay.<subdomain-anda>.workers.dev
//   5. Dalam app: Maintenance Mode → "URL Relay HTTPS" → tampal → Simpan
//      (URL disimpan setempat dalam localStorage peranti; tiada edit index.html)
//
// Keselamatan: WHITELIST ketat (10 stesen + 1 Langkawi simpanan). Bukan open proxy;
//              sebarang param "?s=" selain senarai ini ditolak 404.
// ============================================================================

const STREAMS = {
  kpkt: 'http://listen.kpkt.gov.my:8000/stream',
  nasyid: 'http://stereo.nasyidfm.com:8000/stream.nsv',
  '3g': 'http://ip90.ip-167-114-131.net:5232/;stream.aac',
  kcfm: 'http://www.kcfm.org:8000/stream',
  alamseni: 'http://s1.cmesolution.my:6178/stream.mp3',
  iras: 'http://ip90.ip-167-114-131.net:5300/stream',
  skychatz: 'http://java.skychatz.org:8080/;stream/1',
  perindu: 'http://ip90.ip-167-114-131.net:5744/stream',
  rentap: 'http://cloud.tujuh.my:8000/stream',
  rentakpelangi: 'http://stream.tujuh.my/proxy/rpmfm/stream',
  // Langkawi FM: RTM mount 404 sejak 2026-12-28; kekal di sini supaya boleh
  // diaktifkan semula dalam index.html jika RTM memulihkan strimnya.
  langkawi: 'http://playerservices.streamtheworld.com/api/livestream-redirect/LANGKAWI_FM.mp3'
};

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Cache-Control': 'no-store'
};

export default {
  async fetch(request) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed', { status: 405, headers: CORS });
    }

    const url = new URL(request.url);
    const key = (url.searchParams.get('s') || '').toLowerCase();
    const upstream = STREAMS[key];
    if (!upstream) {
      return new Response('Unknown station', { status: 404, headers: CORS });
    }

    const headers = new Headers({
      'User-Agent': 'Mozilla/5.0',
      'Icy-MetaData': '0'
    });
    const range = request.headers.get('Range');
    if (range) headers.set('Range', range);

    try {
      const res = await fetch(upstream, { headers });
      if (!res.ok && res.status !== 206) {
        return new Response('Upstream HTTP ' + res.status, { status: 502, headers: CORS });
      }
      const out = new Headers(CORS);
      const ct = res.headers.get('Content-Type') || '';
      out.set('Content-Type', ct.startsWith('audio/') ? ct : 'audio/mpeg');
      for (const h of ['Accept-Ranges', 'Content-Range', 'icy-name', 'icy-genre', 'icy-br']) {
        const v = res.headers.get(h);
        if (v) out.set(h, v);
      }
      return new Response(res.body, { status: res.status, headers: out });
    } catch (err) {
      return new Response('Upstream unavailable', { status: 502, headers: CORS });
    }
  }
};
```

</details>

> **Nota (wajib selaras setiap kemas kini):** Setiap stesen ber-`http://` dalam `index.html` mesti ada kunci sepadan dalam `RELAY_KEY`, `STREAMS` (worker & skrip penuh di atas), jadual Seksyen 1 **dan** lajur `Relay HTTPS` Seksyen 2. **Jangan** guna proxy awam pihak ketiga. Langkawi FM turut disediakan kunci `langkawi` dalam worker sebagai simpanan jika RTM pulihkan mountnya.

### Definisi status
- **AKTIF** = ada dalam app, URL disahkan stabil (setakat semakan terakhir).
- **ROSak/TOLAK** = jangan tambah/semak semula tanpa arahan (URL mati/token/CORS/tiada strim jelas).
- **CALON** = ditemui tapi belum disahkan/tambah (perlu pengesahan).

## 2) Senarai Stesen Aktif Dalam App (100 stesen, dikemas kini 2026-12-29)
## Senarai penuh radio dalam index.html (nama + link)

| # | Nama Radio | URL Stream | Jenis | Relay HTTPS |
|---:|---|---|---|---|
| 1 | Johor FM | `https://14943.live.streamtheworld.com:443/JOHOR_FMAAC_SC` | aac | — |
| 2 | Era | `https://n06-us.rcs.revma.com/crec9cmbv4uvv/hls.m3u8` | m3u8 | — |
| 3 | Era FM Sarawak | `https://n05-us.rcs.revma.com/bkqfqkrbv4uvv/hls.m3u8` | m3u8 | — |
| 4 | Era FM Sabah | `https://stream.rcs.revma.com/4p3nqmmbv4uvv/hls.m3u8` | m3u8 | — |
| 5 | Hot FM | `https://stream.rcs.revma.com/drakdf8mtd3vv/hls.m3u8` | m3u8 | — |
| 6 | Sinar | `https://n01.rcs.revma.com/azatk0tbv4uvv/1_11a5yc3kn9ion02/playlist.m3u8` | m3u8 | — |
| 7 | Gegar | `https://n04.rcs.revma.com/cn0zcqsbv4uvv/4_1l8b0uuius0ad02/playlist.m3u8` | m3u8 | — |
| 8 | Suria FM | `https://22243.live.streamtheworld.com:443/SURIA_FM.mp3` | mp3 | — |
| 9 | Asyik FM | `https://22273.live.streamtheworld.com:443/ASYIK_FMAAC_SC` | aac | — |
| 10 | Zayan | `https://n08-us.rcs.revma.com/7ww2a4tbv4uvv/hls.m3u8` | m3u8 | — |
| 11 | Ikim FM | `https://stream.rcs.revma.com/kz3pdu9wz2nwv/hls.m3u8` | m3u8 | — |
| 12 | Hitz FM | `https://stream.rcs.revma.com/488kt4sbv4uvv/hls.m3u8` | m3u8 | — |
| 13 | Fly FM | `https://n10-us.rcs.revma.com/q17aka9mtd3vv` | aac | — |
| 14 | Mix FM | `https://n06.rcs.revma.com/v5pq3htbv4uvv/6_18aiu7hejxpf402/playlist.m3u8` | m3u8 | — |
| 15 | Lite FM | `https://stream.rcs.revma.com/2483gbtbv4uvv/hls.m3u8` | m3u8 | — |
| 16 | My FM | `https://stream.rcs.revma.com/hc3unrtbv4uvv/hls.m3u8` | m3u8 | — |
| 17 | Eight FM | `https://stream.rcs.revma.com/qp0xrd9mtd3vv/hls.m3u8` | m3u8 | — |
| 18 | 988 FM | `https://22243.live.streamtheworld.com:443/988_FM.mp3` | mp3 | — |
| 19 | Ai FM | `https://22283.live.streamtheworld.com:443/AI_FMAAC_SC` | aac | — |
| 20 | Melody FM | `https://n05.rcs.revma.com/2u1n6dtbv4uvv/5_bl5fx9vxqa7002/playlist.m3u8` | m3u8 | — |
| 21 | Raaga FM | `https://n06.rcs.revma.com/1ut6qwtbv4uvv/6_1grktyf0p5qpr02/playlist.m3u8` | m3u8 | — |
| 22 | Minnal FM | `https://22283.live.streamtheworld.com:443/MINNAL_FMAAC_SC` | aac | — |
| 23 | Best FM | `https://n05-us.rcs.revma.com/h34x4kgg9hhvv` | aac | — |
| 24 | Kool 101 | `https://stream.rcs.revma.com/3930238mtd3vv/hls.m3u8` | m3u8 | — |
| 25 | Traxx FM | `https://22273.live.streamtheworld.com:443/TRAXX_FMAAC_SC` | aac | — |
| 26 | Manis FM | `https://n04.rcs.revma.com/nzgauqq1v7zuv?rj-ttl=5&rj-tok=AAABk0iQHXoAHiTOyor8YOoWlA` | mp3 | — |
| 27 | Molek FM | `https://stream.rcs.revma.com/z56xa78mtd3vv/hls.m3u8` | m3u8 | — |
| 28 | Klasik FM | `https://22253.live.streamtheworld.com:443/RADIO_KLASIKAAC.aac` | aac | — |
| 29 | Nasional FM | `https://22253.live.streamtheworld.com:443/NASIONAL_FMAAC_SC` | aac | — |
| 30 | Kelantan FM | `https://22253.live.streamtheworld.com/KELANTAN_FMAAC.aac` | aac | — |
| 31 | Terengganu FM | `https://22243.live.streamtheworld.com:443/TERENGGANU_FMAAC_SC` | aac | — |
| 32 | Pahang FM | `https://22253.live.streamtheworld.com:443/PAHANG_FMAAC.aac` | aac | — |
| 33 | Kedah FM | `https://22283.live.streamtheworld.com:443/KEDAH_FMAAC_SC` | aac | — |
| 34 | Perak FM | `https://22253.live.streamtheworld.com:443/PERAK_FMAAC.aac` | aac | — |
| 35 | KL FM | `https://22273.live.streamtheworld.com:443/KL_FMAAC_SC` | aac | — |
| 36 | Selangor FM | `https://22273.live.streamtheworld.com:443/SELANGOR_FMAAC_SC` | aac | — |
| 37 | Negeri FM | `https://22283.live.streamtheworld.com:443/NEGERI_FMAAC_SC` | aac | — |
| 38 | Melaka FM | `https://22243.live.streamtheworld.com:443/MELAKA_FMAAC_SC` | aac | — |
| 39 | Sabah FM | `https://22253.live.streamtheworld.com:443/SABAH_FMAAC.aac` | aac | — |
| 40 | Sabah VFM | `https://22253.live.streamtheworld.com:443/SABAH_VFMAAC.aac` | aac | — |
| 41 | Sarawak FM | `https://22273.live.streamtheworld.com:443/SARAWAK_FMAAC.aac` | aac | — |
| 42 | BFM | `https://22253.live.streamtheworld.com/BFMAAC.aac` | aac | — |
| 43 | Awani FM | `https://d2idp3hzkhjpih.cloudfront.net/out/v1/4b85d9c2bf97413eb0c9fd875599b837/index_3.m3u8` | m3u8 | — |
| 44 | Wai FM iban | `https://22283.live.streamtheworld.com:443/WAI_FM_IBANAAC.aac` | aac | — |
| 45 | GoXuan | `https://n07a-eu.rcs.revma.com/xt9nhzsbv4uvv/7_1kpxic2j08fx102/playlist.m3u8?rj-ttl=5&rj-tok=AAABk0ivpMMAofdsXSo_Xm0zMQ` | m3u8 | — |
| 46 | Sinar FM Rock Kapak | `https://stream.rcs.revma.com/azatk0tbv4uvv/hls.m3u8` | m3u8 | — |
| 47 | Cats FM | `https://n05.rcs.revma.com/51qe53rv0y3vv.m4a` | m4a | — |
| 48 | Bapakku FM | `https://servidor30-2.brlogic.com:7048/live` | mp3 | — |
| 49 | Mutiara FM | `https://22243.live.streamtheworld.com/MUTIARA_FMAAC_SC` | aac | — |
| 50 | Perlis FM | `https://22243.live.streamtheworld.com/PERLIS_FMAAC_SC` | aac | — |
| 51 | Kupi Kupi FM | `https://n05.rcs.revma.com/axht8yawe1bwv?rj-ttl=5&rj-tok=AAABl9iJ47QAYuY0lBhb6a0OXw` | mp3 | — |
| 52 | Jei FM | `https://usa3.fastcast4u.com/proxy/jeifm?mp=/stream/1/` | mp3 | — |
| 53 | Labuan FM | `https://22243.live.streamtheworld.com/LABUAN_FMAAC_SC` | aac | — |
| 54 | Rakita FM | `https://22243.live.streamtheworld.com:443/RAKITAAAC_SC` | aac | — |
| 55 | Osai FM | `https://stream.rcs.revma.com/60s783vbv4uvv/hls.m3u8` | m3u8 | — |
| 56 | Oli 96.8 | `https://22393.live.streamtheworld.com/OLI968FMAAC.aac` | aac | — |
| 57 | Tawau FM | `https://22253.live.streamtheworld.com/TAWAU_FMAAC.aac` | aac | — |
| 58 | Kristal FM | `https://play.thestreamtech.com:7038/index.html` | mp3 | — |
| 59 | Buletin FM | `https://stream.rcs.revma.com/3930238mtd3vv/hls.m3u8` | m3u8 | — |
| 60 | Love 972 | `https://28453.live.streamtheworld.com/LOVE972FM_PREM.aac` | aac | — |
| 61 | India Beat FM | `https://stream.rcs.revma.com/hrcdg9ubv4uvv/hls.m3u8` | m3u8 | — |
| 62 | Classic Rock FM | `https://stream.rcs.revma.com/fk3507vbv4uvv/hls.m3u8` | m3u8 | — |
| 63 | 987 FM | `https://28443.live.streamtheworld.com/987FM_PREM.aac` | aac | — |
| 64 | YES 933 | `https://28313.live.streamtheworld.com/YES933_PREM.aac` | aac | — |
| 65 | Red FM (Kuching) | `https://22273.live.streamtheworld.com/RED_FMAAC.aac` | aac | — |
| 66 | 883 FM | `https://22283.live.streamtheworld.com/883JIA.mp3` | mp3 | — |
| 67 | Gold FM | `https://stream.rcs.revma.com/fxq2n9tbv4uvv/hls.m3u8` | m3u8 | — |
| 68 | UFM 100.3 | `https://22283.live.streamtheworld.com/UFM_1003AAC.aac` | aac | — |
| 69 | Kenyalang FM | `https://stream.rcs.revma.com/qyg9zmvbv4uvv/hls.m3u8` | m3u8 | — |
| 70 | Bayu FM | `https://stream-eu-a.rcs.revma.com/ywpe7mqb54uvv/6_glpo8niyqr7e02/playlist.m3u8` | m3u8 | — |
| 71 | RADIOROSAK | `https://radiorosak.radioca.st/stream` | mp3 | — |
| 72 | Jazz FM | `https://stream.rcs.revma.com/c718dfvbv4uvv/hls.m3u8` | m3u8 | — |
| 73 | Jazz Lounge FM | `https://eu8.fastcast4u.com/proxy/lch?mp=/1` | mp3 | — |
| 74 | Opus FM | `https://stream.rcs.revma.com/aqvp4yvbv4uvv/hls.m3u8` | m3u8 | — |
| 75 | MyKampus FM | `https://usa10.fastcast4u.com/voicespl` | mp3 | — |
| 76 | Sandakan FM | `https://playerservices.streamtheworld.com/api/livestream-redirect/SANDAKAN_FMAAC_SC` | aac | — |
| 77 | Keningau FM | `https://playerservices.streamtheworld.com/api/livestream-redirect/KENINGAU_FM.mp3` | mp3 | — |
| 78 | Miri FM | `https://playerservices.streamtheworld.com/api/livestream-redirect/MIRI_FM.mp3` | mp3 | — |
| 79 | Sibu FM | `https://playerservices.streamtheworld.com/api/livestream-redirect/SIBU_FM.mp3` | mp3 | — |
| 80 | Bintulu FM | `https://playerservices.streamtheworld.com/api/livestream-redirect/BINTULU_FM.mp3` | mp3 | — |
| 81 | Wai FM Bidayuh | `https://playerservices.streamtheworld.com/api/livestream-redirect/WAI_FM_BK.mp3` | mp3 | — |
| 82 | Radio KPKT | `http://listen.kpkt.gov.my:8000/stream` | mp3 | ✅ `kpkt` |
| 83 | Nasyid FM | `http://stereo.nasyidfm.com:8000/stream.nsv` | aac | ✅ `nasyid` |
| 84 | Amboi FM | `https://amboifm.iradio.work:8000/stream` | aac | — |
| 85 | Radio MPSepang | `https://listen.radioking.com/radio/668203/stream/732199` | mp3 | — |
| 86 | LIMBANGfm | `https://playerservices.streamtheworld.com/api/livestream-redirect/LIMBANGAAC.m3u8` | m3u8 | — |
| 87 | SRI AMANfm | `https://playerservices.streamtheworld.com/api/livestream-redirect/SRIAMAN_FMAAC.m3u8` | m3u8 | — |
| 88 | Radio Muzik | `https://playerservices.streamtheworld.com/api/livestream-redirect/MUZIKFMAAC.m3u8` | m3u8 | — |
| 89 | Radio Bisnes | `https://playerservices.streamtheworld.com/api/livestream-redirect/RADIOBISNESAAC.m3u8` | m3u8 | — |
| 90 | Radio Gema Borneo | `https://playerservices.streamtheworld.com/api/livestream-redirect/RADIO_BORNEOAAC.m3u8` | m3u8 | — |
| 91 | 3G FM | `http://167.114.131.90:5232/;stream.aac` | aac | ✅ `3g` |
| 92 | Gemersik FM | `https://gemersikfm.iradio.work:8000/stream` | mp3 | — |
| 93 | MACCFM.my | `https://listen.radioking.com/radio/560261/stream/619850` | mp3 | — |
| 94 | KCFM Radio | `http://www.kcfm.org:8000/stream` | mp3 | ✅ `kcfm` |
| 95 | Alam Seni FM | `http://s1.cmesolution.my:6178/stream.mp3` | aac | ✅ `alamseni` |
| 96 | Rentak Pelangi Muzik FM | `http://stream.tujuh.my/proxy/rpmfm/stream` | aac | ✅ `rentakpelangi` |
| 97 | Radio Iras FM | `http://167.114.131.90:5300/stream` | aac | ✅ `iras` |
| 98 | SkyChatzFM | `http://java.skychatz.org:8080/;stream/1` | mp3 | ✅ `skychatz` |
| 99 | Perindu FM | `http://167.114.131.90:5744/stream` | aac | ✅ `perindu` |
| 100 | Rentap Station | `http://cloud.tujuh.my:8000/stream` | aac | ✅ `rentap` |

## 3) Peta Metadata / Now Playing
| # | Stesen | Sumber terus (browser, tiada proksi) | Sumber alternatif / perlu proksi |
|---:|---|---|---|
| 1 | Johor FM | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 2 | Era | HLS #EXTINF / ID3<br>SYOK API: `https://api.syok.my/rx/custom/api/stream/v1/radio/now-playing/era` | - |
| 3 | Era FM Sarawak | HLS #EXTINF / ID3<br>SYOK API: `https://api.syok.my/rx/custom/api/stream/v1/radio/now-playing/amp-era-kch` | - |
| 4 | Era FM Sabah | HLS #EXTINF / ID3<br>SYOK API: `https://api.syok.my/rx/custom/api/stream/v1/radio/now-playing/amp-era-kk` | - |
| 5 | Hot FM | HLS #EXTINF / ID3 | Media Prima /player/current (Referer) (perlu proksi) |
| 6 | Sinar | HLS #EXTINF / ID3<br>SYOK API: `https://api.syok.my/rx/custom/api/stream/v1/radio/now-playing/sinar` | - |
| 7 | Gegar | HLS #EXTINF / ID3<br>SYOK API: `https://api.syok.my/rx/custom/api/stream/v1/radio/now-playing/gegar` | - |
| 8 | Suria FM | - | ICY / online-radio.my (perlu proksi) |
| 9 | Asyik FM | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 10 | Zayan | HLS #EXTINF / ID3<br>SYOK API: `https://api.syok.my/rx/custom/api/stream/v1/radio/now-playing/zayan` | - |
| 11 | Ikim FM | HLS #EXTINF / ID3<br>Audio+ API: `https://ikimfm.audioplus.audio/player/current` | - |
| 12 | Hitz FM | HLS #EXTINF / ID3<br>SYOK API: `https://api.syok.my/rx/custom/api/stream/v1/radio/now-playing/hitz` | - |
| 13 | Fly FM | - | Media Prima /player/current (Referer) (perlu proksi) |
| 14 | Mix FM | HLS #EXTINF / ID3<br>SYOK API: `https://api.syok.my/rx/custom/api/stream/v1/radio/now-playing/mix` | - |
| 15 | Lite FM | HLS #EXTINF / ID3<br>SYOK API: `https://api.syok.my/rx/custom/api/stream/v1/radio/now-playing/lite` | - |
| 16 | My FM | HLS #EXTINF / ID3<br>SYOK API: `https://api.syok.my/rx/custom/api/stream/v1/radio/now-playing/my` + `playouthistory?stationCode=myfm&radioProvider=revma` | - |
| 17 | Eight FM | HLS #EXTINF / ID3 | Media Prima /player/current (Referer) (perlu proksi) |
| 18 | 988 FM | - | ICY / online-radio.my (perlu proksi) |
| 19 | Ai FM | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 20 | Melody FM | HLS #EXTINF / ID3<br>SYOK API: `https://api.syok.my/rx/custom/api/stream/v1/radio/now-playing/amp-melody` + `playouthistory?stationCode=amp-melody&radioProvider=revma` | - |
| 21 | Raaga FM | HLS #EXTINF / ID3<br>SYOK API: `https://api.syok.my/rx/custom/api/stream/v1/radio/now-playing/raaga` | - |
| 22 | Minnal FM | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 23 | Best FM | Audio+ API: `https://bestfm.audioplus.audio/player/current` | - |
| 24 | Kool 101 | HLS #EXTINF / ID3 | Media Prima /player/current (Referer) (perlu proksi) |
| 25 | Traxx FM | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 26 | Manis FM | - | Revma ICY (perlu proksi) |
| 27 | Molek FM | HLS #EXTINF / ID3 | Media Prima /player/current (Referer) (perlu proksi) |
| 28 | Klasik FM | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 29 | Nasional FM | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 30 | Kelantan FM | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 31 | Terengganu FM | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 32 | Pahang FM | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 33 | Kedah FM | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 34 | Perak FM | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 35 | KL FM | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 36 | Selangor FM | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 37 | Negeri FM | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 38 | Melaka FM | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 39 | Sabah FM | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 40 | Sabah VFM | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 41 | Sarawak FM | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 42 | BFM | - | ListenLive 62201 / online-radio.my (perlu proksi) |
| 43 | Awani FM | HLS #EXTINF / ID3 | Astro Awani (tiada API awam) (perlu proksi) |
| 44 | Wai FM iban | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 45 | GoXuan | HLS #EXTINF / ID3<br>SYOK API: `https://api.syok.my/rx/custom/api/stream/v1/radio/now-playing/goxuan` | - |
| 46 | Sinar FM Rock Kapak | HLS #EXTINF / ID3<br>SYOK API: `https://api.syok.my/rx/custom/api/stream/v1/radio/now-playing/sinar` | - |
| 47 | Cats FM | Audio+ API: `https://catsfm.audioplus.audio/player/current` | - |
| 48 | Bapakku FM | - | Brlogic (tiada stats awam) (perlu proksi) |
| 49 | Mutiara FM | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 50 | Perlis FM | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 51 | Kupi Kupi FM | Audio+ API: `https://kupikupifm.audioplus.audio/player/current` | - |
| 52 | Jei FM | - | Shoutcast XML: `https://usa3.fastcast4u.com/proxy/jeifm/stats?sid=1` (tiada CORS) |
| 53 | Labuan FM | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 54 | Rakita FM | Audio+ API: `https://rakita.audioplus.audio/player/current` | - |
| 55 | Osai FM | HLS #EXTINF / ID3<br>SYOK API: `https://api.syok.my/rx/custom/api/stream/v1/radio/now-playing/dvr_osai` | - |
| 56 | Oli 96.8 | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 57 | Tawau FM | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 58 | Kristal FM | - | thestreamtech ICY (perlu proksi) |
| 59 | Buletin FM | HLS #EXTINF / ID3 | Media Prima /player/current (Referer) (perlu proksi) |
| 60 | Love 972 | - | ICY / ListenLive (perlu proksi) |
| 61 | India Beat FM | HLS #EXTINF / ID3<br>SYOK API: `https://api.syok.my/rx/custom/api/stream/v1/radio/now-playing/dvr_india` | - |
| 62 | Classic Rock FM | HLS #EXTINF / ID3<br>SYOK API: `https://api.syok.my/rx/custom/api/stream/v1/radio/now-playing/dvr_rock` | - |
| 63 | 987 FM | - | Media Prima /player/current (status false) (perlu proksi) |
| 64 | YES 933 | - | ICY / ListenLive (perlu proksi) |
| 65 | Red FM (Kuching) | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 66 | 883 FM | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 67 | Gold FM | HLS #EXTINF / ID3<br>SYOK API: `https://api.syok.my/rx/custom/api/stream/v1/radio/now-playing/dvr_gold` | - |
| 68 | UFM 100.3 | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 69 | Kenyalang FM | HLS #EXTINF / ID3<br>SYOK API: `https://api.syok.my/rx/custom/api/stream/v1/radio/now-playing/dvr_kenyalang` | - |
| 70 | Bayu FM | HLS #EXTINF / ID3<br>SYOK API: `https://api.syok.my/rx/custom/api/stream/v1/radio/now-playing/dvr_bayu` | - |
| 71 | RADIOROSAK | Shoutcast (CORS *): `https://radiorosak.radioca.st/stats?sid=1` | - |
| 72 | Jazz FM | HLS #EXTINF / ID3<br>SYOK API: `https://api.syok.my/rx/custom/api/stream/v1/radio/now-playing/dvr_jazz` | - |
| 73 | Jazz Lounge FM | - | Shoutcast XML: `https://eu8.fastcast4u.com/proxy/lch/stats?sid=1` (tiada CORS) |
| 74 | Opus FM | HLS #EXTINF / ID3<br>SYOK API: `https://api.syok.my/rx/custom/api/stream/v1/radio/now-playing/dvr_opus` | - |
| 75 | MyKampus FM | - | FastCast4u ICY (perlu proksi) |
| 76 | Sandakan FM | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 77 | Keningau FM | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 78 | Miri FM | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 79 | Sibu FM | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 80 | Bintulu FM | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 81 | Wai FM Bidayuh | - | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 82 | Radio KPKT | - | Shoutcast XML: `http://listen.kpkt.gov.my:8000/stats?sid=1` (tiada CORS) |
| 83 | Nasyid FM | - | Shoutcast XML: `http://stereo.nasyidfm.com:8000/stats?sid=1` (tiada CORS) |
| 84 | Amboi FM | - | Shoutcast XML: `https://amboifm.iradio.work:8000/stats?sid=1` (tiada CORS) |
| 85 | Radio MPSepang | - | RadioKing ID 668203 (ICY) (perlu proksi) |
| 86 | LIMBANGfm | HLS #EXTINF / ID3 | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 87 | SRI AMANfm | HLS #EXTINF / ID3 | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 88 | Radio Muzik | HLS #EXTINF / ID3 | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 89 | Radio Bisnes | HLS #EXTINF / ID3 | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 90 | Radio Gema Borneo | HLS #EXTINF / ID3 | RTM ACRCloud: `https://api-v2.acrcloud.com/api/bm-bd-projects/4107/channels/{channelId}/realtime_results` (Bearer; perlu proksi) |
| 91 | 3G FM | - | Shoutcast XML: `http://167.114.131.90:5232/stats?sid=1` (tiada CORS) |
| 92 | Gemersik FM | - | Shoutcast XML: `https://gemersikfm.iradio.work:8000/stats?sid=1` (tiada CORS) |
| 93 | MACCFM.my | - | RadioKing stream (API awam `radioking.io` wujud tapi ID/slug perlu disahkan; tiada endpoint CORS disahkan) |
| 94 | KCFM Radio | - | Icecast/Shoutcast (ICY `KCFM`); endpoint status/metadata tidak disahkan CORS |
| 95 | Alam Seni FM | - | Shoutcast/Icecast (ICY `Alam Seni FM`); endpoint status/metadata tidak disahkan CORS |
| 96 | Rentak Pelangi Muzik FM | - | Shoutcast/Icecast (ICY `Rentak Pelangi Muzik FM`); endpoint status/metadata tidak disahkan CORS |
| 97 | Radio Iras FM | - | Shoutcast/Icecast (ICY `Iras FM`); endpoint status/metadata tidak disahkan CORS |
| 98 | SkyChatzFM | - | Icecast (ICY `SkyChatz FM`); endpoint status/metadata tidak disahkan CORS |
| 99 | Perindu FM | - | Shoutcast/Icecast (ICY `Perindu FM`, radioon salah label "Pine Net"); endpoint status/metadata tidak disahkan CORS |
| 100 | Rentap Station | - | Shoutcast/Icecast (ICY `Rentap Station`, radioon salah label "Radio ROCFM"); endpoint status/metadata tidak disahkan CORS |

### Nota sumber tambahan yang disemak untuk metadata
- https://audio1.syok.my/era (kod stesen rasmi Astro/SYOK & DVR, pautan `playouthistory`)
- https://api.syok.my/rx/custom/api/stream/v1/radio/now-playing/my (contoh respons CORS `*`)
- https://radio.rtm.gov.my/api/frontend/stations (37 stesen RTM + `slug`, `rtmklik_player_url`, `stream_url`; CORS `*`)
- https://rtmklik.rtm.gov.my/radio/negeri/radiosabahfm (contoh `channelId` ACRCloud: Sabah FM = `236622`; kebanyakan halaman lain balas 500)
- https://dengar.hotfm.audio/ (`stream_config`: `album`/`programme`; JS `player-revma.min.js` guna `/player/current`, `/player/history` dan `fragCurrent.title` dari `#EXTINF`)
- https://lyrics.audioplus.audio/song?track=...&artist=... (cover/lyrics; CORS `*`, bukan now-playing)
- https://api.radioking.io/widget/radio/{slug}/track/current (CORS `*`, tetapi Radio MPSepang guna ID numerik `668203` tanpa slug -> 404; perlu ICY/proksi)
- https://online-radio.my/playlist/45-bfm-radio-the-business-station.html (senarai lagu BFM; HTML, tiada CORS -> perlu proksi)
- https://player.listenlive.co/62201/en (now playing / song history BFM; tiada CORS -> perlu proksi)

## Semakan laman tambahan (2026-12-26)
Laman disemak (carian mendalam / "semak"):
- https://listen.flyfm.audio/ (switcher Media Prima/Audio+: 11 MY sudah ada; 6 Indonesia diabaikan — HOT 93.2 Jakarta, Gen 987, Jak 101, Kis 951, Most 1058, Mustang 88)
- https://tunein.sg/malaysia-radio-online (19 stesen, semua sudah ada)
- https://audio1.syok.my/ (SYOK: stesen utama + 8 DVR sudah ada; banyak saluran tematik `astro-*` ditemui dalam bundle, belum ditambah)
- https://my.com.my/home-my-fm (MY FM sahaja, sudah ada)
- https://dengar.hotfm.audio/ (sama rangkaian; tiada subdomain radio MY baharu)
- https://radioon.net/my (98 entri; banyak duplikasi/UGC/salah label. Contoh salah label: "Pine Net"=ICY Perindu FM, "Radio ROCFM"=ICY Rentap Station; Nasheed FM/Suara Rakyat FM/Radio Maya/Stay.FM kongsi strim radiorosak yang sama — tidak ditambah)
- https://zeno.fm/radio/countries/Malaysia/ (kebanyakannya UGC/peribadi; isyarat rendah)
- https://www.bfm.my/ (BFM sudah ada)

Calon Malaysia sah (hidup HTTP 200, ICY disahkan 2026-12-26) yang ditambah ke app:
- MACCFM.my (SPRM, laman rasmi `https://maccfm.my/`, strim RadioKing HTTPS) — `https://listen.radioking.com/radio/560261/stream/619850`
- KCFM Radio (`http://www.kcfm.org/`) — `http://www.kcfm.org:8000/stream`
- Alam Seni FM (cmesolution, ICY "Alam Seni FM") — `http://s1.cmesolution.my:6178/stream.mp3`
- Rentak Pelangi Muzik FM (`http://www.rentakpelangifm.com`) — `http://stream.tujuh.my/proxy/rpmfm/stream`
- Radio Iras FM (cmesolution, ICY "Iras FM") — `http://167.114.131.90:5300/stream`
- SkyChatzFM (`https://skychatz.org/`, komuniti Johor/MY) — `http://java.skychatz.org:8080/;stream/1`
- Perindu FM (ICY "Perindu FM"; radioon salah label sebagai "Pine Net") — `http://167.114.131.90:5744/stream`
- Rentap Station (ICY "Rentap Station"; radioon salah label sebagai "Radio ROCFM") — `http://cloud.tujuh.my:8000/stream`

Tidak ditambah (perlu pengesahan/identiti lemah/UGC/duplikasi): LTFM (ICY generik), Wheelerz Net Radio (ICY bukan nama stesen), Cyber Station (generik), entri radioon yang kongsi strim radiorosak sama, calon zeno UGC, saluran tematik SYOK `astro-*` (belum diminta).

## 4) Direktori Website / Sumber Yang Telah Disemak (rujukan cari pengganti)
Gunakan bahagian ini untuk tahu "radio apa ada dalam website mana" dan ke mana pergi bila stesen rosak.

### A. Sumber rasmi / platform utama (stabil, rujukan pertama)
| Website / Sumber | Radio/stesen yang ada (berkaitan Malaysia) | Status / nota tindakan |
|---|---|---|
| https://listen.hitz.com.my/ , https://listen.sinarradio.com.my/ , https://listen.era.je/ , https://listen.getaran.my/ , https://listen.mix.my/ , https://listen.litefm.audio/ , https://listen.raaga.my/ , https://listen.syawalku.com/ , https://listen.melodyradio.my/ , https://listen.myfm.audio/ , https://listen.goxuan.my/ | Hitz, Sinar, ERA, Gegar, Mix, Lite, Raaga, Zayan(Syawalku), Melody, MY, GoXuan (Astro/SYOK) | AKTIF sebagai rujukan. Strim revma m3u8; metadata SYOK/HLS. |
| https://audio1.syok.my/ (dan https://audio1.syok.my/era) | Semua stesen SYOK utama + 8 DVR (`dvr_rock/osai/kenyalang/opus/jazz/india/bayu/gold`) + saluran tematik `astro-*` (era/sinar/hitz/mix/lite/my/melody/raaga/gegar/goxuan/zayan) | AKTIF. Guna untuk kod stesen SYOK & pengganti. Saluran tematik ditemui (belum ditambah) — boleh tambah jika diminta. |
| https://api.syok.my/ | API now-playing/playouthistory SYOK (CORS `*`) | AKTIF untuk metadata. |
| https://dengar.hotfm.audio/ , https://listen.flyfm.audio/ , https://dengar.koolfm.audio/ , https://dengar.molekfm.audio/ , https://listen.eight.audio/ | Hot FM, Fly FM, Kool FM, Molek FM, 8FM + switcher Audio+: KupiKupi Sabah/Sarawak, IKIMfm, Best FM, Cats FM, Rakita. (Switcher juga tunjuk 6 Indonesia: HOT 93.2 Jakarta, Gen 987, Jak 101, Kis 951, Most 1058, Mustang 88 — **TOLAK/BUKAN MY**) | AKTIF (MY sahaja). `/player/current` ada sekatan Referer (metadata perlu proksi untuk Media Prima utama). |
| https://bestfm.audioplus.audio/ , https://ikimfm.audioplus.audio/ , https://rakita.audioplus.audio/ , https://catsfm.audioplus.audio/ , https://kupikupifm.audioplus.audio/ , https://kupikupifm-sarawak.audioplus.audio/ | Best FM, IKIMfm, Rakita, Cats FM, KupiKupi Sabah, KupiKupi Sarawak | AKTIF. Metadata `/player/current` CORS `*` (Audio+). |
| https://rtmklik.rtm.gov.my/ + https://radio.rtm.gov.my/ + https://api.rtm.gov.my/api/frontend/stations | Semua stesen RTM (Nasional, Klasik, Traxx, Ai, Minnal, Asyik, Sabah, Sarawak, negeri/wilayah, Muzik, Bisnes, Borneo, dll.) | AKTIF sebagai sumber senarai/strim. Strim Streamtheworld/AAC/HLS. Metadata RTM ACRCloud perlu proksi. |
| https://playerservices.streamtheworld.com/ | Strim RTM/988 dan beberapa lain (redirect AAC/HLS) | AKTIF. |
| https://988.my/ | 988 FM | AKTIF. |
| https://bfm.my/ | BFM 89.9 | AKTIF (laman). Strim guna `https://22253.live.streamtheworld.com/BFMAAC.aac` (stabil). |
| https://www.suria.my/ , https://www.amanahradio.my/ , https://manis.fm/ (laman rasmi) | Suria FM, 988/Manis? (rujuk laman masing-masing) — Suria/Manis ada dalam app | AKTIF rujukan. |
| https://maccfm.my/ | MACCFM.my (SPRM, institusi Malaysia) | AKTIF (ditambah 2026-12-26). Strim RadioKing HTTPS. |
| https://www.kcfm.org/ | KCFM Radio (komuniti Malaysia) | AKTIF (ditambah 2026-12-26). Strim HTTP Icecast. |
| https://rentakpelangifm.com/ | Rentak Pelangi Muzik FM | AKTIF (ditambah 2026-12-26). |
| https://skychatz.org/ | SkyChatzFM (komuniti; radio sampingan) | AKTIF (ditambah 2026-12-26). |

### B. Direktori / agregator / laman carian (guna untuk cari calon, mesti sahkan strim)
| Website | Radio/stesen Malaysia yang ditemui / nota | Status / tindakan |
|---|---|---|
| https://mytuner-radio.com/radio/country/malaysia-stations | Senarai luas stesen MY (termasuk RTM/IKIM/Best/Cats/Suria/Manis/Bernama/dll.) | Guna untuk cari calon; sahkan URL sebenar. |
| https://onlineradiomalaysia.my/ | Direktori MY (contoh: Kedah FM, Perlis FM, Bapakku FM, Manis FM, Bernama, dsb.) | Guna untuk cari calon. Bernama dari sini tokenized (TOLAK). |
| https://malaysia.radio.net/ | Suria, Manis, Bernama, Pahang FM, Perak FM, Radio 24 dll. | Guna untuk cari calon. |
| https://streema.com/radios/country/Malaysia , https://streema.com/radios/country/Kuala_Lumpur | Gemersik FM ditemui di sini | Rujukan cari calon. |
| https://tunein.sg/malaysia-radio-online | 19 stesen: HITZ, MY FM, LITE, MIX, MELODY, SINAR, RAAGA, ZAYAN, HOT, FLY, KOOL, EIGHT, 988, TRAXX, AI FM, MINNAL, NASIONAL, RADIO KLASIK, BFM 89.9 | **Semua sudah ada.** |
| https://radioon.net/my | 98 entri MY (agregator). Termasuk duplikasi (ERA/Sinar/988/RTM/SYOK DVR), calon internet (KCFM, Alam Seni, Iras, Rentak Pelangi, SkyChatz, Perindu, Rentap, MACCFM) dan entri bermasalah/salah label. | Guna dengan berhati-hati: sahkan ICY/strim/identiti. Salah label disahkan: Pine Net=Perindu FM, Radio ROCFM=Rentap Station. Entri kongsi `radiorosak.radioca.st` (Nasheed FM, Suara Rakyat FM, Radio Maya, Stay.FM) = tidak dipercayai sebagai stesen berasingan. |
| https://zeno.fm/radio/countries/Malaysia/ | Banyak UGC/peribadi (campur). Contoh muncul: Rock Kapak, DJ Dugem, Repair Segala, FAKHRULNOIR, Music Vault, dll. | **Isyarat rendah** — jangan tambah pukal; hanya tambah jika sah penyiar MY stabil. |
| https://liveonlineradio.net/countries/malaysia | Direktori MY (RTM, Bernama, Best, Kool, Bapakku dll.) | Rujukan calon. |
| https://my.radioonline.my/ , https://www.radioonline.my/ , https://radioonline.my/ | Senarai/laman radio MY (termasuk halaman BFM) | Rujukan calon. (Ada URL Bernama tokenized dalam beberapa sumber — tolak token.) |
| https://onlineradiofm.in/malaysia , https://onlineradiofm.in/stations/city-plus-fm | Direktori; CITYPlus FM tiada URL strim boleh main | CITYPlus = TOLAK (tiada strim jelas). |
| https://www.radio-asia.org/fm/fm.php?itu=Malaysia&region=kch | Senarai FM Kuching (KupiKupi, Cats, Hitz, ERA Sarawak dll.) | Rujukan wilayah. |
| https://eradio.my/sarawak/ | Senarai Sarawak (termasuk MY Sarawak/Bintulu/Miri) | Rujukan; MY FM Sarawak/Bintulu/Miri tiada strim langsung stabil ditemui. |
| https://en.wikipedia.org/wiki/List_of_radio_stations_in_Malaysia | Senarai rujukan stesen MY | Rujukan nama sahaja; bukan sumber strim. |

### C. Laman dicuba / rujukan tambahan (carian terdahulu)
Laman-laman ini pernah disemak/digunakan sebagai rujukan semasa projek (campur hasil: ada yang berguna, ada yang tiada strim/tiada MY tambahan):
- https://radiomalaysia.net/ (utama — tapi kebanyakan calon "new" gagal pada semakan, lihat Seksyen 5)
- https://radiobonline.my/
- https://streaming.the-radio.ru/
- https://www.hitz.com.my/ , https://www.my.com.my/ , https://era.syok.my/ , https://hitz.syok.my/ , https://mix.syok.my/ , https://raaga.syok.my/ , https://sinar.syok.my/ , https://lite.syok.my/ , https://gegar.syok.my/ , https://zayan.syok.my/ , https://goxuan.syok.my/ , https://syok.my/
- https://www.melody.my/ , https://my.com.my/home-my-fm
- https://www.buletinfm.audio/ , https://molekfm.audio/ , https://eight.audio/
- https://melakafm.rtm.gov.my/ , https://terengganufm.rtm.gov.my/ , https://selangorfm.rtm.gov.my/ , https://kbfm.rtm.gov.my/ , https://kedahfm.rtm.gov.my/ , https://kelantanfm.rtm.gov.my/ , https://sabahfm.rtm.gov.my/ , https://sarawakfm.rtm.gov.my/ , https://klfm.rtm.gov.my/ , https://perlisfm.rtm.gov.my/ , https://pahangfm.rtm.gov.my/ , https://perakfm.rtm.gov.my/ , https://aspek.rtm.gov.my/
- https://www.radioking.com/play/radio-mpsepang-putrajaya-fm
- https://mykoolfm.com/ , https://www.bharian.com.my/berita/nasional/2025/08/1430121/mpsepang-fm-kini-dikenali-radio-mpsepang
- https://www.frequence-radio.com/frequence-MANIS%20FM.html , https://www.frequence-radio.com/frequence-SABAH%20FM.html
- https://www.liveradio.ie/stations/best-fm-1
- https://mdsf.org/radio-malaysia/
- https://tw.radio.net/s/best104 , https://uk.radio.net/s/manisfm , https://uk.radio.net/s/kool101 , https://uk.radio.net/s/flyfm
- https://www.melisten.sg/radio/kool-101
- https://www.radio-browser.info , https://www.radio-browser.info/history/85e551cc-a403-4736-b06e-06afca2a70a5 , https://www.radio-browser.info/history/96078f3f-0601-11e8-ae97-52543be04c81 , https://www.radio-browser.info/history/1a27a1c4-4e63-44b6-94dd-c87e8ce2e069 , https://www.radio-browser.info/history/5a7edb50-ac13-4724-a067-813daaa3e922 , https://www.radio-browser.info/history/476535a5-5079-4fb7-8f44-34c43113330c
- https://www.cxradio.com.br/radio/durian-fm
- https://radio-south-africa.co.za/molek-fm
- https://www.951fm.my/ (Molek FM domain)
- https://centreforaviation.com/data/profiles/airline-groups/pinkfong-radio-group (rujukan Pink/Radio Rosak, bukan direktori MY umum)
- https://atime.live/radio/ttJJdEAncd
- https://sboom.ru/radio/molek-fm
- https://zeno.fm/radio/molek-fm-9voz/
- https://www.surfmusic.de/radio-station/cats-fm,19319.html
- https://onlineradiobox.com/my/radiobernama/ , https://onlineradiobox.com/my/bernamaselangor/
- https://internetradiouk.com/bernama-radio/
- https://liveonlineradio.net/bernama-radio
- https://ascoltareradio.com/bernama-news/
- https://www.emisorasderadio.es/bernama-r24/
- https://mytunein.online/bernama
- https://www.zeno.fm/station/melody/ (luar konteks MY; bukan tambah)
- http://www.radiory.com/my/kuala-lumpur/goxuan.html
- https://laut.fm/jazz (bukan stesen MY; contoh laman)
- https://github.com/ipxiaoping/Radio-Malaysia-Station (rujukan repo)
- https://romania.men/radio/1830
- https://listinstream.com/station/518/

> Catatan: Sesetengah laman di atas adalah rujukan carian sahaja; kandungan mungkin berubah. Jika URL gagal, jangan retry berulang — rujuk Seksyen 5 / cari pengganti di Seksyen 4.

## 5) Stesen / URL Bermasalah (JANGAN tambah/semak semula kecuali diminta)
### 5.1 Pautan/endpoint bermasalah (untuk stesen yang masih ada dalam app)
| Stesen (dalam app) | URL/endpoint bermasalah | Sebab | Tindakan |
|---|---|---|---|
| Langkawi FM | `https://22273.live.streamtheworld.com/LANGKAWI_FMAAC.aac` (dan `playerservices.streamtheworld.com/api/livestream-redirect/LANGKAWI_FM.mp3` / semua mount `LANGKAWI*`) | 404 Not Found / 403 Invalid Mount pada semua host Streamtheworld (disahkan 2026-12-28 & semakan menyeluruh 2026-12-29: `22243/22253/22273/27223/28093/28103`, `.mp3`/`.aac`/`.m3u8`, `?dist=onlineradiobox/ondacast/radioko/dradio` semuanya 404/403; kunci kawalan `NASIONAL_FMAAC.aac` & `BFMAAC.aac` 200 `audio/aacp`); Radio Browser `lastcheckok:0`, last OK 2026-12-26; RTM portal masih senaraikan `LANGKAWI_FMAAC.m3u8` + player S3 (403 AccessDenied); RTMKlik `32995` guna Bitmovin bertoken; Zeno `langkawi-fm-104-8` (`external:true`) → mount sama / `stream.zeno.fm/vbauvppy8trtv` 401; dRadio API `/playback` balas `ok:false`, `play_url:""` walaupun cache laman papar "200"; relay radioko 502; Streema/myTuner/RTM API tiada URL ganti. | **Dikeluarkan daripada app pada 2026-12-28 (100 stesen). Tiada pengganti stabil bukan-token ditemui pada 2026-12-29.** Kunci `langkawi` kekal dalam `cloudflare-relay.js` jika RTM pulihkan strim; jangan semak semula tanpa arahan. |
| BFM 89.9 | `https://n15.rcs.revma.com/s91qy9p0zs3vv.acc` | Gagal/Connection Refused (2026-03-01, penalaan CSP). | **JANGAN guna.** Guna URL aktif: `https://22253.live.streamtheworld.com/BFMAAC.aac`. |
| Bernama Radio (percubaan dulu) | `https://proxima.shoutca.st:8054/autodj` (mana2.my) | 401 Unauthorized. | Guna endpoint radioonline.my yang aktif (sudah dalam app). |
| Bernama Radio (percubaan dulu) | `https://ais7.yesstreaming.net:8040/radio.mp3` (mana2.my / yesstreaming) | Stream sah tapi user minta jangan guna platform/URL ni. | **JANGAN guna.** |
| Bernama Radio (percubaan dulu) | `https://hls.rastream.com/bernama-bernama?listenerid=...` (radiomalaysia.net / rastream) | Tokenized (listenerid berubah) + CloudFront 403/403 Forbidden. | **JANGAN guna (tokenized).** |
| BERNAMA (percubaan dulu) | `https://a2.asurahosting.com:7860/radio.mp3` (radioonline.my/radio-bernama) | SASSSL/Shoutcast2; kadang `main.html:44 undefined`, atime.live pun kadang timeout. | Elak; guna stream URL radioonline.my yang aktif. |
| Bernama Radio (percubaan dulu) | `https://cc.rastream.com:8865/stream` | DNS tidak resolve (ERR_NAME_NOT_RESOLVED). | **JANGAN guna.** |

### 5.2 Calon radio (TIDAK ditambah) / sumber ditolak
| Calon / Laman | Isu | Status |
|---|---|---|
| radiomalaysia.net (calon 2026-03-01): Aforadio (Radio 1-5), Alwaha Radio, Amal FM, Amanah FM, Anime MMusic Station, AntapFM, Atukoi FM, Aura FM, Baiduri FM, BDFM38, Best 104.FM, GAOL FM | Disemak & gagal: page/down/403/DNS/SSL/SunshineLive page/no stream. (Nota: AFO Radio English/Chinese ada dalam radioon tapi user sebelum ini tolak/tidak mahu — kekal tidak ditambah.) | **JANGAN tambah/semak semula** kecuali diminta. |
| CITYPlus FM (https://onlineradiofm.in/stations/city-plus-fm) | Laman direktori sahaja, tiada URL strim boleh main ditemui. | **JANGAN tambah**. |
| Durian FM (https://www.durianfm.com/ / https://www.cxradio.com.br/radio/durian-fm) | 403 Forbidden / tiada akses stream stabil. | **JANGAN tambah**. |
| Radio Annur / AnnurFM | Diuji sebelumnya: connection refused / tidak stabil. | **JANGAN tambah**. |
| radioon.net/my entri salah label/UGC | Nasheed FM, Suara Rakyat FM, Radio Maya, Stay.FM kongsi `https://radiorosak.radioca.st/stream` (bukan stesen berasingan dipercayai). "Pine Net"=Perindu FM (sudah ditambah sebagai Perindu FM). "Radio ROCFM"=Rentap Station (sudah ditambah). | Jangan tambah entri salah label; guna nama/strim sebenar. |
| zeno.fm Malaysia (umum) | Banyak UGC/peribadi, kualiti tidak konsisten. | Jangan tambah pukal. |
| Laman/Switcher Indonesia (dengar.hotfm.audio switcher) | HOT 93.2 Jakarta, Gen 987, Jak 101, Kis 951, Most 1058, Mustang 88 | **BUKAN Malaysia — JANGAN tambah.** |

### 5.3 Senarai "perlu pengesahan lanjut" (belum tambah)
- Saluran tematik SYOK `astro-*` (audio1.syok.my) — legit Astro MY, tapi belum diminta tambah.
- Calon radioon/komuniti lain dengan identiti lemah: LTFM (ICY generik), Wheelerz Net Radio, Cyber Station, dll. (hanya tambah jika ada bukti stesen MY sebenar + strim stabil).

## 6) Cara Cari Pengganti Bila Stesen Rosak
1. Kenal pasti stesen rosak dalam app (guna Maintenance Mode) dan catat nama/URL lama.
2. Cari dalam Seksyen 4: laman rasmi stesen/kumpulan (Astro/RTM/Audio+/Media Prima) dulu.
3. Jika RTM: semak `https://api.rtm.gov.my/api/frontend/stations` dan endpoint Streamtheworld berkaitan.
4. Jika Astro/SYOK: semak `audio1.syok.my` / kod SYOK / endpoint revma sedia ada.
5. Jika Audio+ (IKIM/Best/Cats/Rakita/KupiKupi): semak `*.audioplus.audio`.
6. Jika tiada di sumber rasmi, semak direktori (mytuner/radioonline.my/radioon) tetapi **sahkan strim sebenar + identiti + bukan token**.
7. Uji strim (HTTP status, content-type, main >10s, HLS manifest). Tolak token/expiring.
8. Kemas kini `index.html` + MD (Seksyen 2, 4, 5) dan rekod tarikh.

## 7) Nota teknikal ringkas
- HLS (.m3u8) main melalui hls.js; MP3/AAC terus pada `<audio>`.
- V2 ada Maintenance Mode (semak strim) dan panel Info/metadata.
- Metadata: 33 stesen boleh terus (HLS #EXTINF + SYOK/Audio+/RADIOROSAK CORS). 60 (asal) perlu proksi; stesen 94-101 tiada endpoint CORS disahkan.
- Mixed content: jika app dibuka via HTTPS, strim HTTP disekat browser (`Media error code 4`). 10 stesen HTTP yang masih hidup dilalukan melalui Cloudflare Worker (`cloudflare-relay.js`, `getRelayBase()`/`streamUrl()` + input "URL Relay HTTPS" dalam Maintenance Mode); URL asal kekal ditunjuk dalam panel Info & senarai rosak.
- PWA: `sw.js` **network-only** (tiada cache/app shell/offline) kerana radio memerlukan internet; kriteria install: HTTPS/localhost + manifest sah + ikon PNG 192/512 tempatan + SW berdaftar.
- Maintenance Mode ada butang **"Salin Senarai Rosak"**: menyalin semua stesen `ROSAK` (nama | URL lama | sebab) + arahan baiki pukal dalam satu blok untuk terus dipaste pada ejen/AI.

## 8) Log kemas kini
- 2026-12-25: V2 metadata dipeta (93 stesen), pembaikan Maintenance Mode (token runId), tambah smooth scroll mini-Lenis.
- 2026-12-26: Semak 8 laman (flyfm/hotfm/audio1.syok/my.com.my/radioon/zeno/tunein.sg/bfm.my). Tambah 8 stesen MY sah (MACCFM.my, KCFM Radio, Alam Seni FM, Rentak Pelangi Muzik FM, Radio Iras FM, SkyChatzFM, Perindu FM, Rentap Station). Jumlah 101. MD distruktur semula sebagai panduan kemas kini automatik.

- 2026-12-28: PWA dibaiki supaya boleh dipasang (ikon PNG tempatan 192/512/maskable, manifest disemak, `sw.js` online-only tanpa cache/offline shell, butang `Pasang App`, salinan PWA ke `V2 - tiada info`, tajuk MD dibetulkan).

- 2026-12-28 (kemas): Fail PWA dikurangkan ke 5 fail minimum; ikon 512 digabung `any maskable`; rujukan `metadata-proxy-example.js` dibuang.
- 2026-12-28 (pukal): Tambah butang "Salin Senarai Rosak" dalam Maintenance Mode + arahan kemas kini pukal (1 arahan untuk semua stesen rosak) dalam Seksyen 1.

- 2026-12-28 (pukal 10 stesen rosak): Diagnostik — 10 stesen HTTP masih hidup (HTTP 200 audio) tetapi disekat mixed content pada PWA HTTPS; diselesaikan dengan `cloudflare-relay.js` (Cloudflare Worker whitelist) + `streamUrl()` + input "URL Relay HTTPS" dalam Maintenance Mode (kedua-dua V2). Langkawi FM betul-betul 404/dihentikan RTM → dikeluarkan daripada senarai (101 → 100 stesen) & direkod dalam Seksyen 5.1. V1: entri Langkawi FM dibuang.
- 2026-12-29: Worker `radio-my-relay` **dideploy & aktif** di `https://radio-my-relay.zahiruddin.workers.dev`; URL ini ditetapkan kekal dalam `HTTPS_RELAY_BASE` (kedua-dua V2) supaya semua peranti terus main tanpa setup manual. Nota teknikal: Cloudflare Workers menolak fetch ke IP mentah (`167.114.131.90` → 403/502), jadi 3 kunci (`3g`, `iras`, `perindu`) dalam worker guna hostname `ip90.ip-167-114-131.net` (URL asal dalam `index.html` tidak berubah). Semua 10 kunci disahkan HTTP 200 audio + CORS `*`, kunci lain 404.
- 2026-12-29 (dokumentasi): Seksyen 2 kini ada lajur **`Relay HTTPS`** menandakan tepat 10 stesen yang melalui relay (`✅ <kunci>`), 90 lagi `—`; peraturan tetap ditambah dalam Seksyen 1 supaya lajur ini, jadual/`STREAMS`, dan `RELAY_KEY` **sentiasa diselaraskan** pada setiap tambahan/pembaikan/pembuangan stesen.
- 2026-12-29 (carian Langkawi FM): semakan menyeluruh portal RTM, Radio Browser, dRadio, radioko, Zeno, Onlineradiobox, Streema, liveonlinefm, GitHub playlist & API alternatif — **tiada URL stabil bukan-token baharu**; semua laluan masih ke mount `LANGKAWI*` yang 404/403. Rekod Seksyen 5.1 dikemas kini; app kekal 100 stesen.
- 2026-12-29 (smooth scroll): Mini-Lenis diselaraskan ketat pada spesifikasi — JS wheel smoothing (LERP 0.1, rAF eksponen, clamp + `next === target` → `return` tanpa `preventDefault` di sempadan), anchor same-page, sync scroll native (`> 2px` ambil alih), `data-lenis-prevent*`, lock `overflow: hidden`, guard `prefers-reduced-motion`, `html { scroll-behavior: auto }` bila aktif; keyboard/scrollbar/touch/trackpad kekal native. Butang toggle & override sementara dibuang; kedua-dua V2 disinkronkan.
- 2026-12-29 (smooth scroll gaya kalendar): enjin ditukar **sama persis** dengan `smoothEngine` `kalendar-2027 V4 - design mercury` — `preventDefault()` tanpa pass-through di sempadan, `target = clamp((running ? target : actual()) + dy)`, `dt` tanpa had atas, henti pada `Math.round(animated) === Math.round(target)`, `scroll` sync hanya bila `!running`, `resize` clamp, tiada kelas `lenis*`/`data-lenis-prevent*`/takeover `> 2px`, tambah `smoothScrollTo`, `targetScrollTop` (`scroll-margin-top`), `smoothBehavior`, anchor `history.replaceState`. Kedua-dua V2 disinkronkan.