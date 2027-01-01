"""Jana sampel kit: python3 bina.py && node cetak.js"""
import random, math, itertools, pathlib
R = random.Random(1448)
INK = "#1d2350"; KUNING = "#ffc53d"
WARNA = ["#4a4fb5", "#0b7f81", "#c9640f", "#347f39", "#c43c2f", "#a93470", "#1f6aa8"]

# ---------- ilustrasi ----------
def watak(nama, x=0, y=0, s=1, teruja=False):
    """Separuh badan, kira-kira 100x115 unit."""
    kulit = {"adam": "#e8b184", "sofea": "#f0c19a", "tok": "#d9a176"}[nama]
    baju = {"adam": "#1f9d8f", "sofea": "#e4572e", "tok": "#f4efe2"}[nama]
    g = f'<g transform="translate({x} {y}) scale({s})" stroke="{INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">'
    g += f'<path d="M12 115 Q12 82 38 78 L62 78 Q88 82 88 115 Z" fill="{baju}"/>'
    if nama == "sofea":
        g += f'<path d="M50 8 C20 8 15 34 18 56 C19 76 26 92 50 97 C74 92 81 76 82 56 C85 34 80 8 50 8Z" fill="#8f6bd1"/>'
        g += f'<ellipse cx="50" cy="48" rx="24" ry="27" fill="{kulit}"/>'
        g += f'<path d="M30 33 Q50 17 70 33" fill="none" stroke="#6b49ad"/>'
    else:
        g += f'<path d="M43 70 h14 v11 q-7 7 -14 0z" fill="{kulit}"/>'
        g += f'<circle cx="23" cy="50" r="6" fill="{kulit}"/><circle cx="77" cy="50" r="6" fill="{kulit}"/>'
        g += f'<path d="M24 42 Q24 20 50 20 Q76 20 76 42 L76 52 Q74 76 50 77 Q26 76 24 52Z" fill="{kulit}"/>'
        if nama == "adam":
            g += f'<path d="M23 36 L26 9 Q50 2 74 9 L77 36 Q50 28 23 36Z" fill="{INK}"/>'
            g += f'<path d="M50 80 v20 M50 88 h.1 M50 96 h.1" fill="none"/>'
        else:
            g += f'<path d="M23 35 Q24 8 50 8 Q76 8 77 35 Q50 27 23 35Z" fill="#fff"/>'
            g += f'<path d="M34 63 Q50 54 66 63 Q64 80 50 84 Q36 80 34 63Z" fill="#fff"/>'
            g += f'<g fill="none"><circle cx="39" cy="48" r="8.5"/><circle cx="61" cy="48" r="8.5"/><path d="M47.5 48h5"/></g>'
    g += f'<g fill="{INK}" stroke="none"><ellipse cx="39.5" cy="48" rx="3.2" ry="4.2"/><ellipse cx="60.5" cy="48" rx="3.2" ry="4.2"/></g><g fill="#fff" stroke="none"><circle cx="40.6" cy="46.4" r="1.2"/><circle cx="61.6" cy="46.4" r="1.2"/></g>'
    if nama != "tok":
        g += f'<path d="M34 39 q5 -4 10 -1 M56 38 q5 -3 10 1" fill="none"/><g fill="#ef8a6f" opacity=".55" stroke="none"><circle cx="33" cy="57" r="4"/><circle cx="67" cy="57" r="4"/></g>'
    if teruja: g += '<path d="M42 60 Q50 72 58 60Z" fill="#a62b2b"/>'
    else: g += '<path d="M43 61 Q50 68 57 61" fill="none"/>'
    return g + "</g>"

def oyen(x=0, y=0, s=1):
    return f'''<g transform="translate({x} {y}) scale({s})" stroke="{INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
<path d="M74 84 Q98 82 92 58 Q90 50 84 54" fill="none" stroke-width="10"/><path d="M74 84 Q98 82 92 58 Q90 50 84 54" fill="none" stroke="#f39a32" stroke-width="5.5"/>
<path d="M24 92 Q20 56 48 54 Q78 56 74 92Z" fill="#f39a32"/><path d="M38 92 Q36 70 49 70 Q62 70 60 92Z" fill="#fff2dc"/>
<path d="M20 34 L20 8 L36 18 Q48 14 62 18 L78 8 L78 34 Q80 62 49 62 Q18 62 20 34Z" fill="#f39a32"/>
<path d="M49 17v9 M41 18v6 M57 18v6" fill="none" stroke="#b8610f"/>
<g fill="{INK}" stroke="none"><ellipse cx="37" cy="38" rx="3.4" ry="4.6"/><ellipse cx="61" cy="38" rx="3.4" ry="4.6"/></g>
<path d="M46 46h6l-3 3.5z" fill="#d9534a" stroke-width="1.5"/><path d="M49 50q-4 5-8 1 M49 50q4 5 8 1 M28 46l-13-3 M28 50l-13 2 M70 46l13-3 M70 50l13 2" fill="none" stroke-width="1.7"/></g>'''

