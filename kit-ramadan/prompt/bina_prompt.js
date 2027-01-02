// Jana kandungan.json, prompt-gpt.md dan prompt-gpt.html : node bina_prompt.js
const fs=require('fs'),path=require('path'),R=f=>path.join(__dirname,f),D=JSON.parse(fs.readFileSync(R('../data.json'))),Z=fs.readFileSync(R('../app/zon.js'),'utf8'),K=fs.readFileSync(R('../app/kampung.js'),'utf8'),A=fs.readFileSync(R('../app/aksi.js'),'utf8');
const ambil=(s,n)=>new Function('return '+s.match(new RegExp('const '+n+'=(\\[.*?\\]|\\{.*?\\});\\n','s'))[1])();
const kmp=[...K.matchAll(/^ (\w+):\['([^']+)',(\d+)/gm)].map(m=>({id:m[1],nama:m[2],harga:+m[3]}));
const kand={
 minggu:D.minggu,checklist:D.semak.map(([id,nama])=>({id,nama})),
 hari:D.hari.map((h,i)=>({hari:i+1,tajuk:h[0],ilmu:h[1],kuiz:{soalan:D.kuiz[i][0],betul:D.kuiz[i][1],salah:D.kuiz[i].slice(2)},misiKebaikan:h[2],gameHarian:h[3],hafalan:{tajuk:D.hafal[i][0],arab:D.hafal[i][1],rumi:D.hafal[i][2],maksud:D.hafal[i][3]},kataArab:D.kata[i].map(([arab,rumi,melayu,english])=>({arab,rumi,melayu,english})),kisah:{tajuk:D.kisah[i][0],babak:D.kisah[i][1].map(([petunjukGambar,teks])=>({petunjukGambar,teks})),pengajaran:D.kisah[i][2],kuiz:{soalan:D.kisah[i][3],betul:D.kisah[i][4],salah:D.kisah[i].slice(5)}},aktiviti:{tajuk:D.aktiviti[i][0],langkah:D.aktiviti[i].slice(1)},soalanDiari:D.jurnal[i]})),
 game:{kodRahsia:ambil(Z,'FRASA'),cariKata:ambil(Z,'KATAC'),susunLangkah:ambil(Z,'SUSUN').map(([tajuk,urutan])=>({tajuk,urutan})),ejaJawi:ambil(Z,'JAWI').map(([rumi,jawi])=>({rumi,jawi})),kumpulanKata:ambil(A,'PK')},kampung:kmp};
fs.writeFileSync(R('kandungan.json'),JSON.stringify(kand,null,1));

const GAYA=`GAYA (sama untuk semua gambar):
Kartun 3D separa realistik seperti filem animasi moden untuk kanak-kanak. Mata besar berkilat, senyuman ceria, kulit lembut, rambut terperinci, warna terang dan tepu, cahaya hangat sinematik, tekstur kemas. Suasana kampung Malaysia pada bulan Ramadan. Reka bentuk asal: jangan tiru watak, logo atau studio yang wujud. Jangan letak tulisan dalam gambar.`;
const P=[
['gambar','1. Watak utama','Hantar dahulu. Simpan gambar yang kau suka dan lampirkan semula dalam setiap prompt gambar selepas ini, supaya muka watak kekal sama.',
`Jana satu helaian rujukan watak (character sheet) untuk aplikasi kanak-kanak Ramadan.

${GAYA}

WATAK:
1. ADAM, lelaki, 9 tahun, orang Melayu. Songkok hitam, baju Melayu hijau zamrud dengan butang emas, rambut hitam.
2. SOFEA, perempuan, 9 tahun, orang Melayu. Tudung ungu lembut menutup rambut dan dada, baju kurung merah jambu-oren berbunga kecil, lengan panjang.
3. OYEN, anak kucing oren gebu, perut krim, mata hijau, kolar merah dengan loceng emas.
4. TOK WAN, datuk 65 tahun yang peramah. Kopiah putih, janggut putih pendek, baju Melayu krem, kain pelikat.

Tunjukkan setiap watak seluruh badan dari hadapan, berdiri sebelah-menyebelah, latar putih bersih. Nisbah 3:2.`],
['gambar','2. Pose untuk animasi','Ulang prompt ini untuk SOFEA, OYEN dan TOK WAN. Tukar nama watak sahaja.',
`Guna gambar rujukan yang saya lampirkan. Kekalkan muka, pakaian dan warna ADAM dengan tepat.

${GAYA}

Jana ADAM dalam 6 pose berasingan. Satu gambar PNG bagi setiap pose, latar lutsinar, seluruh badan, saiz watak dan kedudukan kaki yang sama supaya boleh ditukar ganti sebagai animasi:
1. adam-senyum: berdiri tenang dan tersenyum
2. adam-kelip: sama seperti pose 1 tetapi mata terpejam
3. adam-lambai: melambai tangan kanan
4. adam-lompat: melompat gembira, kedua-dua tangan ke atas
5. adam-fikir: tangan di dagu, memandang ke atas
6. adam-doa: duduk bersila, menadah tangan

Jana satu demi satu. Mulakan dengan pose 1 dan tunggu saya kata "seterusnya".`],
['gambar','3. Latar belakang','Hasilkan 7 latar.',
`${GAYA}

Jana latar belakang aplikasi tanpa orang. Format menegak 9:16. Biarkan bahagian atas lapang untuk tajuk dan bahagian bawah kosong untuk butang. Jana satu demi satu dan tunggu saya kata "seterusnya":
1. latar-senja: KAMPUNG SENJA. Rumah kayu Melayu, pokok kelapa, masjid di kejauhan, langit ungu dan oren
2. latar-zamrud: LEMBAH ZAMRUD. Gunung, hutan hijau, sungai, kabus lembut, kelip-kelip
3. latar-bazar: BAZAR PELITA. Gerai bazar Ramadan berwarna-warni, pelita tergantung, langit merah senja
4. latar-bintang: MALAM BINTANG. Masjid besar, langit malam penuh bintang, cahaya lembut
5. latar-kampung: tapak kampung kosong dengan padang rumput, jalan tanah dan tepi sungai, dilihat dari atas sedikit, waktu siang
6. latar-kampung-malam: tapak yang sama pada waktu malam
7. latar-arena: arena permainan ceria dengan langit ungu, bahagian tengah kosong`],
['gambar','4. Barang permainan dan kampung','Minta 4 hingga 6 objek sekali jana supaya kualiti kekal tinggi.',
`${GAYA}

Jana setiap objek berikut sebagai PNG berasingan, latar lutsinar, objek di tengah, sudut cahaya yang sama. Mulakan dengan kumpulan A dan tunggu saya kata "seterusnya" sebelum kumpulan berikutnya.

A. GANJARAN: kunci-tutup (mangga emas), kunci-buka, peti-tutup (peti harta kayu Tok Wan), peti-buka (bercahaya dengan syiling emas), bintang, lencana
B. JUADAH: kurma, air sirap, tembikai, bubur lambuk, ketupat, roti
C. BUAH UNTUK DIPOTONG: tembikai, oren, strawberi, epal hijau, dan versi terbelah dua bagi setiap satu
D. RAKSASA COMEL (lucu, tidak menakutkan): raksasa-malas (biru, mengantuk), raksasa-marah (merah, berasap), raksasa-tamak (hijau, perut besar), raksasa-bohong (ungu, hidung panjang), dan setiap satu dalam keadaan pening selepas kalah
E. ALAT GAME: bakul rotan, sarung tinju merah, pelita enam warna, syiling dan wang kertas mainan (jangan tiru wang sebenar)
F. BINAAN KAMPUNG: ${kmp.map(x=>x.nama.toLowerCase()).join(', ')}`],
['gambar','5. Gambar kisah teladan','Ulang untuk hari 1 hingga 30. Lampirkan kandungan.json.',
`Guna fail kandungan.json yang saya lampirkan. Bagi kisah HARI 1, jana 4 gambar mengikut 4 babak dalam "kisah.babak". Guna "teks" sebagai cerita dan "petunjukGambar" sebagai panduan latar dan objek.

${GAYA}

PERATURAN WAJIB:
- JANGAN gambarkan nabi, rasul, malaikat atau sahabat Nabi dalam apa-apa bentuk. Jangan tunjukkan muka, badan, bayang, siluet atau tangan mereka.
- Ceritakan babak melalui tempat, haiwan, objek, alam dan cahaya sahaja.
- Jangan gambarkan Allah atau simbol bagi Allah.
- Jangan tulis ayat al-Quran atau huruf Arab dalam gambar.

Nisbah 3:2. Nama fail: kisah-01-1, kisah-01-2, kisah-01-3, kisah-01-4. Selepas siap, tunggu saya kata "hari 2".`],
['app','6. Asas app dan misi harian','Buka sembang BAHARU. Lampirkan kandungan.json. Jangan campur dengan sembang gambar.',
`Anda pembangun aplikasi web kanan dan pereka UI permainan kanak-kanak. Bina aplikasi "Misi 30 Hari Ramadan" untuk kanak-kanak Malaysia berumur 7 hingga 12 tahun. Aplikasi ini akan dijual, jadi kualitinya mesti seperti produk komersial, bukan demo.

KITA BINA SECARA BERPERINGKAT. Ini PERINGKAT 1. Bina hanya apa yang diminta di sini, dengan kod penuh yang boleh terus dijalankan. Jangan tulis "tambah kod di sini", jangan ringkaskan senarai dan jangan tinggalkan butang yang tidak berfungsi.

TEKNIKAL
- HTML, CSS dan JavaScript tulen. Fail: index.html, gaya.css, app.js, kandungan.js dan folder gambar/.
- Berfungsi tanpa internet dan tanpa log masuk. Tiada pustaka luar atau CDN.
- Reka untuk telefon 360 hingga 430 piksel dahulu, kemudian tablet. Tiada tatal mendatar pada lebar 320.
- Simpan semua kemajuan dalam localStorage.
- Gambar dalam gambar/ mengikut nama fail: adam-senyum.png, adam-kelip.png, latar-senja.png, kunci-tutup.png dan seterusnya. Jika fail tiada, papar pengganti yang kemas, bukan ikon gambar rosak.

KANDUNGAN
- Guna SEMUA kandungan daripada kandungan.json yang dilampirkan. Salin tepat ke dalam kandungan.js, 30 hari penuh.
- JANGAN reka, ubah, terjemah semula atau pendekkan ayat al-Quran, doa, hadis, kisah, kuiz, Jawi atau perkataan Arab. Jika ada yang kurang, beritahu saya.
- Semua teks antara muka dalam Bahasa Melayu yang mudah.

ALIRAN
1. Skrin mula: pilih Adam atau Sofea, tulis nama, pilih umur 7–8, 9–10 atau 11–12.
2. 30 hari, 30 kunci. Hari berikutnya dibuka hanya selepas semua misi hari ini siap DAN kunci dibuka. Satu kunci bagi setiap tarikh.
3. Skrin "Hari ini": watak beranimasi, kunci besar di tengah dengan gelang kemajuan 10 bahagian, dan senarai misi mengikut waktu.

10 MISI SEHARI
Pagi: (1) Ilmu baru: baca, jawab kuiz, dan ulang kaji 2 soalan hari sebelumnya. (2) Hafalan: ayat Arab, rumi dan maksud, dengan latihan sembunyi perkataan. (3) Tiga kata Arab dengan kad imbas dan kuiz.
Siang: (4) Game hari ini mengikut "gameHarian". (5) Latih minda: 10 soalan Matematik dijana ikut umur. (6) Kisah teladan: buku cerita 4 babak bergambar, pengajaran dan kuiz.
Petang: (7) Aktiviti tanpa skrin: 3 langkah untuk ditanda. (8) Misi kebaikan.
Malam: (9) Checklist ibadah: 8 perkara dalam "checklist", dan status puasa (penuh, separuh hari, beberapa jam, tidak puasa, uzur atau sakit). Jika uzur atau sakit, checklist dikira siap. (10) Diari: pilih perasaan, jawab soalan hari itu dan lukis gambar.

Setiap misi memberi 3 bintang. Selepas 10 misi, butang "Buka kunci" muncul dengan animasi kunci terbuka, konfeti dan bunyi.

4 DUNIA: hari 1–7 Kampung Senja, 8–14 Lembah Zamrud, 15–21 Bazar Pelita, 22–30 Malam Bintang. Tema warna bertukar mengikut dunia. Setiap kunci memberi satu huruf daripada "minggu.kod". Apabila perkataan lengkap, Peti Tok Wan terbuka dan menunjukkan "maksud".

MENU BAWAH: Hari ini, 30 kunci, Main, Kampung, Diari. Main dan Kampung boleh kosong buat masa ini dengan mesej "Dibina pada peringkat seterusnya". Bahagian ibu bapa melalui ikon di atas kanan.

ANIMASI DAN RUPA
- Watak berkelip setiap 4–5 saat, bernafas perlahan, melambai semasa app dibuka dan melompat apabila misi siap.
- Awan dan pelita bergerak perlahan. Butang tebal yang tertekan apabila disentuh.
- Hormati prefers-reduced-motion.
- Sasaran sentuh sekurang-kurangnya 44 piksel, teks sekurang-kurangnya 16 piksel, kontras jelas.

Selepas siap, senaraikan apa yang sudah anda uji dan apa yang belum. Jika jawapan terputus, sambung dari baris terakhir apabila saya kata "sambung".`],
['app','7. Zon Game: 15 game, 180 tahap','Hantar selepas peringkat 1 berfungsi. Jika GPT terputus, minta 5 game sekali.',
`PERINGKAT 2: bina tab "Main", iaitu Zon Game. Jangan rosakkan peringkat 1 atau simpanan sedia ada. Beri kod penuh.

PERATURAN
- 15 game, setiap satu 12 tahap yang makin susah. Tahap berikutnya dibuka selepas tahap semasa siap.
- 1 hingga 3 bintang mengikut bilangan kesilapan. Jumlah maksimum 540 bintang. Simpan bintang terbaik.
- Zon dibuka selepas 3 misi hari itu siap. Had masa asal 30 minit sehari.
- Salah jawab: gegar dan bunyi lembut, kemudian cuba lagi. Tiada "game over".
- Guna kandungan "game" dalam kandungan.json jika ada.

GAME
1. TUMBUK RAKSASA: satu jawapan dipaparkan, 4 hingga 6 raksasa membawa soalan Matematik. Tumbuk raksasa yang betul. Sarung tinju meluru, raksasa terpelanting, bar nyawa berkurang. Raksasa Malas, Marah, Tamak dan Bohong. Tepat SATU jawapan betul setiap pusingan.
2. POTONG BUAH: buah melambung membawa nombor atau perkataan. Leret jari untuk potong yang memenuhi arahan (nombor genap, gandaan 3, jawapan 24, haiwan, kata kerja). Buah terbelah dua dengan percikan jus. Jangan letak nama nabi, solat atau ayat suci pada buah.
3. BALING KURMA: tarik dan baling kurma ke dalam 2 atau 3 bakul mengikut kumpulan (genap/ganjil, haiwan/buah, kata nama/kerja/sifat). Ada fizik graviti dan lantunan. Boleh juga tekan bakul.
4. BAZAR RAMADAN: pelanggan membuat pesanan, anak memilih juadah, mengira jumlah dan memulangkan baki dalam RM. Tahap tinggi guna sen.
5. EJA JAWI: susun huruf dari kanan ke kiri.
6. SUSUN LANGKAH: susun urutan yang betul.
7. INGAT PELITA: ulang urutan cahaya yang makin panjang.
8. SUDOKU JUADAH: 4×4 kemudian 6×6, mesti ada tepat satu penyelesaian.
9. MAZE OYEN: bawa Oyen kepada kurma, leret atau anak panah, sentiasa boleh diselesaikan.
10. PADAN KAD: gambar, dan kata Arab dengan maksudnya.
11. JUBIN GANDAAN: pilih semua gandaan, sifir 2 hingga 12.
12. KUIZ KILAT: soalan daripada kuiz harian dan kuiz kisah.
13. CARI KATA: grid huruf, leret untuk menanda.
14. KOD RAHSIA: tukar simbol kepada huruf untuk membaca pesanan.
15. TANGKAP BAKUL: gerakkan bakul, tangkap juadah, elak awan hujan.

GAME HARIAN dalam misi guna nama ini: maze, sifer (kod rahsia), ganda, cari, sudoku, padan, tangkap dan betul (betul atau salah). Sesuaikan dengan umur anak.

MUZIK: tiga lagu latar asal yang dijana dengan Web Audio (ceria, teka-teki, laju), butang hidup/mati, dan pilihan kompang sahaja. Jangan guna lagu berhak cipta.

Semua gerakan mesti lancar pada telefon murah. Guna requestAnimationFrame dan hentikan gelung apabila game ditutup.

Selepas siap, semak setiap penjana soalan dengan sekurang-kurangnya 200 soalan rawak dan laporkan hasilnya.`],
['app','8. Kampung, diari dan ibu bapa','Hantar selepas Zon Game berfungsi.',
`PERINGKAT 3: bina tab "Kampung", tab "Diari" dan bahagian ibu bapa. Jangan rosakkan peringkat sebelumnya atau simpanan sedia ada. Beri kod penuh.

KAMPUNG RAMADAN
- Bintang daripada misi dan Zon Game menjadi wang untuk membeli 24 binaan dalam kandungan.json (nama dan harga).
- Setiap binaan muncul pada kedudukan tetap dengan animasi lantunan. Susun supaya tidak bertindih teruk.
- Suis siang dan malam. Pada waktu malam, pelita, lampu dan bunga api menyala.
- Haiwan bergerak sedikit apabila disentuh.
- Di bawahnya: 4 Peti Tok Wan, rak 30 buku cerita yang boleh dibaca semula, dan lencana pada 5, 10, 15, 20, 25 dan 30 kunci.

DIARI TAHUNAN
- Semua perasaan, jawapan, lukisan dan pencapaian disimpan mengikut tahun, contohnya Ramadan 1448H.
- "Ramadan baharu": ibu bapa memulakan semula 30 kunci untuk tahun depan. Diari lama kekal boleh dibaca, dan kampung tidak hilang.
- Tahun berikutnya, papar kenangan tahun lepas untuk hari yang sama.
- Surat kepada diri sendiri untuk dibuka pada Ramadan akan datang.

IBU BAPA (pintu masuk: tahun lahir orang dewasa)
- Hingga 5 anak, setiap satu dengan nama, watak, umur dan kemajuan sendiri.
- Tarikh mula Ramadan boleh diubah. Anggaran awal 8 Februari 2027, ikut pengumuman rasmi.
- Mod penuh 10 misi atau ringkas 5 misi.
- Checklist yang wajib ditanda: semua, 5 atau 3.
- Zon Game dibuka selepas 3 misi atau bila-bila masa. Had masa 15, 30, 60 minit atau tiada had.
- Tambah tugasan sendiri, contohnya "Kemas katil".
- Laporan ringkas setiap hari, puasa, solat dan game.
- Simpan dan pulihkan fail sandaran. Semak fail sebelum memulihkannya dan minta pengesahan.
- Tetapkan bunyi dan muzik.

PRIVASI: tiada iklan, pembelian dalam app, penjejakan, akaun atau penghantaran data. Nyatakan dengan jelas kepada ibu bapa bahawa data hanya disimpan dalam telefon itu.`],
['app','9. Semakan akhir app','Hantar paling akhir. Ulang sehingga tiada lagi masalah.',
`PERINGKAT 4: semak keseluruhan aplikasi seperti penguji yang tegas. Jangan tambah ciri baharu. Jalankan atau kesan kod bagi setiap perkara, baiki masalah dan beri kod penuh yang sudah dibaiki.

1. Hari 1 hingga 30 boleh disiapkan dan dibuka satu demi satu.
2. Semua kandungan sama tepat dengan kandungan.json, termasuk baris Arab dan Jawi. Kira: 30 hari, 90 kata Arab, 30 kisah, 120 babak, 30 aktiviti, 30 soalan diari.
3. Semua 180 tahap boleh diselesaikan. Tiada soalan dengan dua jawapan betul.
4. Kemajuan kekal selepas app ditutup dan dibuka semula.
5. "Ramadan baharu" tidak memadam diari, kampung atau bintang lama.
6. Setiap anak mempunyai simpanan berasingan.
7. Nama anak atau teks diari yang mengandungi kod HTML dipaparkan sebagai teks biasa.
8. Tiada tatal mendatar pada lebar 320, 375, 430 dan 768.
9. App berfungsi tanpa internet dan tiada ralat dalam konsol.
10. Muzik berhenti apabila game ditutup atau app diminimumkan.

Beri jadual: perkara, cara diuji, hasil, pembaikan. Jika sesuatu tidak dapat diuji, katakan "belum diuji". Jangan kata lulus tanpa menguji.`],
['cetak','10. Buku kerja dan checklist','Sembang baharu. Lampirkan kandungan.json.',
`Bina fail HTML sedia cetak saiz A4 menegak, kemudian tukar kepada PDF. Guna kandungan.json yang dilampirkan dan jangan ubah teks agama, Arab atau Jawi.

FAIL 1: BUKU KERJA RAMADAN
- Kulit berwarna dengan ruang "Buku ini milik".
- 30 hari, 2 muka surat sehari.
  Muka 1: tajuk dan nombor hari, nama dan tarikh, bacaan ilmu dengan soalan A/B/C, 3 kata Arab untuk ditekap dan ditulis, dan 12 soalan Matematik (4 mudah, 4 sederhana, 4 mencabar).
  Muka 2: satu teka-teki (bergilir maze, cari kata, sudoku 6×6, kod rahsia), satu gambar mewarna garisan hitam daripada kisah hari itu, pengajaran, dan ruang "Aku akan amalkan".
- Jawapan lengkap di belakang untuk kuiz, Matematik, sudoku dan kod rahsia.
- Gambar mewarna tidak boleh menunjukkan nabi, malaikat atau sahabat.

FAIL 2: CHECKLIST RAMADAN
- Cabaran 30 kunci untuk diwarnakan.
- Jadual 30 hari: sahur, puasa, Subuh, Zuhur, Asar, Maghrib, Isyak, Tarawih, Quran, kebaikan.
- 30 misi kebaikan, 30 aktiviti tanpa skrin, jurnal syukur dan Sijil Ramadan.
- Versi berwarna dan versi jimat dakwat.

Pastikan tiada teks terpotong di tepi halaman. Jawapan Matematik mesti dikira oleh kod, bukan diteka. Setiap sudoku mesti mempunyai satu penyelesaian sahaja.`],
['cetak','11. Poster jualan','Guna sembang gambar dan lampirkan gambar watak.',
`Guna gambar rujukan Adam, Sofea dan Oyen yang dilampirkan. Jana poster jualan segi empat sama 1:1 untuk Facebook dan Instagram.

Kartun 3D sinematik yang ceria, warna ungu malam dan emas, pelita bercahaya, bulan sabit dan kampung Melayu di belakang. Adam dan Sofea memegang telefon dengan wajah teruja. Di sekeliling mereka: kunci emas, peti harta bercahaya, raksasa comel, buah terbelah dan ketupat.

TULISAN (eja tepat, jangan tambah ayat lain):
Tajuk besar: MISI 30 HARI RAMADAN
Bawah tajuk: 30 hari. 30 kunci. Satu cabaran besar.
Empat label: 10 misi sehari | 15 game, 180 tahap | Bina kampung sendiri | Buku kerja untuk dicetak

Biarkan ruang kosong di bawah untuk harga dan nombor WhatsApp. Jangan letak logo, testimoni, bilangan pengguna atau pengesahan pihak lain.`]];
const KP={gambar:'Gambar',app:'App',cetak:'Cetak dan jualan'},LG=['Mula dengan prompt 1 hingga 5 dalam satu sembang untuk mendapatkan gambar kartun.','Buka sembang baharu, lampirkan kandungan.json, kemudian hantar prompt 6 hingga 9 satu demi satu. Cuba app selepas setiap peringkat.','Letak gambar dalam folder gambar/ dengan nama fail yang sama.','Siapkan bahan cetak dan poster dengan prompt 10 dan 11.'];
fs.writeFileSync(R('prompt-gpt.md'),`# Prompt lengkap: Misi 30 Hari Ramadan\n\n${LG.map((x,i)=>`${i+1}. ${x}`).join('\n')}\n\n`+P.map(([,t,n,p])=>`## ${t}\n\n${n}\n\n\`\`\`text\n${p}\n\`\`\`\n`).join('\n'));
const es=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
fs.writeFileSync(R('prompt-gpt.html'),`<!DOCTYPE html><html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Prompt Misi 30 Hari Ramadan</title><meta name="claude:search" content="Halaman 11 prompt dalam Bahasa Melayu untuk menjana kartun 3D, app, buku kerja dan poster Misi 30 Hari Ramadan. Tekan butang untuk menyalin setiap prompt. Kad ringkas mengikut turutan."><meta name="description" content="11 prompt untuk menjana kartun 3D, app, buku kerja dan poster Misi 30 Hari Ramadan."><style>:root{--l:#fffaf0;--k:#fff;--t:#2a1a46;--s:#6a5b80;--g:#e4daf0;--u:#5b2f91;--p:#f6f1fb}@media(prefers-color-scheme:dark){:root:not([data-theme=light]){--l:#191028;--k:#241838;--t:#f5effc;--s:#b9abcf;--g:#3d2c59;--u:#ffc95c;--p:#1d132e}}:root[data-theme=dark]{--l:#191028;--k:#241838;--t:#f5effc;--s:#b9abcf;--g:#3d2c59;--u:#ffc95c;--p:#1d132e}*{box-sizing:border-box}body{margin:0;background:var(--l);color:var(--t);font:17px/1.55 system-ui,sans-serif}main{max-width:760px;margin:auto;padding:32px 16px 72px}h1{font-size:32px;line-height:1.15;margin:0 0 20px;text-wrap:balance}h2{font-size:23px;margin:40px 0 12px}h3{font-size:19px;margin:0 0 4px}ol{padding-left:24px;margin:0}li{margin:6px 0}section{background:var(--k);border:1px solid var(--g);border-radius:16px;padding:18px;margin:0 0 14px}section p{margin:0 0 14px;color:var(--s)}button{font:700 17px system-ui,sans-serif;min-height:48px;width:100%;border:0;border-radius:12px;background:var(--u);color:var(--l);cursor:pointer}button:focus-visible,summary:focus-visible,textarea:focus-visible{outline:3px solid var(--s);outline-offset:2px}summary{cursor:pointer;padding:12px 0 2px;min-height:44px}textarea{width:100%;height:340px;border:1px solid var(--g);border-radius:10px;padding:12px;background:var(--p);color:var(--t);font:16px/1.5 system-ui,sans-serif;resize:vertical}</style></head><body><main><h1>Prompt lengkap Misi 30 Hari Ramadan</h1><ol>${LG.map(x=>`<li>${x}</li>`).join('')}</ol>${Object.entries(KP).map(([k,n])=>`<h2>${n}</h2>`+P.filter(x=>x[0]==k).map(([,t,c,p])=>`<section><h3>${t}</h3><p>${c}</p><button type="button">Salin prompt</button><details><summary>Baca prompt</summary><textarea readonly aria-label="${t}">${es(p)}</textarea></details></section>`).join('')).join('')}</main><script>document.querySelectorAll('section').forEach(s=>{const b=s.querySelector('button'),t=s.querySelector('textarea'),d=s.querySelector('details');b.onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(t.value);ok=true}catch{d.open=true;t.focus();t.select();t.setSelectionRange(0,t.value.length);try{ok=document.execCommand('copy')}catch{}}b.textContent=ok?'Sudah disalin':'Teks sudah dipilih. Tekan Salin';setTimeout(()=>b.textContent='Salin prompt',2500)}})</script></body></html>`);
console.log(P.length,'prompt',P.map(x=>x[3].length),kand.hari.length,kand.hari.flatMap(h=>h.kataArab).length,kand.hari.flatMap(h=>h.kisah.babak).length,kand.game.ejaJawi.length,kmp.length,JSON.stringify(kand).includes('null'));
