"""Jana checklist.html untuk dicetak: python3 bina_checklist.py && node cetak.js checklist"""
import json, pathlib
import bina as b
P = pathlib.Path(__file__).parent; D = json.loads((P/"data.json").read_text())
peta = b.ms[2]; b.ms.clear()
CW = ["#ffe08a", "#bfe8dc", "#fbd0c6", "#dcd2f6"]
mg = lambda n: 0 if n <= 7 else 1 if n <= 14 else 2 if n <= 21 else 3
LAJ = ["Sahur","Puasa","Subuh","Zuhur","Asar","Maghrib","Isyak","Tarawih","Quran","Kebaikan"]
def grid(warna):
    t = "".join(f'<tr style="{f"background:{CW[mg(n)]}" if warna else ""}"><th>{n}</th>' + '<td><span class="kotak"></span></td>'*10 + "</tr>" for n in range(1, 31))
    kepala = f'<svg viewBox="0 0 250 92" style="height:25mm">{b.watak("adam",0,0,.8,True)}{b.watak("sofea",82,0,.8,True)}{b.oyen(168,10,.84)}</svg>' if warna else ""
    b.page(f'''<div class="kep"><div><h2>Checklist Ramadan</h2><div class="milik"><div>Nama<i></i></div><div>Tahun<i></i></div></div></div>{kepala}</div>
<table class="cl"><tr><th>Hari</th>{"".join(f"<th>{l}</th>" for l in LAJ)}</tr>{t}</table><p class="kunci2">Tanda ✓ apabila siap. Untuk puasa, tulis <b>P</b> bagi penuh atau <b>S</b> bagi separuh hari.</p>''', "" if warna else "hitam")
def misi(warna):
    k = ""
    for m, w in enumerate(D["minggu"]):
        a = [1, 8, 15, 22][m]; z = a+len(w["kod"])
        k += f'<div class="mg" style="{f"background:{CW[m]}" if warna else ""}"><h3>Minggu {m+1}: {w["nama"]}</h3>' + "".join(f'<label><span class="kotak"></span><b>{n}</b>{D["hari"][n-1][2]}</label>' for n in range(a, z)) + f'<div class="kd2">Kod{"<i></i>"*len(w["kod"])}</div></div>'
    b.page(f'<h2>30 misi kebaikan</h2><p class="lead">Main game hari ini dalam aplikasi, kemudian tulis huruf rahsia di petak kod.</p><div class="mgs">{k}</div>', "" if warna else "hitam")
grid(True); misi(True); b.ms.append(peta)
b.page(b.svgp(f'''<rect x="9" y="9" width="192" height="279" rx="5" fill="none" stroke="{b.INK}" stroke-width="1.6"/><rect x="13" y="13" width="184" height="271" rx="3" fill="#fffaf0" stroke="{b.KUNING}" stroke-width="2"/>{b.pelita(24,24,.5)}{b.pelita(166,24,.5,"#1f9d8f")}{b.peti(66.6,164,.64,True)}{b.watak("adam",22,158,.6,True)}{b.watak("sofea",128,158,.6,True)}''')+'''<div class="sijil"><h1>Sijil Ramadan</h1><p>Dengan bangganya diberikan kepada</p><i class="nama"></i><p>atas usaha dan kesungguhan<br>menyiapkan Misi 30 Hari Ramadan.</p></div><div class="sijilb"><div class="milik"><div>Tarikh<i></i></div><div>Tandatangan ibu, ayah atau guru<i></i></div></div></div>''', "", False)
grid(False); misi(False)
CSS = (P/"gaya.css").read_text() + '''
.kep{display:flex;justify-content:space-between;align-items:end;gap:6mm;margin-bottom:4mm}.kep>div{flex:1}.kep .milik{margin:0}.kep .milik i{height:8mm}
.cl{width:100%}.cl tr:first-child{height:10mm}.cl th{font:600 10pt/1 B;border:.25mm solid #1d2350;padding:1mm .5mm}.cl tr:not(:first-child) th{font:800 13pt/1 B}.cl td{border:.25mm solid #1d2350;height:7.1mm;line-height:0}.cl .kotak{width:4.6mm;height:4.6mm}.pg .kunci2{font-size:11pt;margin:2.5mm 0 1mm}
.mgs{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin-bottom:3mm}.mg{border:.5mm solid #1d2350;border-radius:3mm;padding:4mm;display:flex;flex-direction:column}.mg label{display:flex;gap:2.5mm;font-size:11.4pt;line-height:1.25;margin-top:2.2mm}.mg b{min-width:5mm}
.kd2{margin-top:auto;padding-top:3mm;display:flex;gap:1.2mm;align-items:center;font:800 12pt B}.kd2 i{width:7.4mm;height:9mm;border:.4mm solid #1d2350;border-radius:1mm;background:#fff}
.hitam,.hitam *{color:#000!important;border-color:#000!important}
'''
nota = [f"<footer><span>Misi 30 Hari Ramadan · Checklist{' jimat dakwat' if i > 3 else ''}</span><span>{i+1}</span></footer>" for i in range(6)]
import re
hal = [re.sub(r"<footer>.*?</footer>", nota[i], h) for i, h in enumerate(b.ms)]
(P/"checklist.html").write_text(f'<!doctype html><html lang="ms"><meta charset="utf-8"><title>Checklist Ramadan 30 hari</title><style>{CSS}</style><body>{"".join(hal)}</body></html>'); print(len(hal), "muka surat checklist")
