let input = document.getElementById("regionSearch");
let count = document.getElementById("searchCount");
let cards = document.querySelectorAll(".region-card");

function updateCount(visible, total, q) {
  if (!count) return;
  count.textContent = q ? `Nəticə: ${visible} / ${total}` : `Hamısı: ${total}`;
}

function applySearch() {
  let q = input.value.toLowerCase().trim();
  let visible = 0;

  cards.forEach((card) => {
    let title = card.querySelector("h3").innerText.toLowerCase();
    let text = card.querySelector("p").innerText.toLowerCase();

    let show = q === "" || title.includes(q) || text.includes(q);
    card.style.display = show ? "" : "none";
    if (show) visible++;
  });

  updateCount(visible, cards.length, q);
}

if (input) {
  input.addEventListener("input", applySearch);
  applySearch();
}

let burger = document.getElementById("burger");
let navMenu = document.getElementById("navMenu");

if (burger && navMenu) {
  burger.addEventListener("click", () => navMenu.classList.toggle("active"));
  navMenu.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => navMenu.classList.remove("active"));
  });
}

let modal = document.getElementById("modal");
let modalClose = document.getElementById("modalClose");
let modalImg = document.getElementById("modalImg");
let modalTitle = document.getElementById("modalTitle");
let modalDesc = document.getElementById("modalDesc");
let modalGuide = document.getElementById("modalGuide");
let modalLinks = document.getElementById("modalLinks");
let weatherContent = document.getElementById("weatherContent");

let travelGuide = {
  "Xankəndi": { 
    bestTime: "Yaz və erkən payız",
     tip: "Nazik üst geyim və rahat ayaqqabı götür. Səhər panoram nöqtələrinə çıx, axşamlar sərin olur."
     },
  "Şuşa": {
     bestTime: "May–iyun və sentyabr", 
    tip: "Daşlı küçələr üçün sürüşməyən ayaqqabı götür. Gün batımında Cıdır düzü çox gözəldir." 
},
  "Laçın": { 
    bestTime: "Yaz–yay",
     tip: "Dağ havası tez dəyişir. Nazik gödəkcə götür, marşrutu gündüz planla." 
    },
  "Kəlbəcər": { 
    bestTime: "Yay",
     tip: "Su, SPF götür. Hündürlükdə hava sərtləşə bilər." 
    },
  "Füzuli": { 
    bestTime: "Yaz",
     tip: "Səhər getmək daha rahatdır. Gün işığında yenidənqurma daha aydın görünür." 
    },
  "Ağdam": { 
    bestTime: "Yaz və payız",
     tip: "Su və papaq götür. Böyük məsafələr var, vaxtı düzgün böl." 
    },
  "Xocavənd": { 
    bestTime: "Yaz", 
    tip: "Azıx mağarası üçün rahat ayaqqabı. Meşəlikdə şəbəkə zəifləyə bilər, powerbank götür." 
},
  "Xocalı": { 
    bestTime: "Yaz və payız", 
    tip: "Tarixi həssaslıq var: davranış və foto zamanı etik ol. Səfərdən əvvəl yol məlumatını yoxla." 
},
  "Cəbrayıl": {
     bestTime: "Payız", 
     tip: "Xudafərin körpüləri gün batımında daha gözəl görünür. Marşrutu əvvəlcədən planlaşdır." 
    },
  "Qubadlı": {
     bestTime: "Yay", 
     tip: "Çay kənarında torpaq sürüşkən ola bilər. Powerbank götür." 
    },
  "Zəngilan": { 
    bestTime: "Yaz", 
    tip: "Bəsitçay zonasında qaydalara riayət et. Yayda isti olur, su ehtiyatı saxla." 
}
};

function openModal(card) {
  let img = card.querySelector("img");
  let title = card.querySelector("h3").innerText.trim();
  let desc = card.querySelector("p").innerText.trim();

  modalImg.src = img.src;
  modalImg.alt = img.alt || title;
  modalTitle.textContent = title;
  modalDesc.textContent = desc;

 let guide = travelGuide[title];
  modalGuide.innerHTML =
    `<strong>Səyahət bələdçisi:</strong><br>` +
    `<strong>Ən yaxşı vaxt:</strong> ${guide.bestTime}<br>` +
    `<strong>Məsləhət:</strong> ${guide.tip}`;

  let html = "";
  card.querySelectorAll("a").forEach((a) => {
    html += `<a href="${a.href}" target="_blank" rel="noopener">${a.innerText || "Link"}</a>`;
  });
  modalLinks.innerHTML = html;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModalFn() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.addEventListener("click", (e) => {
  let card = e.target.closest(".region-card");
  if (!card) return;
  if (e.target.closest("a")) return;
  openModal(card);
});

modalClose.addEventListener("click", closeModalFn);


(function () {
  const slider = document.getElementById("heroSlider");
  if (!slider) return;

  const slides = Array.from(slider.querySelectorAll(".hero-slide"));
  const prevBtn = document.getElementById("heroPrev");
  const nextBtn = document.getElementById("heroNext");
  const dotsWrap = document.getElementById("heroDots");

  let index = 0;
  let timer = null;
  const intervalMs = 4600;

  function setActive(i) {
    slides.forEach((s, k) => s.classList.toggle("is-active", k === i));
    if (dotsWrap) {
      dotsWrap.querySelectorAll(".hero-dot").forEach((d, k) => {
        d.classList.toggle("is-active", k === i);
      });
    }
    index = i;
  }

  function next() {
    setActive((index + 1) % slides.length);
  }

  function prev() {
    setActive((index - 1 + slides.length) % slides.length);
  }

  function start() {
    stop();
    timer = setInterval(next, intervalMs);
  }

  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
  }


  if (dotsWrap) {
    dotsWrap.innerHTML = "";
    slides.forEach((_, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "hero-dot" + (i === 0 ? " is-active" : "");
      b.setAttribute("aria-label", `Slayd ${i + 1}`);
      b.addEventListener("click", () => {
        setActive(i);
        start();
      });
      dotsWrap.appendChild(b);
    });
  }

  if (nextBtn) nextBtn.addEventListener("click", () => { next(); start(); });
  if (prevBtn) prevBtn.addEventListener("click", () => { prev(); start(); });

  slider.addEventListener("mouseenter", stop);
  slider.addEventListener("mouseleave", start);

  setActive(0);
  start();
})();




