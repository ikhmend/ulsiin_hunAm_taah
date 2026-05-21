
class Zangilaa {
  constructor(uls) {
    this.uls = uls;
    this.zuun = null;
    this.baruun = null;
  }
}
class BinarySearchTree {
  constructor() {
    this.root = null;
  }
  nemeh(uls) {
    const shineZangilaa = new Zangilaa(uls);
    if (this.root === null) {
      this.root = shineZangilaa;
      return;
    }
    let odoogiinZangilaa = this.root;
    while (true) {
      if (uls.hunAm < odoogiinZangilaa.uls.hunAm) {
        if (odoogiinZangilaa.zuun === null) {
          odoogiinZangilaa.zuun = shineZangilaa;
          return;
        }
        odoogiinZangilaa = odoogiinZangilaa.zuun;
      } else {
        if (odoogiinZangilaa.baruun === null) {
          odoogiinZangilaa.baruun = shineZangilaa;
          return;
        }
        odoogiinZangilaa = odoogiinZangilaa.baruun;
      }
    }
  }
  hunAmaarHaih(hunAm) {
    let odoogiinZangilaa = this.root;
    while (odoogiinZangilaa !== null) {
      if (hunAm === odoogiinZangilaa.uls.hunAm) {
        return odoogiinZangilaa.uls;
      }
      if (hunAm < odoogiinZangilaa.uls.hunAm) {
        odoogiinZangilaa = odoogiinZangilaa.zuun;
      } else {
        odoogiinZangilaa = odoogiinZangilaa.baruun;
      }
    }
    return null;
  }
}
const ulsuud = [
  {
    ner: "Mongolia",
    hunAm: 3500000,
    zurag: "zurguud/mongolia.avif"
  },
  {
    ner: "Japan",
    hunAm: 125000000,
    zurag: "zurguud/japan.avif"
  },
  {
    ner: "China",
    hunAm: 1410000000,
    zurag: "zurguud/china.avif"
  },
  {
    ner: "India",
    hunAm: 1420000000,
    zurag: "zurguud/india.avif"
  },
  {
    ner: "South Korea",
    hunAm: 51000000,
    zurag: "zurguud/southkorea.avif"
  },
  {
    ner: "Russia",
    hunAm: 144000000,
    zurag: "zurguud/russia.avif"
  },
  {
    ner: "Kazakhstan",
    hunAm: 19000000,
    zurag: "zurguud/kazakhstan.avif"
  },
  {
    ner: "Brazil",
    hunAm: 216000000,
    zurag: "zurguud/brazil.avif"
  },
  {
    ner: "Germany",
    hunAm: 84000000,
    zurag: "zurguud/germany.avif"
  },
  {
    ner: "Australia",
    hunAm: 26000000,
    zurag: "zurguud/australia.avif"
  },
  {
    ner: "United States",
    hunAm: 335000000,
    zurag: "zurguud/usa.avif"
  },
  {
    ner: "United Kingdom",
    hunAm: 67000000,
    zurag: "zurguud/uk.avif"
  },
  {
    ner: "Pakistan",
    hunAm: 259299791, 
    zurag: "zurguud/pakistan.avif"
  },
  {
    ner: "DR Congo",
    hunAm: 116452162,
    zurag: "zurguud/dr congo.avif"
  },
  {
    ner: "Argentine",
    hunAm: 46003734,
    zurag: "zurguud/argentine.avif"
  },
  {
    ner: "Saudi Arabia",
    hunAm: 35165787,
    zurag: "zurguud/saudi arabia.avif"
  },
  {
    ner: "North Korea",
    hunAm: 26663691,
    zurag: "zurguud/northkorea.avif"
  },
  {
    ner: "Eswatini",
    hunAm: 1269859,
    zurag: "zurguud/eswatini.avif"
  },
  {
    ner: "Ukraine",
    hunAm: 39535849,
    zurag: "zurguud/ukraine.avif"
  }
];
const mod = new BinarySearchTree();
ulsuud.forEach(function (uls) {
  mod.nemeh(uls);
});
const zuunUlsText = document.getElementById("leftCountry");
const zuunHunAmText = document.getElementById("leftPopulation");
const baruunUlsText = document.getElementById("rightCountry");
const haritsuulahUlsText = document.getElementById("compareCountry");
const onooText = document.getElementById("score");
const undurOnooText = document.getElementById("highScore");
const medeelelText = document.getElementById("message");
const ihButton = document.getElementById("higherBtn");
const bagaButton = document.getElementById("lowerBtn");
const dahinEhluulehButton = document.getElementById("restartBtn");
const zuunBackground = document.querySelector(".zuun-bg");
const baruunBackground = document.querySelector(".baruun-bg");
let zuunUls;
let baruunUls;
let onoo = 0;
let undurOnoo = localStorage.getItem("hunAmUndurOnoo") || 0;
let togloomIdvehtei = true;
undurOnooText.textContent = undurOnoo;
function hunAmFormatlah(too) {
  return too.toLocaleString();
}
function sanamsarguiUlsAvah() {
  const sanamsarguiIndex = Math.floor(Math.random() * ulsuud.length);
  return ulsuud[sanamsarguiIndex];
}
function togloomEhluuleh() {
  onoo = 0;
  togloomIdvehtei = true;
  onooText.textContent = onoo;
  medeelelText.textContent = "";
  dahinEhluulehButton.style.display = "none";
  zuunUls = sanamsarguiUlsAvah();
  do {
    baruunUls = sanamsarguiUlsAvah();
  } while (baruunUls.ner === zuunUls.ner);

  delgetsShinechleh();
}
function daraagiinUe() {
  zuunUls = baruunUls;
  do {
    baruunUls = sanamsarguiUlsAvah();
  } while (baruunUls.ner === zuunUls.ner);
  medeelelText.textContent = "";
  delgetsShinechleh();
}
function delgetsShinechleh() {
  zuunUlsText.textContent = zuunUls.ner;
  zuunHunAmText.textContent = hunAmFormatlah(zuunUls.hunAm);
  baruunUlsText.textContent = baruunUls.ner;
  haritsuulahUlsText.textContent = zuunUls.ner;
  zuunBackground.style.backgroundImage = `url(${zuunUls.zurag})`;
  baruunBackground.style.backgroundImage = `url(${baruunUls.zurag})`;
}
function hariuShalgah(hereglegchiinSongolt) {
  if (!togloomIdvehtei) {
    return;
  }
  const ihEsekh = baruunUls.hunAm > zuunUls.hunAm;
  const bagaEsekh = baruunUls.hunAm < zuunUls.hunAm;
  let zuvEsekh = false;
  if (hereglegchiinSongolt === "ih" && ihEsekh) {
    zuvEsekh = true;
  }
  if (hereglegchiinSongolt === "baga" && bagaEsekh) {
    zuvEsekh = true;
  }
  if (zuvEsekh) {
    onoo++;
    onooText.textContent = onoo;
    medeelelText.textContent = "Зөв!";
    setTimeout(daraagiinUe, 700);
  } else {
    togloomDuusgah();
  }
}
function togloomDuusgah() {
  togloomIdvehtei = false;
  medeelelText.textContent =
    `Буруу хариулчихлаа. ${baruunUls.ner} улсын хүн ам ${hunAmFormatlah(baruunUls.hunAm)} байсан.`;
  if (onoo > Number(undurOnoo)) {
    undurOnoo = onoo;
    localStorage.setItem("hunAmUndurOnoo", undurOnoo);
    undurOnooText.textContent = undurOnoo;
  }
  dahinEhluulehButton.style.display = "block";
}
ihButton.addEventListener("click", function () {
  hariuShalgah("ih");
});
bagaButton.addEventListener("click", function () {
  hariuShalgah("baga");
});
dahinEhluulehButton.addEventListener("click", togloomEhluuleh);
togloomEhluuleh();