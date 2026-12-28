function validasiMahasiswa(form) {
  const errors = {};
  const nama = (form.nama ?? '').trim();
  const nim = (form.nim ?? '').trim();
  const prodi = (form.prodi ?? '').trim();

  if (nama.length < 2 || nama.length > 100) {
    errors.nama = 'Nama harus 2 sampai 100 huruf.';
  }
  if (!/^[A-Za-z0-9/-]{3,20}$/.test(nim)) {
    errors.nim = 'NIM harus 3 sampai 20 huruf atau angka, tanpa spasi.';
  }
  if (prodi.length < 2 || prodi.length > 100) {
    errors.prodi = 'Program studi harus 2 sampai 100 huruf.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

function filterMahasiswa(daftar, kataKunci) {
  const daftarKata = (kataKunci ?? '').toLowerCase().split(/\s+/).filter(Boolean);
  return daftar.filter((m) => {
    const teks = `${m.nama} ${m.nim} ${m.prodi}`.toLowerCase();
    return daftarKata.every((kata) => teks.includes(kata));
  });
}

function normalisasiDraf(respons) {
  const isi = respons?.draft ?? respons?.data ?? respons ?? {};
  const teks = (nilai) => (nilai == null ? '' : String(nilai).trim());
  return {
    nama: teks(isi.nama ?? isi.name),
    nim: teks(isi.nim),
    prodi: teks(isi.prodi ?? isi.jurusan ?? isi.major),
  };
}

function debounce(fn, jeda) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), jeda);
  };
}

if (typeof module !== 'undefined') {
  module.exports = { validasiMahasiswa, filterMahasiswa, normalisasiDraf, debounce };
}
