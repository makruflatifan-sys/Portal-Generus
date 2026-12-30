// Data jadwal bulanan 29 Karakter Luhur (sesuaikan isi tiap bulan dengan katalog Anda)
const JADWAL_KARAKTER_BULANAN = {
  "JANUARI": {
    tema: "1. TRI SUKSES",
    item: ["Alim-Faqih", "Akhlaqul Karimah"]
  },
  // ... isi Februari, Maret, April ...
  "MEI": {
    tema: "TRI SUKSES",
    item: ["Akhlakul Karimah", "Mandiri"]
  },
  // ... isi Juni s/d Desember ...
};

function renderChecklistKarakter(bulanAktif) {
  const data = JADWAL_KARAKTER_BULANAN[bulanAktif.toUpperCase()];
  if (!data) return;

  // Update label tema (badge hijau muda)
  document.getElementById("badge-bulan-karakter").textContent =
    `TERPISAH DARI MATERI 2 • ${bulanAktif.toUpperCase()}`;
  document.getElementById("tema-karakter").textContent = data.tema;
  document.getElementById("subtema-karakter").textContent = data.item.join(" & ");

  // Render ulang checkbox hanya sesuai item bulan aktif
  const container = document.getElementById("list-checkbox-karakter");
  container.innerHTML = data.item
    .map(
      (nama, i) => `
      <label class="checkbox-card">
        <input type="checkbox" name="karakter_29" value="${nama}" />
        <span>${i + 1}. ${nama}</span>
      </label>
    `
    )
    .join("");
}