def peti(x=0, y=0, s=1, buka=False):
    tutup = f'<path d="M12 40 L20 6 H100 L108 40Z" fill="#8a4f24"/><path d="M22 36 L28 12 H92 L98 36Z" fill="#5a2f12"/>' if buka else '<path d="M12 46 Q12 14 40 14 H80 Q108 14 108 46Z" fill="#a8632f"/>'
    sinar = "".join(f'<path d="M{60+22*math.cos(a):.0f} {30-16*math.sin(a):.0f} L{60+62*math.cos(a):.0f} {30-50*math.sin(a):.0f}" stroke="{KUNING}" stroke-width="5"/>' for a in [.35,.85,1.57,2.29,2.79]) if buka else ""
    kunci = "".join(f'<rect x="{18+12*i}" y="56" width="11" height="15" rx="2" fill="#fff6dd" stroke-width="1.6"/>' for i in range(7))
    return f'''<g transform="translate({x} {y}) scale({s})" stroke="{INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">{tutup}{sinar}
<rect x="10" y="44" width="100" height="46" rx="4" fill="#c47a3c"/><path d="M10 78H110" /><rect x="14" y="52" width="92" height="23" rx="3" fill="{KUNING}"/>{kunci}</g>'''

def pelita(x, y, s=1, c="#e4572e"):
    return f'''<g transform="translate({x} {y}) scale({s})" stroke="{INK}" stroke-width="2" stroke-linejoin="round"><path d="M20 -14V4" /><path d="M12 10 Q20 -2 28 10Z" fill="{c}"/><path d="M8 10H32L36 40Q20 50 4 40Z" fill="{c}"/><path d="M14 15H26L28 36Q20 41 12 36Z" fill="#fff0b8"/><path d="M20 20q7 8 0 14q-7-6 0-14z" fill="#ff9d2e" stroke="none"/><path d="M13 46h14v5H13z" fill="{c}"/></g>'''

def bintang(cx, cy, r, fill=KUNING, sw=1.5, dash=""):
    p = " ".join(f"{cx+(r if i%2==0 else r*.52)*math.sin(i*math.pi/5):.2f},{cy-(r if i%2==0 else r*.52)*math.cos(i*math.pi/5):.2f}" for i in range(10))
    return f'<polygon points="{p}" fill="{fill}" stroke="{INK}" stroke-width="{sw}" stroke-linejoin="round" {f"stroke-dasharray={chr(34)}{dash}{chr(34)}" if dash else ""}/>'

def rumah(x, y, s, c):
    return f'<g transform="translate({x} {y}) scale({s})" stroke="{INK}" stroke-width="2"><path d="M14 60v18M50 60v18M86 60v18" stroke-width="5"/><rect x="10" y="30" width="80" height="32" fill="{c}"/><path d="M0 32L26 4H74L100 32Z" fill="#7b3f2a"/><rect x="20" y="38" width="16" height="14" fill="#ffe08a"/><rect x="64" y="38" width="16" height="14" fill="#ffe08a"/><rect x="43" y="38" width="14" height="24" fill="#5a2f12"/></g>'
def masjid(x, y, s):
    return f'''<g transform="translate({x} {y}) scale({s})" stroke="{INK}" stroke-width="2.2" stroke-linejoin="round"><rect x="2" y="20" width="14" height="70" fill="#f4efe2"/><path d="M0 20Q9 2 18 20Z" fill="#1f9d8f"/><rect x="104" y="20" width="14" height="70" fill="#f4efe2"/><path d="M102 20Q111 2 120 20Z" fill="#1f9d8f"/>
<path d="M30 52Q26 14 60 2Q94 14 90 52Z" fill="#1f9d8f"/><rect x="22" y="50" width="76" height="40" fill="#fffaf0"/><path d="M52 90V72Q60 58 68 72V90Z" fill="#5a2f12"/><path d="M30 80V68Q36 58 42 68V80Z M78 80V68Q84 58 90 68V80Z" fill="#ffe08a"/></g>'''

IK = {
 "bulan": '<path d="M26 5A16 16 0 1 0 35 27A13 13 0 0 1 26 5Z" fill="#ffc53d"/>',
 "bintang": bintang(20, 21, 16, "#ffc53d", 2),
 "pelita": '<path d="M20 2v6M13 13Q20 3 27 13ZM10 13H30L33 31Q20 38 7 31Z" fill="#e4572e"/>',
 "ketupat": '<path d="M20 3L36 19L20 35L4 19Z" fill="#8cc152"/><path d="M12 11L28 27M28 11L12 27" />',
 "kurma": '<ellipse cx="20" cy="21" rx="10" ry="15" fill="#8a4f24"/><path d="M16 12q-3 8 0 18M24 12q3 8 0 18" fill="none"/>',
 "cawan": '<path d="M8 10H30L27 34H11Z" fill="#7cc6ee"/><path d="M9 17H29" />',
 "hati": '<path d="M20 35C2 22 4 6 13 6Q19 6 20 12Q21 6 27 6C36 6 38 22 20 35Z" fill="#ef6f8e"/>',
 "matahari": '<circle cx="20" cy="20" r="8" fill="#ff9d2e"/><path d="M20 3v5M20 32v5M3 20h5M32 20h5M8 8l3 3M29 29l3 3M32 8l-3 3M8 32l3-3"/>',
 "awan": '<path d="M10 30A7 7 0 0 1 10 17A10 10 0 0 1 28 14A8 8 0 0 1 31 30Z" fill="#dceaf7"/>',
 "sampul": '<rect x="4" y="9" width="32" height="23" rx="2" fill="#5fb89a"/><path d="M4 11L20 23L36 11" fill="none"/>',
 "daun": '<path d="M6 34C4 12 16 4 35 5C36 24 28 36 6 34ZM6 34L24 16" fill="#4f9d55"/>',
 "sup": '<path d="M4 19H36Q34 34 20 34Q6 34 4 19Z" fill="#f39a32"/><path d="M14 14q-3-4 0-8M22 14q-3-4 0-8" fill="none"/>',
 "tembikai": '<path d="M3 13H37Q34 34 20 34Q6 34 3 13Z" fill="#ef5350"/><path d="M3 13Q6 34 20 34Q34 34 37 13" fill="none" stroke="#2f7d32" stroke-width="4"/><path d="M14 20v2M21 24v2M27 19v2"/>',
}
def ikon(n, mm=9):
    return f'<svg viewBox="0 0 40 40" style="width:{mm}mm;height:{mm}mm"><g stroke="{INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">{IK[n]}</g></svg>'

