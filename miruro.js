/* Bundled fflate decompression code:
MIT License

Copyright (c) 2026 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.*/
var MiruroDub = (() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res, err2) => function __init() {
    if (err2) throw err2[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err2 = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };

  // node_modules/fflate/esm/browser.js
  function gunzipSync(data, opts) {
    var st = gzs(data), sc = data.length - st - 8, su = gzl(data);
    if (sc < 0 || su > sc * 1032)
      err(6, "invalid gzip data");
    return inflt(data.subarray(st, -8), { i: 2 }, opts && opts.out || new u8(su), opts && opts.dictionary);
  }
  var u8, u16, i32, fleb, fdeb, clim, freb, _a, fl, revfl, _b, fd, revfd, rev, x, i, hMap, flt, i, i, i, i, fdt, i, flrm, fdrm, max, bits, bits16, shft, slc, ec, err, inflt, et, gzs, gzl, td, tds;
  var init_browser = __esm({
    "node_modules/fflate/esm/browser.js"() {
      u8 = Uint8Array;
      u16 = Uint16Array;
      i32 = Int32Array;
      fleb = new u8([
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        1,
        1,
        1,
        2,
        2,
        2,
        2,
        3,
        3,
        3,
        3,
        4,
        4,
        4,
        4,
        5,
        5,
        5,
        5,
        0,
        /* unused */
        0,
        0,
        /* impossible */
        0
      ]);
      fdeb = new u8([
        0,
        0,
        0,
        0,
        1,
        1,
        2,
        2,
        3,
        3,
        4,
        4,
        5,
        5,
        6,
        6,
        7,
        7,
        8,
        8,
        9,
        9,
        10,
        10,
        11,
        11,
        12,
        12,
        13,
        13,
        /* unused */
        0,
        0
      ]);
      clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
      freb = function(eb, start) {
        var b = new u16(31);
        for (var i2 = 0; i2 < 31; ++i2) {
          b[i2] = start += 1 << eb[i2 - 1];
        }
        var r = new i32(b[30]);
        for (var i2 = 1; i2 < 30; ++i2) {
          for (var j = b[i2]; j < b[i2 + 1]; ++j) {
            r[j] = j - b[i2] << 5 | i2;
          }
        }
        return { b, r };
      };
      _a = freb(fleb, 2);
      fl = _a.b;
      revfl = _a.r;
      fl[28] = 258, revfl[258] = 28;
      _b = freb(fdeb, 0);
      fd = _b.b;
      revfd = _b.r;
      rev = new u16(32768);
      for (i = 0; i < 32768; ++i) {
        x = (i & 43690) >> 1 | (i & 21845) << 1;
        x = (x & 52428) >> 2 | (x & 13107) << 2;
        x = (x & 61680) >> 4 | (x & 3855) << 4;
        rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
      }
      hMap = (function(cd, mb, r) {
        var s = cd.length;
        var i2 = 0;
        var l = new u16(mb);
        for (; i2 < s; ++i2) {
          if (cd[i2])
            ++l[cd[i2] - 1];
        }
        var le = new u16(mb);
        for (i2 = 1; i2 < mb; ++i2) {
          le[i2] = le[i2 - 1] + l[i2 - 1] << 1;
        }
        var co;
        if (r) {
          co = new u16(1 << mb);
          var rvb = 15 - mb;
          for (i2 = 0; i2 < s; ++i2) {
            if (cd[i2]) {
              var sv = i2 << 4 | cd[i2];
              var r_1 = mb - cd[i2];
              var v = le[cd[i2] - 1]++ << r_1;
              for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
                co[rev[v] >> rvb] = sv;
              }
            }
          }
        } else {
          co = new u16(s);
          for (i2 = 0; i2 < s; ++i2) {
            if (cd[i2]) {
              co[i2] = rev[le[cd[i2] - 1]++] >> 15 - cd[i2];
            }
          }
        }
        return co;
      });
      flt = new u8(288);
      for (i = 0; i < 144; ++i)
        flt[i] = 8;
      for (i = 144; i < 256; ++i)
        flt[i] = 9;
      for (i = 256; i < 280; ++i)
        flt[i] = 7;
      for (i = 280; i < 288; ++i)
        flt[i] = 8;
      fdt = new u8(32);
      for (i = 0; i < 32; ++i)
        fdt[i] = 5;
      flrm = /* @__PURE__ */ hMap(flt, 9, 1);
      fdrm = /* @__PURE__ */ hMap(fdt, 5, 1);
      max = function(a) {
        var m = a[0];
        for (var i2 = 1; i2 < a.length; ++i2) {
          if (a[i2] > m)
            m = a[i2];
        }
        return m;
      };
      bits = function(d, p, m) {
        var o = p / 8 | 0;
        return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
      };
      bits16 = function(d, p) {
        var o = p / 8 | 0;
        return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
      };
      shft = function(p) {
        return (p + 7) / 8 | 0;
      };
      slc = function(v, s, e) {
        if (s == null || s < 0)
          s = 0;
        if (e == null || e > v.length)
          e = v.length;
        return new u8(v.subarray(s, e));
      };
      ec = [
        "unexpected EOF",
        "invalid block type",
        "invalid length/literal",
        "invalid distance",
        "stream finished",
        "no stream handler",
        ,
        // determined by compression function
        "no callback",
        "invalid UTF-8 data",
        "invalid extra field",
        "date not in range 1980-2099",
        "filename too long",
        "stream finishing",
        "invalid zip data",
        // determined by unknown compression method
        "comment too long"
      ];
      err = function(ind, msg, nt) {
        var e = new Error(msg || ec[ind]);
        e.code = ind;
        if (Error.captureStackTrace)
          Error.captureStackTrace(e, err);
        if (!nt)
          throw e;
        return e;
      };
      inflt = function(dat, st, buf, dict) {
        var sl = dat.length, dl = dict ? dict.length : 0, tbts = sl * 8;
        var noBuf = !buf, fst = st.i;
        var resize = noBuf || fst != 2;
        var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
        if (!sl || final && !lm)
          return noBuf ? new u8(0) : buf.subarray(0, st.b || 0);
        if (noBuf)
          buf = new u8(sl * 3);
        var cbuf = function(l2) {
          var bl = buf.length;
          if (l2 > bl) {
            var nbuf = new u8(Math.max(bl * 2, l2));
            nbuf.set(buf);
            buf = nbuf;
          }
        };
        do {
          if (!lm) {
            final = bits(dat, pos, 1);
            var type = bits(dat, pos + 1, 3);
            pos += 3;
            if (!type) {
              var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
              if (t > sl) {
                if (fst)
                  err(0);
                break;
              }
              if (resize)
                cbuf(bt + l);
              buf.set(dat.subarray(s, Math.min(t, s + buf.length - bt)), bt);
              st.b = bt += l, st.p = pos = t * 8, st.f = final;
              continue;
            } else if (type == 1)
              lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
            else if (type == 2) {
              var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
              var tl = hLit + bits(dat, pos + 5, 31) + 1;
              pos += 14;
              var ldt = new u8(tl);
              var clt = new u8(19);
              for (var i2 = 0; i2 < hcLen; ++i2) {
                clt[clim[i2]] = bits(dat, pos + i2 * 3, 7);
              }
              pos += hcLen * 3;
              var clb = max(clt), clbmsk = (1 << clb) - 1;
              var clm = hMap(clt, clb, 1);
              for (var i2 = 0; i2 < tl; ) {
                var r = clm[bits(dat, pos, clbmsk)];
                pos += r & 15;
                var s = r >> 4;
                if (s < 16) {
                  ldt[i2++] = s;
                } else {
                  var c = 0, n = 0;
                  if (s == 16)
                    n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i2 - 1];
                  else if (s == 17)
                    n = 3 + bits(dat, pos, 7), pos += 3;
                  else if (s == 18)
                    n = 11 + bits(dat, pos, 127), pos += 7;
                  while (n--)
                    ldt[i2++] = c;
                }
              }
              var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
              lbt = max(lt);
              dbt = max(dt);
              lm = hMap(lt, lbt, 1);
              dm = hMap(dt, dbt, 1);
            } else
              err(1);
            if (pos > tbts) {
              if (fst)
                err(0);
              break;
            }
          }
          if (resize)
            cbuf(bt + 131072);
          var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
          var lpos = pos;
          for (; ; lpos = pos) {
            var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
            pos += c & 15;
            if (pos > tbts) {
              if (fst)
                err(0);
              break;
            }
            if (!c)
              err(2);
            if (sym < 256)
              buf[bt++] = sym;
            else if (sym == 256) {
              lpos = pos, lm = null;
              break;
            } else {
              var add = sym - 254;
              if (sym > 264) {
                var i2 = sym - 257, b = fleb[i2];
                add = bits(dat, pos, (1 << b) - 1) + fl[i2];
                pos += b;
              }
              var d = dm[bits16(dat, pos) & dms], dsym = d >> 4;
              if (!d)
                err(3);
              pos += d & 15;
              var dt = fd[dsym];
              if (dsym > 3) {
                var b = fdeb[dsym];
                dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
              }
              if (pos > tbts) {
                if (fst)
                  err(0);
                break;
              }
              if (resize)
                cbuf(bt + 131072);
              var end = bt + add;
              if (bt < dt) {
                var shift = dl - dt, dend = Math.min(dt, end);
                if (shift + bt < 0)
                  err(3);
                for (; bt < dend; ++bt)
                  buf[bt] = dict[shift + bt];
              }
              for (; bt < end; ++bt)
                buf[bt] = buf[bt - dt];
            }
          }
          st.l = lm, st.p = lpos, st.b = bt, st.f = final;
          if (lm)
            final = 1, st.m = lbt, st.d = dm, st.n = dbt;
        } while (!final && (resize || bt < buf.length));
        return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
      };
      et = /* @__PURE__ */ new u8(0);
      gzs = function(d) {
        if (d[0] != 31 || d[1] != 139 || d[2] != 8)
          err(6, "invalid gzip data");
        var flg = d[3];
        var st = 10;
        if (flg & 4)
          st += (d[10] | d[11] << 8) + 2;
        for (var zs = (flg >> 3 & 1) + (flg >> 4 & 1); zs > 0; zs -= !d[st++])
          ;
        return st + (flg & 2);
      };
      gzl = function(d) {
        var l = d.length;
        return (d[l - 4] | d[l - 3] << 8 | d[l - 2] << 16 | d[l - 1] << 24) >>> 0;
      };
      td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
      tds = 0;
      try {
        td.decode(et, { stream: true });
        tds = 1;
      } catch (e) {
      }
    }
  });

  // src.js
  var require_src = __commonJS({
    "src.js"(exports, module) {
      init_browser();
      var site = "https://www.miruro.tv";
      var abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
      function encode(s) {
        const bytes = encodeURIComponent(s).replace(/%([a-f0-9]{2})/ig, (_, x2) => String.fromCharCode(parseInt(x2, 16)));
        let out = "", v = 0, n = 0;
        for (let i2 = 0; i2 < bytes.length; i2++) {
          v = v << 8 | bytes.charCodeAt(i2);
          n += 8;
          while (n >= 6) {
            n -= 6;
            out += abc[v >>> n & 63];
          }
        }
        return n ? out + abc[v << 6 - n & 63] : out;
      }
      function decode(s) {
        s = s.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
        let a = new Uint8Array(Math.floor(s.length * 6 / 8)), v = 0, n = 0, j = 0;
        for (let i2 = 0; i2 < s.length; i2++) {
          let x2 = abc.indexOf(s[i2]);
          if (x2 < 0) throw Error("invalid payload");
          v = v << 6 | x2;
          n += 6;
          if (n >= 8) {
            n -= 8;
            a[j++] = v >>> n & 255;
          }
        }
        return a;
      }
      function utf(a) {
        let s = "";
        for (let i2 = 0; i2 < a.length; i2++) s += "%" + (256 + a[i2]).toString(16).slice(1);
        return decodeURIComponent(s);
      }
      async function read(url, headers) {
        let timer;
        try {
          return await Promise.race([(async () => {
            const r = await fetch(url, { headers });
            if (r.status >= 400) throw Error((url.startsWith(site) ? "Miruro" : "AniZip") + " HTTP " + r.status);
            return (await r.text()).trim();
          })(), new Promise((_, reject) => {
            timer = setTimeout(() => reject(Error("timeout")), 8e3);
          })]);
        } finally {
          clearTimeout(timer);
        }
      }
      async function pipe(path, query) {
        const payload = encode(JSON.stringify({ path, method: "GET", query, body: null, version: "0.1.0" }));
        const s = await read(site + "/api/secure/pipe?e=" + payload, { Referer: site + "/" });
        if (s[0] === "<" || s.length > 4e6) throw Error("Unexpected response");
        let obj;
        if (s[0] === "{") obj = JSON.parse(s);
        else {
          const a = decode(s.replace(/^"|"$/g, ""));
          const size = a.length >= 4 ? new DataView(a.buffer).getUint32(a.length - 4, true) : 0;
          if (!size || size > 8e6) throw Error("Unexpected size");
          obj = JSON.parse(utf(gunzipSync(a, { out: new Uint8Array(size) })));
        }
        return obj.data || obj;
      }
      function wrong(x2) {
        return ["category", "lang", "language", "audio", "type"].some((k) => /^(sub|subbed|japanese|ja|jp|jpn|raw|multi|dual)$/i.test(String(x2[k] || "").trim())) || ["lang", "language", "audio"].some((k) => typeof x2[k] === "string" && x2[k] && !/^(eng|en|en-US|english|dub|english dub|dubbed)$/i.test(x2[k].trim()));
      }
      async function getStreams(tmdbId, mediaType, season, episode) {
        try {
          mediaType = String(mediaType).toLowerCase();
          if (mediaType === "series") mediaType = "tv";
          tmdbId = String(tmdbId).replace(/^tmdb[:/]/, "").split(":")[0];
          const movie = mediaType === "movie";
          if (!/^\d+$/.test(String(tmdbId)) || !movie && mediaType !== "tv") return [];
          let map = JSON.parse(await read("https://api.ani.zip/mappings?themoviedb_id=" + tmdbId, {}));
          const m = map.mappings || {};
          let anilistId = Number(m.anilist_id);
          if (!anilistId || String(m.themoviedb_id) !== String(tmdbId) || movie !== /^movie$/i.test(m.type)) return [];
          let number = 1;
          if (!movie) {
            const eps = map.episodes || {};
            const key = Object.keys(eps).find((k) => /^\d+$/.test(k) && +eps[k].seasonNumber === +(season || 1) && +eps[k].episodeNumber === +episode);
            const n = Number(episode), sn = Number(season == null ? 1 : season);
            if (!Number.isInteger(n) || n < 1 || !Number.isInteger(sn) || sn < 1) return [];
            const sequel = { "1429:2": 20958, "95479:2": 145064, "85937:2": 129874, "85937:3": 142329, "85937:4": 145139, "85937:5": 166240 }[tmdbId + ":" + sn];
            if (sequel) {
              anilistId = sequel;
              number = n;
            } else if (key) number = +key;
            else if (sn === 1 && eps[n] && eps[n].seasonNumber == null && Number(eps[n].episode || n) === n) number = n;
            else {
              console.log("Miruro Dub: no episode mapping");
              return [];
            }
          }
          const payload = await pipe("episodes", { anilistId });
          const providers = payload.providers || {};
          if (!Object.keys(providers).length) {
            console.log("Miruro Dub: no providers in response");
            return [];
          }
          const refs = [];
          for (const provider of Object.keys(providers)) {
            const ep = (providers[provider] || {}).episodes || {};
            if (!Array.isArray(ep.dub)) continue;
            const row = ep.dub.find((x2) => x2 && +x2.number === number && x2.id && !wrong(x2));
            if (row) refs.push({ provider, id: String(row.id) });
          }
          if (!refs.length) console.log("Miruro Dub: no dub for episode " + number);
          const groups = await Promise.all(refs.slice(0, 5).map(async ({ provider, id }) => {
            try {
              let episodeId = encode(id);
              try {
                if (utf(decode(id)).includes(":")) episodeId = id;
              } catch (_) {
              }
              const data = await pipe("sources", { episodeId, provider, category: "dub", anilistId });
              if (wrong(data)) return [];
              let rows = data.sources || data.source || data;
              if (!Array.isArray(rows)) rows = [rows];
              const results = [];
              for (const x2 of rows) {
                if (!x2 || wrong(x2)) continue;
                const url = typeof x2 === "string" ? x2 : x2.file || x2.url;
                if (typeof url !== "string" || !/^https:\/\/[^/\s]+\/[^\s]*\.(m3u8|mp4)([?#]|$)/i.test(url) || /(?:^|[\/_?&=.-])(sub|subbed|jpn|japanese|dual)(?=[\/_?&=.-]|$)/i.test(url)) continue;
                const quality = (String(x2.quality || x2.label || url).match(/(?:2160|1080|720|480|360)p/i) || ["Auto"])[0];
                results.push({ name: "Miruro Dub", title: "English Dub \u2022 " + provider + " \u2022 " + quality, url, quality, headers: { Referer: site + "/", Origin: site } });
              }
              return results;
            } catch (err2) {
              console.log("Miruro Dub sources: " + err2.message);
              return [];
            }
          }));
          const flat = [].concat(...groups);
          return flat.filter((x2, i2) => flat.findIndex((y) => y.url === x2.url) === i2);
        } catch (e) {
          console.log("Miruro Dub: " + e.message);
          return [];
        }
      }
      module.exports = { getStreams };
    }
  });
  return require_src();
})();
module.exports = MiruroDub;
