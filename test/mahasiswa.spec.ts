const {
  validasiMahasiswa,
  filterMahasiswa,
  normalisasiDraf,
} = require('../public/js/mahasiswa.js');

describe('validasiMahasiswa', () => {
  it('menerima isian yang lengkap dan benar', () => {
    const form = {
      nama: 'Andi Pratama',
      nim: '103022400500',
      prodi: 'Informatika',
    };

    const hasil = validasiMahasiswa(form);

    expect(hasil).toEqual({ valid: true, errors: {} });
  });

  it('menolak nama yang isinya cuma spasi', () => {
    const form = { nama: '    ', nim: '103022400500', prodi: 'Informatika' };

    const hasil = validasiMahasiswa(form);

    expect(hasil.valid).toBe(false);
    expect(Object.keys(hasil.errors)).toEqual(['nama']);
  });

  it.each(['12', '1030 2240', '<script>', '1'.repeat(21)])(
    'menolak NIM tidak valid: %s',
    (nim) => {
      const form = { nama: 'Andi Pratama', nim, prodi: 'Informatika' };

      const hasil = validasiMahasiswa(form);

      expect(Object.keys(hasil.errors)).toEqual(['nim']);
    },
  );

  it('melaporkan semua kolom sekaligus saat form kosong', () => {
    const form = {};

    const hasil = validasiMahasiswa(form);

    expect(Object.keys(hasil.errors)).toEqual(['nama', 'nim', 'prodi']);
  });
});

describe('filterMahasiswa', () => {
  const daftar = [
    { id: 1, nama: 'Andi Pratama', nim: '103022400500', prodi: 'Informatika' },
    {
      id: 2,
      nama: 'Budi Lestari',
      nim: '103022400501',
      prodi: 'Sistem Informasi',
    },
    {
      id: 3,
      nama: 'Andi Wijaya',
      nim: '103022400502',
      prodi: 'Sistem Informasi',
    },
  ];
  const idDari = (hasil: { id: number }[]) => hasil.map((m) => m.id);

  it('mencocokkan semua kata tanpa membedakan huruf besar', () => {
    const kata = 'ANDI sistem';

    const hasil = filterMahasiswa(daftar, kata);

    expect(idDari(hasil)).toEqual([3]);
  });

  it('mencari berdasarkan potongan NIM', () => {
    const kata = '0501';

    const hasil = filterMahasiswa(daftar, kata);

    expect(idDari(hasil)).toEqual([2]);
  });

  it('mengembalikan semua data jika kata kunci cuma spasi', () => {
    const kata = '   ';

    const hasil = filterMahasiswa(daftar, kata);

    expect(idDari(hasil)).toEqual([1, 2, 3]);
  });

  it('mengembalikan array kosong jika tidak ada yang cocok', () => {
    const kata = 'kedokteran';

    const hasil = filterMahasiswa(daftar, kata);

    expect(hasil).toEqual([]);
  });
});

describe('normalisasiDraf', () => {
  it('membaca respons yang dibungkus "data"', () => {
    const respons = {
      message: 'Draft data mahasiswa berhasil dibuat',
      data: { nama: ' Andi ', nim: '103022400500', prodi: 'Informatika' },
    };

    const hasil = normalisasiDraf(respons);

    expect(hasil).toEqual({
      nama: 'Andi',
      nim: '103022400500',
      prodi: 'Informatika',
    });
  });

  it('mengenali nama kolom lain dan NIM berupa angka', () => {
    const respons = {
      draft: { name: 'Budi', nim: 103022400501, jurusan: 'Informatika' },
    };

    const hasil = normalisasiDraf(respons);

    expect(hasil).toEqual({
      nama: 'Budi',
      nim: '103022400501',
      prodi: 'Informatika',
    });
  });

  it.each([null, undefined, {}, { data: { nama: null } }])(
    'mengisi teks kosong jika datanya tidak ada: %j',
    (respons) => {
      const kosong = { nama: '', nim: '', prodi: '' };

      const hasil = normalisasiDraf(respons);

      expect(hasil).toEqual(kosong);
    },
  );
});
