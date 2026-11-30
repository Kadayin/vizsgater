const practicalTasks = [
['Kedvezményszámítás',5,'Készíts függvényt, amely a vásárlás összegéből kiszámítja a kedvezményes árat. 10 000 Ft alatt 0%, 10 000–24 999 Ft között 5%, 25 000–49 999 Ft között 10%, 50 000 Ft-tól 15%. Negatív összeg esetén jelezz hibát. Mutasd be legalább négy bemenettel.'],
['Felhasználónév ellenőrzése',5,'Készíts validáló függvényt: 5–20 karakter, szóköz nélkül, nem kezdődhet számjeggyel, csak angol betű, számjegy és aláhúzásjel megengedett. Hibánál add meg az okot.'],
['Mérési adatok',8,'Adatok: 21.5, 23.1, 19.8, 24.2, 22.0, 18.5, 25.1, 26.3, 21.9, 20.4, 23.8, 19.2. Számíts átlagot, minimumot, maximumot, átlag feletti darabszámot, listázd a 20 °C alatti értékeket, és határozd meg a szomszédos mérések legnagyobb abszolút különbségét. A program változó adatszámmal is működjön.'],
['Hibakeresés',6,'Javítsd az alábbi pszeudokódot a választott nyelven, hogy a szigorúan pozitív számok átlagát számítsa ki. Kezeld a pozitív szám nélküli esetet, és kommentben indokold a javításokat.\n\nszamok = [12, -5, 8, 0, -3, 20]\nosszeg = 0\ndarab = 0\nCIKLUS i = 0-tól szamok.hossz-ig\n  HA szamok[i] >= 0\n    osszeg = szamok[i]\n    darab = darab + 1\n  ELÁGAZÁS VÉGE\nCIKLUS VÉGE\natlag = osszeg / darab\nKIÍR atlag'],
['Objektumorientált programozás',10,'Hozz létre Termek osztályt névvel, egységárral, készlettel és kategóriával. Név legalább 3 karakter, ár pozitív, készlet nem negatív. Valósíts meg készletnövelést, értékesítést (nem lehet több a készletnél) és készletérték-számítást. Hozz létre öt terméket, keresd meg a legnagyobb készletértékűt.'],
['JSON-adatok',6,'Dolgozd fel az alábbi JSON-t. Listázd az aktív felhasználók nevét, a legalább 80 pontos aktívakat, számítsd ki az aktívak átlagpontszámát, és rendezd az összes felhasználót pontszám szerint csökkenően. Nem kell API-kapcsolat.\n'+JSON.stringify([{id:1,name:'Anna',active:true,score:82},{id:2,name:'Bence',active:false,score:91},{id:3,name:'Dora',active:true,score:67},{id:4,name:'Peter',active:true,score:95},{id:5,name:'Luca',active:false,score:45}],null,2)],
['Szoftvertesztelés',6,'Készíts jegyszámító függvényt: 0–39: 1; 40–54: 2; 55–69: 3; 70–84: 4; 85–100: 5. Csak 0–100 közötti egész szám érvényes. Készíts legalább 12 tesztesetet normál, határérték és érvénytelen bemenetekkel. Add meg az elvárt és tényleges eredményt, valamint a teszt sikerességét.'],
['Clean Code',4,'Refaktoráld a következő pszeudokódot. a: egységár, b: mennyiség, c: vásárlói kategória (0: nincs kedvezmény, 1: 10%, 2: 20%). Validáld a bemeneteket, és indokolj kommentben legalább három módosítást.\n\nFÜGGVÉNY f(a,b,c)\n  HA c == 1: VISSZA a*b*0.9\n  KÜLÖNBEN HA c == 2: VISSZA a*b*0.8\n  KÜLÖNBEN: VISSZA a*b\nFÜGGVÉNY VÉGE']
];
function openPractical(){
 if(state.done)return;
 state.phase='practical'; state.practical??=practicalTasks.map(()=>({language:'C#',code:''})); save();
 $('exam').hidden=true; $('practical').hidden=false; $('tasks').replaceChildren();
 practicalTasks.forEach(([title,points,prompt],i)=>{
  const section=document.createElement('section'), h=document.createElement('h3'), p=document.createElement('pre'), label=document.createElement('label'), select=document.createElement('select'), code=document.createElement('textarea');
  h.textContent=`${i+1}. ${title} (${points} pont)`; p.textContent=prompt; label.textContent='Programozási nyelv: ';
  ['C#','PHP','JavaScript'].forEach(v=>select.add(new Option(v,v))); select.value=state.practical[i].language;
  code.rows=10; code.spellcheck=false; code.placeholder='Ide illeszd be a teljes megoldásodat…'; code.setAttribute('aria-label',`${i+1}. feladat megoldása`); code.value=state.practical[i].code;
  select.onchange=()=>{if(!state.done){state.practical[i].language=select.value;save()}};
  code.oninput=()=>{if(!state.done){state.practical[i].code=code.value;save()}};
  label.append(select);section.append(h,p,label,code);$('tasks').append(section);
 });
}
$('submitAll').onclick=()=>{if(confirm('Véglegesen lezárod a teljes vizsgát?'))end()};
function practicalReport(){return '\n\nGYAKORLATI FELADATOK – tanári értékelés, maximum 50 pont\n'+practicalTasks.map(([title,points,prompt],i)=>{let a=state.practical?.[i];return `\n${i+1}. ${title} (${points} pont)\n${prompt}\nNyelv: ${a?.language??'—'}\nMegoldás:\n${a?.code?.trim()?a.code:'[Nincs megoldás]'}\n`}).join('\n')}

try{let old=JSON.parse(localStorage.getItem(key));if(old){state=old;if(state.done){if(confirm('Megnyitod az előző eredményt?'))results()}else if(confirm('Folytatod a korábbi vizsgát?'))begin()}}catch{}