# ---------- teka-teki (setiap satu memulangkan html, dan menyemak jawapannya) ----------
def maze():
    W, H = 19, 9; exits = {3: "S", 9: "P", 15: "B"}; start = (9, 0)
    while True:
        # tiga pokok berasingan: hanya pokok pintu P mengandungi pintu masuk
        own = {(c, H-1): l for c, l in exits.items()}; buka = set(); act = list(own)
        while act:
            i = len(act)-1 if R.random() < .6 else R.randrange(len(act)); x, y = act[i]
            n = [(x+a, y+b) for a, b in ((1,0),(-1,0),(0,1),(0,-1)) if 0 <= x+a < W and 0 <= y+b < H and (x+a, y+b) not in own]
            if not n: act.pop(i); continue
            m = R.choice(n); own[m] = own[(x, y)]; buka.add(frozenset(((x, y), m))); act.append(m)
        size = [list(own.values()).count(l) for l in "SPB"]
        prev = {start: None}; q = [start]
        for u in q:
            for v in ((u[0]+1,u[1]),(u[0]-1,u[1]),(u[0],u[1]+1),(u[0],u[1]-1)):
                if frozenset((u, v)) in buka and v not in prev: prev[v] = u; q.append(v)
        kena = [l for c, l in exits.items() if (c, H-1) in prev]
        if kena == ["P"] and min(size) > 35:
            n, v = 0, (9, H-1)
            while v: n += 1; v = prev[v]
            if n > 24: break
    d = ""; u = 9
    for y in range(H):
        for x in range(W):
            if x < W-1 and frozenset(((x,y),(x+1,y))) not in buka: d += f"M{(x+1)*u} {y*u}v{u}"
            if y < H-1 and frozenset(((x,y),(x,y+1))) not in buka: d += f"M{x*u} {(y+1)*u}h{u}"
    for x in range(W):
        if x != start[0]: d += f"M{x*u} 0h{u}"
        if x not in exits: d += f"M{x*u} {H*u}h{u}"
    d += f"M0 0v{H*u}M{W*u} 0v{H*u}"
    lab = "".join(f'<circle cx="{c*u+4.5}" cy="{H*u+6.5}" r="5" fill="{KUNING}" stroke="{INK}"/><text x="{c*u+4.5}" y="{H*u+9}" text-anchor="middle" font-size="7.5" class="h">{l}</text>' for c, l in exits.items())
    return f'<svg viewBox="-1 -13 173 107" style="width:176mm;display:block;margin:auto"><path d="{d}" stroke="{INK}" stroke-width="1.1" stroke-linecap="round" fill="none"/>{oyen(79.5,-12.5,.12)}<text x="93" y="-4" font-size="5" class="h">Mula</text>{lab}</svg>'

def sifer():
    ayat = "NIAT YANG BERSIH"; assert ayat.split()[2][1] == "E"
    hu = sorted(set(ayat) - {" "}); ik = ["bulan","cawan","pelita","ketupat","kurma","hati","matahari","awan","sampul","daun","bintang"]
    peta = dict(zip(hu, ik)); assert len(hu) == 11
    kunci = "".join(f'<div class="kk">{ikon(peta[h],8)}<b>{h}</b></div>' for h in hu)
    def k(w, tanda=None): return '<div class="kata">' + "".join(f'<div class="sl{" emas" if i == tanda else ""}">{ikon(peta[h],9.5)}<i></i></div>' for i, h in enumerate(w)) + "</div>"
    a = ayat.split()
    return f'<div class="kunci">{kunci}</div><div class="kataw">{k(a[0])}{k(a[1])}{k(a[2],1)}</div>'

def gandaan():
    M = ["X...X", "XX.XX", "X.X.X", "X...X", "X...X", "X...X"]
    t = ""
    grid = ["........."] + ["..%s.." % r for r in M] + ["........."]
    for r in grid:
        t += "<tr>"
        for c in r:
            n = R.randrange(3, 100); 
            while (n % 3 == 0) != (c == "X"): n = R.randrange(3, 100)
            t += f"<td>{n}</td>"
        t += "</tr>"
    return f'<table class="gd">{t}</table>'

