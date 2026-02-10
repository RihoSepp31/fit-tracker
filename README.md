# 💪 FitForge - Sinu Personaalne Fitness Platvorm

![Version](https://img.shields.io/badge/version-1.0-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)

## 📖 Ülevaade

FitForge on täisfunktsionaalne fitness jälgimise platvorm, mis aitab sul jälgida oma kehakoostist, toitumist ja saavutada oma fitness eesmärke. Ehitatud puhtalt HTML, CSS ja JavaScriptiga - töötab igal seadmel ilma serveri või andmebaasita!

## ✨ Peamised Funktsioonid

### 🎯 Personaalne Onboarding
- 5-sammuline lihtne seadistus
- Põhiandmed (vanus, pikkus, kaal)
- Eesmärgi valik (kaalulangus, bulking, recomp, maintenance)
- Elustiil ja treeningute sagedus
- Toitumise eelistused ja allergiad
- Automaatne TDEE ja makro arvutamine

### ⚖️ Kehakoostise Jälgimine
- **Täielik Omron BF511 tugi:**
  - Kaal (kg)
  - Keharasva % (Body Fat)
  - Lihasmassi % (Muscle)
  - Vistseral Rasv
  - BMI
  - RM kcal (Basal Metabolic Rate)
- Automaatne trendide arvutamine
- Visuaalsed graafikud
- Märkmed iga mõõtmise juurde

### 🍽️ Toidu Jälgimine - 3 Meetodit!

#### 1. 🤖 AI Sisestus (Nutikad)
Kirjuta lihtsalt: *"400g makarone hakklihaga"*
- AI parsib automaatselt
- Leiab toidu andmebaasist
- Arvutab täpsed kaloriid ja makrod

#### 2. 📚 Eesti Toiduandmebaas
- **100+ Eesti toitu:**
  - Lihatooted (kana, sea, veise)
  - Kalatood (lõhe, tuunikala, heeringas)
  - Piimatooted (piim, jogurt, kohupiim, juust)
  - Teraviljad (riis, pasta, kaerahelbeid)
  - Köögiviljad ja puuviljad
  - Eesti traditsioonilised toidud (verivorst, kama, mulgikapsad)
- Otsing reaalajas
- Kalkulaator portside jaoks

#### 3. ✍️ Käsitsi Sisestus
- Ideaalne kui tead täpseid väärtusi
- Lisa mis tahes toit käsitsi

### 📊 Dashboard
- **Reaalajas ülevaade:**
  - Tänane kaloriid ja makrod
  - Progress baarid valkude, süsivesikute ja rasvade jaoks
  - Täna söödud toidud
  - Streak counter 🔥
  - Päevane fookus ja motivatsiooni tsitaat

### 🏆 Saavutuste Süsteem
- **8 avaldatavat saavutust:**
  - Esimene mõõtmine
  - Esimene söök
  - 3/7/30 päeva streak
  - Kaalulangus/lihasmass +1kg
  - 10 mõõtmist
- Animeeritud unlock teated
- Progress tracking

### 📈 Progress Graafikud
- Kaalu graafik
- Keharasva % graafik
- Lihasmassi % graafik
- Visuaalsed trendid

## 🚀 Kuidas Kasutada

### Kiire Start

1. **Ava `index.html` brauseris**
   ```bash
   # Lihtsalt tee topeltklõps failil või
   # Ava oma brauseris:
   file:///path/to/index.html
   ```

2. **Täida 5-sammuline Onboarding**
   - Põhiandmed
   - Eesmärk
   - Elustiil
   - Toitumine
   - Ülevaade ja kinnitus

3. **Hakka Kasutama!**
   - Lisa oma nutika aaalt (Omron BF511) andmed
   - Logi oma toidud
   - Jälgi progressi

### Klaviatuuri Otseteed ⌨️

- `Alt + W` - Lisa kaalumõõtmine
- `Alt + F` - Lisa toit
- `ESC` - Sulge modal

## 📁 Failide Struktuur

```
fitforge/
├── index.html              # Peamine HTML fail
├── css/
│   └── style.css          # Kõik stiilid
├── js/
│   ├── app.js             # Peamine kontroller
│   ├── storage.js         # LocalStorage haldus
│   ├── onboarding.js      # Onboarding flow
│   ├── dashboard.js       # Dashboard funktsioonid
│   └── food-tracker.js    # Toidu jälgimine
└── data/
    └── estonian-foods.js  # Eesti toiduandmebaas
```

## 💾 Andmete Salvestamine

Kõik andmed salvestatakse **brauseri LocalStorage'isse**:
- ✅ Täiesti privaatne
- ✅ Ei vaja serverit
- ✅ Töötab offline
- ✅ Kiire ja turvaline

### Ekspordi/Impordi Andmed

```javascript
// Ekspordi (Settings > Ekspordi Andmed)
- Salvestab JSON faili
- Sisaldab kõik mõõtmised, toidud, saavutused

// Impordi (Settings > Impordi Andmed)
- Taasta varundusest
- Liiguta teisele seadmele
```

## 🎨 Disain

- **Tume teema** - Mugav silmadele
- **Neon aktsendid** - Roheline ja sinine
- **Responsive** - Töötab telefonis, tahvel, arvutis
- **Smooth animatsioonid** - Professionaalne välimus
- **Mobile-first** - Optimeeritud puutetundlikele ekraanidele

## 🔧 Tehniline Info

### Tehnoloogiad
- **Frontend:** Pure HTML5, CSS3, JavaScript (ES6+)
- **Salvestamine:** LocalStorage API
- **Graafikud:** HTML5 Canvas (saab uuendada Chart.js'iga)
- **Responsive:** CSS Grid ja Flexbox

### Nõuded
- Modernne brauser (Chrome, Firefox, Safari, Edge)
- JavaScript lubatud
- LocalStorage lubatud
- ~500KB ruumi brauseris

### Brauseri Tugi
| Brauser | Minimaalne Versioon |
|---------|---------------------|
| Chrome  | 90+                 |
| Firefox | 88+                 |
| Safari  | 14+                 |
| Edge    | 90+                 |

## 📱 Mobilne Kasutamine

FitForge töötab suurepäraselt mobiilis:

1. **iPhone/iPad (Safari):**
   - Ava index.html
   - Vajuta Share > Add to Home Screen
   - Nüüd on FitForge app ikoon kodukuval!

2. **Android (Chrome):**
   - Ava index.html
   - Menu > Add to Home screen
   - Käivitub nagu native app!

## 🚧 Tulevasedandupärandused (Faas 2)

- [ ] Cloud sync (Firebase/Supabase)
- [ ] Kasutajate kontod
- [ ] Progress fotode upload
- [ ] Päris Chart.js graafikud
- [ ] PWA offline tugi
- [ ] Push notifikatsioonid
- [ ] Social sharing
- [ ] Treening tracker integratsioon
- [ ] Toidu API integratsioon (nt MyFitnessPal)
- [ ] Fitbod integratsioon

## 🤝 Panustamine

See on sinu isiklik projekt! Kui soovid:
- Lisa uusi toite `data/estonian-foods.js` faili
- Täiusta AI parsing loogikat
- Lisa uusi saavutusi
- Paranda disaini

## 📝 Märkmed

### Kalori Arvutused
- TDEE arvutatakse Mifflin-St Jeor võrrandi põhjal
- Makrod arvutatakse eesmärgi põhjal:
  - **Kaalulangus:** 2.2g/kg valk, 25% rasv, ülejäänud süsivesikud
  - **Bulking:** 2.0g/kg valk, 25% rasv, 50% süsivesikud
  - **Recomp:** 2.0g/kg valk, 25% rasv, 45% süsivesikud
  - **Maintenance:** 1.8g/kg valk, 30% rasv, 45% süsivesikud

### Eesti Toiduandmebaas
- Kõik väärtused on per 100g
- Põhineb USDA ja Eesti toitumisinfoallikatel
- Saab laiendada ise

## 🎯 Kasutamise Näpunäited

1. **Kaalumised:**
   - Kaaluge end alati hommikul tühja kõhuga
   - Samal ajal iga päev
   - Pärast WC'd
   - Ilma riieteta

2. **Toidu logimine:**
   - Logi koheselt pärast söömist
   - Ole täpne koguste suhtes
   - Kasuta köögikaal kui võimalik

3. **Progress:**
   - Vaata trende, mitte üksikuid päevi
   - Tee fotosid iga nädal
   - Jälgi lihasmassi %, mitte ainult kaalu

## 💬 Tagasiside

Kas sul on ideid? Bugs? Features?
- Loo issue GitHubis
- Või kontakteeru otse

## 📄 Litsents

MIT License - Kasuta vabalt!

---

**Loodud 💪 ja ❤️ abil**

*FitForge - Your Transformation Starts Here!* 🚀
