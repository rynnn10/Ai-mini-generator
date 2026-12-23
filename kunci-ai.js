// Kunci Gemini milik pengunjung sendiri: disimpan di browser ini saja, tidak pernah ditulis di kode situs.
// Pakai: const apiKey = await kunciAI();  // "" bila pengunjung melewati
(function () {
  "use strict";
  const NAMA = "gemini_key";
  const baca = () => { try { return localStorage.getItem(NAMA) || ""; } catch (e) { return ""; } };
  const tulis = (v) => { try { v ? localStorage.setItem(NAMA, v) : localStorage.removeItem(NAMA); } catch (e) {} };
  let dilewati = false; // tidak bertanya berulang dalam satu kunjungan
  let menunggu = null;

  const buat = (tag, gaya, teks) => {
    const e = document.createElement(tag);
    e.style.cssText = gaya;
    if (teks) e.textContent = teks;
    return e;
  };
  const TOMBOL = "padding:.55rem .9rem;border-radius:.6rem;border:1px solid #475569;background:#334155;color:#fff;cursor:pointer;font:inherit";

  function tanya() {
    if (menunggu) return menunggu;
    menunggu = new Promise((selesai) => {
      const d = buat("dialog", "max-width:22rem;width:calc(100% - 2rem);border:1px solid #475569;border-radius:1rem;padding:1.1rem;background:#0f172a;color:#e2e8f0;font:14px/1.5 system-ui,sans-serif;text-align:left");
      const isi = buat("input", "width:100%;box-sizing:border-box;margin:.6rem 0;padding:.6rem;border-radius:.6rem;border:1px solid #475569;background:#020617;color:#fff;font:inherit");
      isi.type = "password";
      isi.autocomplete = "off";
      isi.placeholder = baca() ? "Kunci sudah tersimpan (isi untuk mengganti)" : "Tempel kunci Gemini";
      isi.setAttribute("aria-label", "Kunci Gemini");
      const tautan = buat("a", "color:#93c5fd", "Buat kunci gratis di Google AI Studio");
      tautan.href = "https://aistudio.google.com/app/apikey";
      tautan.target = "_blank";
      tautan.rel = "noopener";
      const baris = buat("div", "display:flex;gap:.5rem;justify-content:flex-end;flex-wrap:wrap;margin-top:.9rem");
      const tutup = (lewati) => {
        dilewati = lewati;
        d.close();
        d.remove();
        menunggu = null;
        selesai(baca());
      };
      const simpan = buat("button", TOMBOL + ";background:#2563eb;border-color:#2563eb", "Simpan");
      simpan.onclick = () => { if (isi.value.trim()) tulis(isi.value.trim()); tutup(!baca()); };
      const lewat = buat("button", TOMBOL, "Lewati");
      lewat.onclick = () => tutup(!baca());
      if (baca()) {
        const hapus = buat("button", TOMBOL + ";background:#7f1d1d;border-color:#ef4444", "Hapus kunci");
        hapus.onclick = () => { tulis(""); tutup(true); };
        baris.append(hapus);
      }
      baris.append(lewat, simpan);
      d.append(
        buat("h2", "margin:0 0 .4rem;font-size:1.05rem", "Kunci AI milikmu"),
        buat("p", "margin:0", "Fitur AI memakai kunci Gemini milikmu sendiri. Kunci disimpan di browser ini saja dan dikirim hanya ke Google."),
        isi, tautan, baris);
      d.addEventListener("cancel", (e) => { e.preventDefault(); tutup(!baca()); });
      document.body.append(d);
      d.showModal();
    });
    return menunggu;
  }

  // tombol kecil untuk mengganti atau menghapus kunci, muncul sesudah fitur AI dipakai
  function pasangTombol() {
    if (document.getElementById("tombol-kunci-ai")) return;
    const b = buat("button", "position:fixed;left:.6rem;bottom:.6rem;z-index:2147483000;" + TOMBOL + ";font-size:12px;opacity:.85", "Kunci AI");
    b.id = "tombol-kunci-ai";
    b.type = "button";
    b.onclick = (e) => { e.stopPropagation(); tanya(); };
    document.body.append(b);
  }

  window.kunciAI = function () {
    pasangTombol();
    const ada = baca();
    return ada || dilewati ? Promise.resolve(ada) : tanya();
  };
})();