def carikata():
    K = ["SUBUH", "MAGHRIB", "NIAT", "TAHAN", "IMSAK", "SAHUR"]; N = 10
    assert [h for h in "SUBUH" if "SUBUH".count(h) == 2] == ["U", "U"]
    arah = [(1,0),(0,1),(1,1)]
    def jumpa(g, w): return sum(all(0 <= x+i*a < N and 0 <= y+i*b < N and g[y+i*b][x+i*a] == w[i] for i in range(len(w))) for x in range(N) for y in range(N) for a in (-1,0,1) for b in (-1,0,1) if (a, b) != (0, 0))
    while True:
        g = [[""]*N for _ in range(N)]; ok = True; guna = []
        for j, w in enumerate(sorted(K, key=len, reverse=True)):
            for _ in range(200):
                a, b = arah[j % 3]; x, y = R.randrange(N), R.randrange(N)
                if x+a*(len(w)-1) < N and y+b*(len(w)-1) < N and all(g[y+i*b][x+i*a] in ("", w[i]) for i in range(len(w))):
                    for i in range(len(w)): g[y+i*b][x+i*a] = w[i]
                    break
            else: ok = False
        for r in g:
            for i in range(N): r[i] = r[i] or R.choice("ABDEGHIKLMNPRSTU")
        if ok and all(jumpa(g, w) == 1 for w in K) and not any(jumpa(g, w) for w in ["BABI","SIAL","MATI","GILA","BODOH","PUKI","BUTOH","TAHI","SETAN","HARAM","PANTAT","KIMAK","LANGSUIR","BERAK"]): break
    t = "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in g)
    return f'<div class="dua"><table class="ck">{t}</table><div><p class="arah">Cari 6 perkataan ini (melintang, menegak atau serong):</p><ul class="senarai">{"".join(f"<li>{w}</li>" for w in K)}</ul><p class="arah besar">Huruf apa yang muncul <b>dua kali</b> dalam perkataan SUBUH? Itulah huruf kod hari ini.</p></div></div>'

SITUASI = [("Zara sengaja minum air pada tengah hari.",1),("Amir terlupa, lalu makan biskut. Bila teringat, dia terus berhenti.",0),("Haziq sengaja memuntahkan makanannya.",1),("Mei mandi kerana cuaca panas.".replace("Mei","Nurin"),0),("Kak Long menelan ubat sakit kepala pada waktu petang.",1),("Imran menelan air liurnya sendiri.",0)]
def batal():
    assert sum(b for _, b in SITUASI) == 3
    t = "".join(f'<tr><td class="n">{i}</td><td>{s}</td><td><span class="kotak"></span></td><td><span class="kotak"></span></td></tr>' for i, (s, _) in enumerate(SITUASI, 1))
    kod = "".join(f'<div class="kd"><small>{n}</small><b>{h}</b></div>' for n, h in zip(range(1, 7), "SKRTLN"))
    return f'<table class="bt"><tr><th></th><th>Situasi pada siang hari Ramadan</th><th>Batal</th><th>Tidak</th></tr>{t}</table><div class="kodb"><span>Berapa yang <b>batal</b>? Cari hurufnya:</span>{kod}</div>'

def sudoku():
    S = ["kurma","cawan","tembikai","sup"]
    sol = [[0,1,2,3],[2,3,0,1],[1,0,3,2],[3,2,1,0]]; beri = {(0,1),(0,3),(1,0),(2,2),(3,0),(3,2),(3,3)}
    # selesaian mesti unik
    n = 0
    for rows in itertools.product(itertools.permutations(range(4)), repeat=4):
        if any(rows[r][c] != sol[r][c] for r, c in beri): continue
        if any(len({rows[r][c] for r in range(4)}) < 4 for c in range(4)): continue
        if all(len({rows[r+a][c+b] for a in (0,1) for b in (0,1)}) == 4 for r in (0,2) for c in (0,2)): n += 1
    assert n == 1, n
    bin_ = (1, 2); assert S[sol[1][2]] == "kurma"
    t = "".join("<tr>" + "".join(f'<td class="{"emas" if (r,c)==bin_ else ""}">{ikon(S[sol[r][c]],14) if (r,c) in beri else ""}</td>' for c in range(4)) + "</tr>" for r in range(4))
    kod = "".join(f'<div class="kd">{ikon(s,11)}<small>{nm}</small><b>{h}</b></div>' for s, nm, h in zip(S, ["Kurma","Air","Tembikai","Sup"], "AKIN"))
    return f'<div class="dua"><table class="sd">{t}</table><div><p class="arah">Lukis makanan di petak kosong. Setiap <b>baris</b>, <b>lajur</b> dan <b>kotak 2 × 2</b> mesti ada keempat-empat makanan, tanpa berulang.</p><p class="arah besar">Makanan apa di <b>petak kuning</b>? Ambil hurufnya:</p><div class="kodb">{kod}</div></div></div>'

def logik():
    nama = ["Aisyah","Danial","Hana","Umar"]; masa = ["10 pagi","Tengah hari","Asar","Maghrib"]
    sah = [p for p in itertools.permutations(range(4)) if p[1] == 1 and p[3] > p[1] and p[3] != 3 and p[0] == min(p)]
    assert sah == [(0,1,3,2)]
    t = "".join(f'<tr><th>{n}</th>' + "<td></td>"*4 + "</tr>" for n in nama)
    return f'''<div class="dua"><table class="lg"><tr><th></th>{"".join(f"<th>{m}</th>" for m in masa)}</tr>{t}</table><div><p class="arah">Empat kawan berlatih puasa. Masing-masing berbuka pada waktu berbeza. Tanda ✓ dan ✗.</p><ol class="klu"><li>Danial berbuka tengah hari.</li><li>Umar berpuasa lebih lama daripada Danial, tetapi tidak sampai Maghrib.</li><li>Aisyah berbuka paling awal.</li></ol></div></div><p class="arah besar tengah">Siapa berpuasa sampai Maghrib? Huruf <b>pertama</b> namanya ialah huruf kod terakhir. Tahniah kepada semua, kerana setiap latihan dikira usaha!</p>'''

KOD = "PEMURAH"
HARI = [
 dict(t="Selamat datang, Ramadan!", w=["adam","sofea"], cerita="Adam dan Sofea menemui peti lama di rumah Tok Wan. Kuncinya ada <b>tujuh petak huruf</b>. “Selesaikan satu misi setiap hari,” kata Tok Wan. “Tujuh huruf, satu perkataan rahsia.” Oyen si kucing sudah berlari dahulu!",
  ilmu="Ramadan ialah <b>bulan ke-9</b> dalam kalendar Hijrah. Bulan Hijrah mengikut peredaran bulan, jadi Ramadan ada <b>29 atau 30 hari</b>.",
  cab=["Ucap “Selamat berpuasa” kepada 3 orang","Tengok langit malam dan cari bulan","Pilih satu tabiat baik untuk Ramadan"], j="Bawa Oyen keluar", a="Cari jalan dari Mula ke salah satu pintu. Hanya satu pintu yang betul.", p=maze, f="Tabiat baik yang aku mahu amalkan ialah…"),
 dict(t="Semuanya bermula dengan niat", w=["tok"], cerita="Di bawah peti ada sekeping kertas penuh gambar pelik. “Ini tulisan rahsia Tok Wan masa kecil,” kata Tok Wan sambil ketawa. “Setiap gambar ialah satu huruf.”",
  ilmu="Niat ialah <b>azam di dalam hati</b> untuk berpuasa kerana Allah. Untuk puasa Ramadan, kita berniat pada <b>waktu malam</b>, sebelum masuk waktu Subuh.",
  cab=["Belajar niat puasa dengan ibu, ayah atau guru","Buat satu kebaikan tanpa memberitahu sesiapa","Kemas beg sekolah sebelum tidur"], j="Pecahkan tulisan rahsia", a="Padankan gambar dengan huruf. Huruf di petak kuning ialah huruf kod hari ini.", p=sifer, f="Aku berpuasa kerana…"),
 dict(t="Jom bangun sahur!", w=["sofea"], cerita="Pukul 5 pagi, Sofea terhidu bau telur dadar. Di atas meja, Tok Wan meletakkan sekeping jubin nombor. “Nombor yang betul akan membentuk satu huruf,” bisiknya.",
  ilmu="Nabi Muhammad ﷺ bersabda, “Bersahurlah, kerana pada sahur itu ada <b>keberkatan</b>.” <small>(Riwayat al-Bukhari dan Muslim)</small> Sahur juga memberi kita tenaga untuk belajar.",
  cab=["Bangun sahur tanpa dikejut lebih 2 kali","Minum air secukupnya semasa sahur","Tolong kemas meja selepas sahur"], j="Jubin gandaan 3", a="Warnakan semua nombor yang boleh dibahagi tepat dengan 3. Huruf apa yang muncul?", p=gandaan, f="Menu sahur kegemaran aku ialah…"),
 dict(t="Dari fajar hingga Maghrib", w=["adam"], cerita="Adam lapar, tetapi dia mahu cuba bertahan. “Cari perkataan di papan ini,” ajak Sofea. “Sekejap sahaja sudah masuk waktu Zuhur!” Oyen pula sedang tidur lena.",
  ilmu="Ada dua perkara utama dalam puasa: <b>berniat</b>, dan <b>menahan diri</b> daripada perkara yang membatalkannya, dari <b>terbit fajar</b> (Subuh) hingga <b>terbenam matahari</b> (Maghrib).",
  cab=["Solat pada awal waktu hari ini","Baca buku 15 minit ketika rasa lapar","Catat waktu Subuh dan Maghrib di tempatmu"], j="Papan cari kata", a="Bulatkan setiap perkataan yang kamu jumpa.", p=carikata, f="Bila rasa lapar, aku akan…"),
 dict(t="Batal atau tidak?", w=["adam","sofea"], cerita="“Alamak! Aku terminum air!” jerit Adam. Dia benar-benar terlupa. Sofea tersenyum. “Jangan risau. Jom kita semak betul-betul dengan Tok Wan.”",
  ilmu="Makan dan minum dengan <b>sengaja</b> membatalkan puasa. Kalau <b>benar-benar terlupa</b>, puasa masih sah. Berhenti sebaik sahaja teringat dan teruskan berpuasa.",
  cab=["Elakkan kata-kata yang menyakiti orang","Kira 1 hingga 10 apabila rasa marah","Ajar seorang ahli keluarga satu fakta hari ini"], j="Detektif puasa", a="Baca setiap situasi dan tandakan jawapanmu. Kemudian kira berapa yang batal.", p=batal, f="Perkara baharu yang aku tahu hari ini ialah…"),
 dict(t="Detik berbuka", w=["tok"], cerita="Meja sudah penuh, tetapi azan belum kedengaran. “Sementara menunggu, susun juadah ini,” kata Tok Wan. “Satu petak menyimpan huruf kita.”",
  ilmu="Apabila masuk waktu Maghrib, kita digalakkan <b>segera berbuka</b>. Nabi ﷺ berbuka dengan kurma, dan jika tiada, dengan <b>air</b>. <small>(Riwayat Abu Daud dan al-Tirmizi)</small>",
  cab=["Hidangkan kurma dan air untuk keluarga","Ambil makanan yang mampu dihabiskan sahaja","Ucap terima kasih kepada tukang masak"], j="Sudoku juadah", a="", p=sudoku, f="Hari ini aku bersyukur kerana…"),
 dict(t="Puasa ikut kemampuan", w=["adam","sofea"], cerita="Tinggal satu huruf! Jiran mereka, Hana, datang bersama tiga kawan. “Siapa berpuasa paling lama hari ini?” tanya Adam. Jawapannya akan membuka peti Tok Wan.",
  ilmu="Kanak-kanak yang belum baligh <b>belum wajib</b> berpuasa, tetapi elok berlatih. Orang yang <b>sakit</b> atau sedang <b>musafir</b> juga diberi kelonggaran dan menggantikannya kemudian.",
  cab=["Tetapkan sasaran latihan puasa dengan ibu ayah","Beri semangat kepada seorang kawan","Simpan sedikit duit untuk sedekah"], j="Siapa sampai Maghrib?", a="", p=logik, f="Perkara yang paling aku banggakan minggu ini ialah…"),
]

# ---------- muka surat ----------
ms = []
def page(html, cls="", kaki=True):
    n = len(ms)+1
    ms.append(f'<section class="pg {cls}">{html}{f"<footer><span>Misi 30 Hari Ramadan · Sampel Minggu 1</span><span>{n}</span></footer>" if kaki else ""}</section>')
def svgp(body, style=""): return f'<svg class="penuh" viewBox="0 0 210 297" style="{style}">{body}</svg>'

def bintik(n, ymax, seed, elak):
    r = random.Random(seed); t = [(r.uniform(4,206), r.uniform(4,ymax), r.choice([.4,.6,.9])) for _ in range(n)]
    return "".join(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{z}" fill="#fff3c4"/>' for x, y, z in t if not elak(x, y))
page(svgp(f'''<rect width="210" height="297" fill="#232a6b"/><path d="M0 150Q60 120 110 150T210 140V297H0Z" fill="#39408f"/>{bintik(70,140,3,lambda x,y: 50<y<106 and x<130)}
<circle cx="163" cy="50" r="25" fill="{KUNING}"/><circle cx="153" cy="44" r="23" fill="#232a6b"/>
<path d="M0 10Q55 36 112 8" stroke="#fff3c4" stroke-width=".7" fill="none"/>{pelita(18,25,.42)}{pelita(46,29,.42,"#1f9d8f")}{pelita(76,24,.42,"#8f6bd1")}
{masjid(66,138,.68)}{rumah(4,164,.5,"#e9a24a")}{rumah(158,162,.5,"#6fb7a5")}
<path d="M0 200Q50 186 105 198T210 192V297H0Z" fill="#2f7d5b"/><path d="M0 240Q70 222 210 238V297H0Z" fill="#256a4c"/>
{watak("tok",80,178,.5)}{peti(67,216,.64)}{watak("adam",16,190,.72,True)}{watak("sofea",130,190,.72,True)}{oyen(164,232,.44)}''')
 + '<div class="kulit"><h1>Misi 30 Hari<br>Ramadan</h1><p>30 hari. 30 misi. Kod rahsia setiap minggu.</p></div><div class="kulitb"><b>Sampel 7 hari</b><span>Minggu 1: Kenal Ramadan · Umur 7–12 tahun</span></div>', "gelap", False)

kotakkod = lambda: "".join(f'<div class="kp"><small>Hari {i}</small><i></i></div>' for i in range(1, 8))
page(f'''<h2>Peti rahsia Tok Wan</h2><p class="lead">Peti ini hanya terbuka dengan satu perkataan. Siapkan satu misi setiap hari dan kumpulkan tujuh huruf.</p>
<svg viewBox="0 0 210 92" style="width:186mm;height:81mm">{watak("adam",0,5,.74,True)}{peti(61,22,.73)}{watak("sofea",136,5,.74,True)}</svg>
<div class="kodp">{kotakkod()}</div>
<h3>Cara bermain</h3><ol class="cara"><li><b>Baca</b><span>Ikuti cerita Adam dan Sofea, kemudian baca Ilmu Hari Ini.</span></li><li><b>Buat</b><span>Cuba tiga cabaran. Tandakan yang sudah siap.</span></li><li><b>Selesaikan</b><span>Jawab teka-teki dan cari satu huruf kod.</span></li><li><b>Tampal</b><span>Tulis huruf di atas, kemudian tampal bintang pada peta.</span></li></ol>
<div class="milik"><div>Nama penjelajah<i></i></div><div>Umur<i></i></div><div>Sekolah<i></i></div></div>''')

# peta
pts = []
for i in range(30):
    r, c = divmod(i, 5); c = c if r % 2 == 0 else 4-c
    pts.append((29+c*38, 262-r*37.5-(4 if c % 2 else 0)))
mw = lambda i: 0 if i < 7 else 1 if i < 14 else 2 if i < 21 else 3
CW = ["#ffc53d", "#7fd1b9", "#f59a86", "#b7a3ea"]
d = f"M{pts[0][0]} {pts[0][1]}"
for a, b in zip(pts, pts[1:]):
    if abs(a[0]-b[0]) < 1:
        k = 17 if a[0] > 100 else -17; d += f"C{a[0]+k} {a[1]} {b[0]+k} {b[1]} {b[0]} {b[1]}"
    else: d += f"L{b[0]} {b[1]}"
nod = "".join(f'<circle cx="{x}" cy="{y}" r="10.5" fill="{CW[mw(i)]}" stroke="{INK}" stroke-width=".9"/><circle cx="{x}" cy="{y}" r="8.6" fill="#fff" opacity=".92"/>{bintang(x,y,7.6,"none",.35,"1 .8")}<text x="{x}" y="{y+2.3}" text-anchor="middle" font-size="6.4" class="h" fill="{INK}">{i+1}</text>' for i, (x, y) in enumerate(pts))
leg = "".join(f'<g transform="translate({[12,58,92,145][i]} 285)"><circle cx="2.5" cy="-1.4" r="2.5" fill="{c}" stroke="{INK}" stroke-width=".5"/><text x="7" y="0" font-size="4.1" class="h" fill="#fff">{t}</text></g>' for i, (c, t) in enumerate(zip(CW, ["1: Kenal Ramadan","2: Jaga diri","3: Sayang orang lain","4: 10 malam terakhir"])))
page(svgp(f'''<rect width="210" height="297" fill="#232a6b"/>{bintik(60,110,8,lambda x,y: x>100 and y<38)}<path d="M0 120Q60 100 120 118T210 108V297H0Z" fill="#35408f"/><path d="M0 205Q70 180 130 200T210 190V297H0Z" fill="#2a7458"/>
<text x="198" y="24" text-anchor="end" font-size="17" class="h" fill="#fff">Peta Misi</text><text x="198" y="33" text-anchor="end" font-size="5.6" class="h" fill="#ffe08a">Siap satu misi, tampal satu bintang!</text>{masjid(10,13,.42)}{pelita(68,12,.36)}{pelita(86,10,.36,"#1f9d8f")}
<path d="{d}" fill="none" stroke="{INK}" stroke-width="9" stroke-linejoin="round" opacity=".55"/><path d="{d}" fill="none" stroke="#f7e6bd" stroke-width="6" stroke-linejoin="round"/><path d="{d}" fill="none" stroke="#c99f55" stroke-width=".7" stroke-dasharray="3 2.4"/>{nod}{leg}'''), "gelap", False)

for i, h in enumerate(HARI):
    c = WARNA[i]
    wt = "".join(watak(n, 62*k, 0, 1, i in (0, 6)) for k, n in enumerate(h["w"]))
    lebar = 100 + 62*(len(h["w"])-1)
    kod = "".join(f'<span class="{"ini" if k == i else ""}"></span>' for k in range(7))
    page(f'''<header style="background:{c}"><div class="no"><small>Hari</small>{i+1}</div><h2>{h["t"]}</h2></header>
<div class="cerita"><svg viewBox="0 0 {lebar} 116" style="height:27mm;flex:none">{wt}</svg><p>{h["cerita"]}</p></div>
<div class="blok"><div class="ilmu" style="--c:{c}"><h3>Ilmu hari ini</h3><p>{h["ilmu"]}</p></div><div class="cab" style="--c:{c}"><h3>Cabaran hari ini</h3>{"".join(f"<label><span class=kotak></span>{x}</label>" for x in h["cab"])}</div></div>
<div class="teka"><h3 style="color:{c}">{h["j"]}</h3>{f'<p class="arah">{h["a"]}</p>' if h["a"] else ""}<div class="isi">{h["p"]()}</div></div>
<div class="bawah"><div class="fikir"><b>{h["f"]}</b><i></i><i></i></div><div class="huruf"><b>Huruf kod hari {i+1}</b><div>{kod}</div></div></div>''', "hari")

Q = [("Ramadan ialah bulan keberapa dalam kalendar Hijrah?","Bulan ke-9"),("Apakah makan sebelum Subuh untuk berpuasa?","Sahur"),("Bilakah waktu berbuka puasa?","Apabila masuk waktu Maghrib"),("Terlupa lalu makan. Batalkah puasa?","Tidak. Berhenti apabila teringat"),("Di manakah tempat niat?","Di dalam hati"),("Berapa hari dalam bulan Ramadan?","29 atau 30 hari"),("Namakan satu juadah yang digemari Nabi ﷺ untuk berbuka.","Kurma"),("Siapakah yang diberi kelonggaran untuk tidak berpuasa? Beri satu contoh.","Orang sakit atau musafir")]
page('<h2>Kad kuiz keluarga</h2><p class="lead">Gunting kad dan main sementara menunggu berbuka. Jawapan ditulis terbalik di bawah setiap kad. Satu jawapan betul, satu mata.</p><div class="kad">' + "".join(f'<div style="--c:{WARNA[i%7]}"><small>Soalan {i+1}</small><p>{q}</p><em>{a}</em></div>' for i, (q, a) in enumerate(Q)) + "</div>")

st = "".join(bintang(21+i*28, 62, 10.5, CW[0], .8) + f'<text x="{21+i*28}" y="64.6" text-anchor="middle" font-size="6.4" class="h" fill="{INK}">{i+1}</text>' for i in range(7))
bul = lambda x, y, c: f'<circle cx="{x}" cy="{y}" r="28" fill="{c}" stroke="{INK}" stroke-width="1"/>'
page(f'''<h2>Helaian sticker</h2><p class="lead">Cetak atas kertas sticker, gunting, kemudian tampal. Kertas biasa dan gam pun boleh.</p>'''+svgp(f'''{st}
<text x="12" y="92" font-size="7" class="h" fill="{INK}">Lencana minggu 1</text><g transform="translate(105 131) scale(1.55)"><circle r="21" fill="{WARNA[1]}" stroke="{INK}" stroke-width=".8"/><circle r="17.5" fill="none" stroke="#fff" stroke-width=".6" stroke-dasharray="1.5 1.2"/>{bintang(0,-6,7,KUNING,.7)}<text y="7" text-anchor="middle" font-size="5" class="h" fill="#fff">Minggu 1</text><text y="12.5" text-anchor="middle" font-size="4.4" class="h" fill="#fff">Siap!</text></g>
<text x="12" y="178" font-size="7" class="h" fill="{INK}">Sticker bonus</text>{bul(41,214,"#cdeee6")}{watak("adam",20,189,.42,True)}{bul(105,214,"#ffe3b0")}{oyen(84,191,.43)}{bul(169,214,"#e6dcfa")}{watak("sofea",148,189,.42,True)}''', "z-index:-1"))

page(svgp(f'''<rect x="9" y="9" width="192" height="279" rx="5" fill="none" stroke="{INK}" stroke-width="1.6"/><rect x="13" y="13" width="184" height="271" rx="3" fill="#fffaf0" stroke="{KUNING}" stroke-width="2"/>{pelita(24,24,.5)}{pelita(166,24,.5,"#1f9d8f")}
{peti(66.6,154,.64,True)}{watak("adam",22,148,.6,True)}{watak("sofea",128,148,.6,True)}''')+'''<div class="sijil"><h1>Sijil Penjelajah</h1><p>Dengan bangganya diberikan kepada</p><i class="nama"></i><p>kerana menyiapkan tujuh misi pertama<br>dan berjaya membuka peti rahsia Tok Wan.</p></div><div class="sijilb"><p>Perkataan rahsia minggu ini</p><div class="kodp kecil">'''+"<div class=kp><i></i></div>"*7+'''</div><div class="milik"><div>Tarikh<i></i></div><div>Tandatangan ibu, ayah atau guru<i></i></div></div></div>''', "", False)

page(f'''<h2>Untuk ibu bapa dan guru</h2><p class="lead">Halaman ini mengandungi jawapan. Simpan dahulu sebelum memberi kit kepada anak.</p>
<div class="dua atas"><div><h3>Cara guna</h3><ul class="pb"><li>Peruntukkan 10–15 minit sehari, misalnya sebelum berbuka.</li><li>Anak 7–9 tahun mungkin perlukan bantuan membaca. Anak 10–12 tahun boleh buat sendiri.</li><li>Puji usaha, bukan jumlah jam berpuasa. Tertinggal sehari? Sambung sahaja.</li></ul></div>
<div><h3>Latihan puasa berperingkat</h3><ul class="pb"><li>Mulakan dengan beberapa jam, kemudian hingga Zuhur, Asar dan Maghrib.</li><li>Pastikan anak bersahur dan cukup minum pada waktu malam.</li><li>Benarkan anak berbuka jika pening, lemah atau sakit. Jika anak ada masalah kesihatan, tanya doktor dahulu.</li></ul></div></div>
<h3>Jawapan</h3><table class="jw"><tr><th>Hari</th><th>Teka-teki</th><th>Jawapan</th><th>Huruf</th></tr>'''+"".join(f"<tr><td>{i+1}</td><td>{HARI[i]['j']}</td><td>{j}</td><td><b>{KOD[i]}</b></td></tr>" for i, j in enumerate(["Pintu tengah, P","NIAT YANG BERSIH","Gandaan 3 membentuk huruf M","U muncul dua kali dalam SUBUH","Situasi 1, 3 dan 5 batal, jadi 3 situasi","Petak kuning ialah kurma","Hana (Aisyah 10 pagi, Danial tengah hari, Umar Asar)"]))+f'''</table>
<div class="rahsia"><div>Perkataan rahsia: <b>{KOD}</b></div><p>Terangkan kepada anak: Nabi Muhammad ﷺ ialah orang yang paling pemurah, dan Baginda lebih pemurah lagi pada bulan Ramadan. <small>(Riwayat al-Bukhari)</small> Ajak anak pilih satu cara untuk bersedekah minggu ini.</p></div>
<p class="nota"><b>Sampel ujian.</b> Kandungan agama belum disemak oleh ustaz atau ustazah. Sahkan sebelum dijual atau dicetak.</p>''')

CSS = open(pathlib.Path(__file__).with_name("gaya.css")).read()
pathlib.Path(__file__).with_name("sampel.html").write_text(f'<!doctype html><html lang="ms"><meta charset="utf-8"><title>Misi 30 Hari Ramadan: Sampel 7 Hari</title><style>{CSS}</style><body>{"".join(ms)}</body></html>')
print(len(ms), "muka surat")
