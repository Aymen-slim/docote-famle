/* ==========================================================================
   Clinique Alyssa (Tunis) — Interactions, GSAP Motion & Frontend Booking
   Booking fields strictly limited to: Name, Phone Number, and Dates
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Navbar Dropdown & Scroll State
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menuToggle");
  const menuLabel = document.getElementById("menuLabel");
  const navPanel = document.getElementById("navPanel");
  const navScrim = document.getElementById("navScrim");

  function setMenuOpen(open) {
    navbar.classList.toggle("is-open", open);
    navPanel.classList.toggle("is-open", open);
    navScrim.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    menuLabel.textContent = open ? "Fermer" : "Menu";
  }

  menuToggle.addEventListener("click", () => {
    setMenuOpen(!navPanel.classList.contains("is-open"));
  });

  navScrim.addEventListener("click", () => setMenuOpen(false));

  navPanel.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setMenuOpen(false);
      closeArticleModal();
    }
  });

  function handleScroll() {
    navbar.classList.toggle("is-scrolled", window.scrollY > 44);
  }
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /* Smooth scroll to #booking & focus Name field */
  document.querySelectorAll(".js-scroll-booking").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      closeArticleModal();
      setMenuOpen(false);
      const target = document.getElementById("booking");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => {
          const nameInput = document.getElementById("bookingName");
          if (nameInput && nameInput.offsetParent !== null) {
            nameInput.focus({ preventScroll: true });
          }
        }, 550);
      }
    });
  });

  /* ------------------------------------------------------------------------
     2. Procedures Interactive Tabs
     ------------------------------------------------------------------------ */
  const procTabs = document.querySelectorAll("[data-proc-tab]");
  const procPanes = document.querySelectorAll("[data-proc-pane]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function activateProcTab(key) {
    procTabs.forEach((btn) => {
      const active = btn.dataset.procTab === key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    procPanes.forEach((pane) => {
      const isTarget = pane.dataset.procPane === key;
      pane.classList.toggle("is-active", isTarget);
      if (isTarget && typeof window.gsap !== "undefined" && !reduceMotion) {
        const img = pane.querySelector(".procedures_media img");
        const content = pane.querySelector(".procedures_content");
        if (img) {
          window.gsap.fromTo(
            img,
            { scale: 1.08, opacity: 0.6 },
            { scale: 1, opacity: 1, duration: 0.9, ease: "alyssa", overwrite: true }
          );
        }
        if (content) {
          window.gsap.fromTo(
            content,
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.75, ease: "alyssa", overwrite: true }
          );
        }
      }
    });

    if (typeof window.ScrollTrigger !== "undefined") {
      window.ScrollTrigger.refresh();
    }
  }

  procTabs.forEach((btn) => {
    btn.addEventListener("click", () => activateProcTab(btn.dataset.procTab));
  });

  document.querySelectorAll("[data-jump-proc]").forEach((link) => {
    link.addEventListener("click", () => {
      activateProcTab(link.dataset.jumpProc);
    });
  });

  /* ------------------------------------------------------------------------
     3. How We Photograph Thumbnail Switcher
     ------------------------------------------------------------------------ */
  const photoBg = document.getElementById("photoBg");
  const thumbBtns = document.querySelectorAll("[data-photo-src]");

  thumbBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextSrc = btn.dataset.photoSrc;
      if (!nextSrc || photoBg.getAttribute("src") === nextSrc) return;
      thumbBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      photoBg.style.opacity = "0.25";
      setTimeout(() => {
        photoBg.setAttribute("src", nextSrc);
        photoBg.style.opacity = "1";
      }, 170);
    });
  });

  /* ------------------------------------------------------------------------
     4. Journal Articles Reading Modal
     ------------------------------------------------------------------------ */
  const articles = [
    {
      category: "Récupération",
      time: "8 min de lecture",
      title: "Semaine après semaine après une abdominoplastie",
      img: "./assets/images/journal-1.webp",
      paragraphs: [
        "Les sept premiers jours après une abdominoplastie sont consacrés au repos actif : marcher quelques minutes dans votre chambre dès le lendemain favorise la circulation tout en respectant la tension des sutures.",
        "La deuxième semaine est souvent la plus exigeante sur le plan moral : les œdèmes restent présents alors que vous aimeriez déjà reprendre votre rythme habituel. C’est une étape normale de cicatrisation que le Dr Amira Ben Salem détaille toujours avant l’opération.",
        "Dès la quatrième semaine, la posture redevient totalement droite et la majorité des activités quotidiennes reprennent. Le résultat continue de s’affiner jusqu’au sixième voire douzième mois."
      ]
    },
    {
      category: "Après perte de poids",
      time: "6 min de lecture",
      title: "Excès cutané après une perte de poids importante",
      img: "./assets/images/journal-2.webp",
      paragraphs: [
        "Après un amaigrissement massif, la peau ne retrouve pas toujours son élasticité initiale. Avant toute chirurgie de remodelage, nous demandons systématiquement au moins six mois de poids stabilisé ainsi qu’un bilan nutritionnel complet.",
        "Cette patience réduit significativement les risques de désunion cicatricielle et garantit un résultat durable qui ne sera pas compromis par une variation pondérale ultérieure.",
        "Lorsque plusieurs zones sont concernées (abdomen, poitrine, bras, cuisses), le Dr Ben Salem établit un calendrier en deux ou trois temps opératoires sécurisés, espacés de plusieurs mois."
      ]
    },
    {
      category: "Sécurité",
      time: "5 min de lecture",
      title: "Comment vérifier les titres d’un chirurgien en Tunisie",
      img: "./assets/images/journal-3.webp",
      paragraphs: [
        "Première étape : vérifier l’inscription officielle au Conseil National de l’Ordre des Médecins de Tunisie (CNOM) avec la mention explicite de spécialiste en chirurgie plastique, reconstructrice et esthétique.",
        "Deuxième étape : s’assurer que l’intervention se déroule dans une clinique médico-chirurgicale agréée par le Ministère de la Santé, disposant d’une salle de réveil et d’un médecin anesthésiste-réanimateur présent sur toute la durée de l’acte.",
        "Troisième étape : exiger de rencontrer personnellement la chirurgienne qui vous opérera dès la première consultation, accompagnée d’un devis écrit détaillant chaque poste."
      ]
    }
  ];

  const articleModal = document.getElementById("articleModal");
  const articleModalClose = document.getElementById("articleModalClose");

  function openArticleModal(idx) {
    const a = articles[idx];
    if (!a) return;
    document.getElementById("articleModalCat").textContent = a.category;
    document.getElementById("articleModalTime").textContent = a.time;
    document.getElementById("articleModalTitle").textContent = a.title;
    const imgEl = document.getElementById("articleModalImg");
    imgEl.src = a.img;
    imgEl.alt = a.title;
    document.getElementById("articleModalBody").innerHTML = a.paragraphs
      .map((p) => `<p>${p}</p>`)
      .join("");
    articleModal.hidden = false;
    requestAnimationFrame(() => articleModal.classList.add("is-open"));
  }

  function closeArticleModal() {
    if (!articleModal || articleModal.hidden) return;
    articleModal.classList.remove("is-open");
    setTimeout(() => {
      articleModal.hidden = true;
    }, 240);
  }

  document.querySelectorAll(".journal_card").forEach((card) => {
    const idx = Number(card.dataset.article);
    card.addEventListener("click", () => openArticleModal(idx));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openArticleModal(idx);
      }
    });
  });

  articleModalClose.addEventListener("click", closeArticleModal);
  articleModal.addEventListener("click", (e) => {
    if (e.target === articleModal) closeArticleModal();
  });

  /* ------------------------------------------------------------------------
     5. FAQ Topics & Smooth Accordion
     ------------------------------------------------------------------------ */
  const faqData = {
    tarifs: [
      {
        q: "Que couvre exactement le devis remis en consultation ?",
        a: "Chaque devis est entièrement détaillé : honoraires du Dr Amira Ben Salem, frais de clinique et de bloc opératoire aux Berges du Lac II, honoraires du médecin anesthésiste, implants ou vêtements compressifs si nécessaires, ainsi que l’ensemble des consultations de suivi post-opératoire."
      },
      {
        q: "La chirurgie esthétique est-elle prise en charge par la CNAM ou une assurance ?",
        a: "Les interventions purement esthétiques ne sont pas remboursées. En revanche, certains actes à visée réparatrice (réduction mammaire importante, tablier abdominal post-obésité, septorhinoplastie fonctionnelle) peuvent faire l’objet d’une demande d’entente préalable que nous vous aidons à constituer."
      },
      {
        q: "Est-il possible d’échelonner le règlement ?",
        a: "Oui. Le cabinet accepte les cartes bancaires tunisiennes et internationales, les virements bancaires et peut vous orienter vers des solutions de paiement échelonné sur 3 à 12 mois selon votre établissement bancaire."
      },
      {
        q: "Les honoraires de consultation sont-ils déduits ?",
        a: "Oui. Les 180 TND de la première consultation approfondie de 90 minutes sont intégralement déduits du montant global si vous choisissez de réaliser votre intervention."
      },
      {
        q: "Que se passe-t-il si une retouche est nécessaire ?",
        a: "Notre charte est écrite : si une retouche technique justifiée s’avère nécessaire dans les 12 mois suivant l’intervention, les honoraires chirurgicaux du Dr Ben Salem sont offerts."
      }
    ],
    recuperation: [
      {
        q: "Combien de temps avant de reprendre le travail et le sport ?",
        a: "Selon l’intervention, la reprise d’un travail sédentaire s’effectue entre 5 et 14 jours. Les activités sportives modérées reprennent généralement après 4 à 6 semaines, sur feu vert clinique."
      },
      {
        q: "Vais-je passer une nuit à la clinique ?",
        a: "Les gestes courts comme la blépharoplastie se font souvent en ambulatoire (sortie le jour même). Pour une augmentation mammaire, une rhinoplastie ou une abdominoplastie, une à deux nuits en chambre individuelle aux Berges du Lac II assurent un confort et une surveillance optimaux."
      },
      {
        q: "Qui puis-je appeler après l’opération en cas de doute ?",
        a: "Chaque patiente opérée reçoit une ligne directe de suivi post-opératoire joignable jour et nuit pour toute question ou inquiétude durant sa convalescence."
      },
      {
        q: "Combien de visites de suivi sont incluses ?",
        a: "Autant que nécessaire. Nous programmons habituellement des contrôles à J+3, J+10, 1 mois, 3 mois, 6 mois et 1 an — tous inclus dans votre devis initial."
      }
    ],
    securite: [
      {
        q: "Où mon intervention est-elle réalisée ?",
        a: "Toutes les interventions chirurgicales ont lieu au sein d’une clinique privée médico-chirurgicale accréditée aux Berges du Lac II à Tunis, équipée d’un bloc aux normes internationales et d’une unité de surveillance continue."
      },
      {
        q: "Le Dr Amira Ben Salem réalise-t-elle toute l’opération personnellement ?",
        a: "Oui, de la première incision jusqu’aux dernières sutures et au pansement. Aucune étape opératoire n’est déléguée à un assistant ou à un remplaçant."
      },
      {
        q: "Quels sont les principaux risques d’une chirurgie plastique ?",
        a: "Comme tout acte chirurgical, il existe des risques d’hématome, d’infection, de cicatrisation hypertrophique ou liés à l’anesthésie. Tous sont expliqués en détail durant la consultation et prévenus par des protocoles rigoureux."
      },
      {
        q: "Quel bilan est demandé avant le bloc ?",
        a: "Un bilan sanguin complet, une consultation pré-anesthésique obligatoire et, selon l’intervention et l’âge, une imagerie (mammographie, échographie ou électrocardiogramme)."
      }
    ],
    eligibilite: [
      {
        q: "Suis-je une bonne candidate pour l’intervention que j’envisage ?",
        a: "L’éligibilité dépend de votre état de santé général, de la qualité de vos tissus et du réalisme de vos attentes. C’est précisément le rôle de l’examen clinique de 90 minutes."
      },
      {
        q: "Faut-il arrêter de fumer avant une opération ?",
        a: "Oui. Le tabac compromet la microcirculation cutanée et la cicatrisation. Un arrêt strict au minimum 4 semaines avant et 4 semaines après est indispensable pour les interventions à décollement cutané (lifting, abdominoplastie, chirurgie mammaire)."
      },
      {
        q: "Peut-on combiner plusieurs interventions ?",
        a: "Certaines associations cohérentes (comme le Mommy Makeover) sont possibles lorsque la durée opératoire reste sécuritaire. Sinon, nous recommandons de planifier en deux temps distincts."
      }
    ],
    consultation: [
      {
        q: "Combien de temps dure la première consultation ?",
        a: "Nous réservons 90 minutes pour chaque nouvelle consultation chirurgicale afin d’écouter votre demande, réaliser un examen complet et répondre à chaque question sans précipitation."
      },
      {
        q: "Puis-je commencer par une téléconsultation si j’habite hors de Tunis ou à l’étranger ?",
        a: "Tout à fait. Les patientes venant de Sfax, Sousse, d’Europe ou du Maghreb commencent fréquemment par un premier échange en visioconférence avant d’organiser leur séjour à Tunis."
      },
      {
        q: "Que dois-je apporter à mon rendez-vous ?",
        a: "Vos éventuels bilans médicaux récents, la liste de vos traitements en cours et, si vous le souhaitez, les questions que vous avez notées à l’avance."
      },
      {
        q: "Dois-je prendre ma décision le jour même ?",
        a: "Jamais. Vous repartez avec votre devis écrit et prenez tout le temps nécessaire pour réfléchir. Une seconde consultation pré-opératoire est toujours prévue avant de fixer la date."
      }
    ]
  };

  const faqPanels = document.getElementById("faqPanels");
  const faqTopicBtns = document.querySelectorAll("[data-faq-topic]");

  function buildFaqPanels() {
    faqPanels.innerHTML = "";
    Object.entries(faqData).forEach(([topicKey, items], panelIdx) => {
      const panel = document.createElement("div");
      panel.className = "faq_panel" + (panelIdx === 0 ? " is-active" : "");
      panel.dataset.faqPanel = topicKey;

      items.forEach((item) => {
        const wrapper = document.createElement("div");
        wrapper.className = "faq_item";
        wrapper.innerHTML = `
          <button type="button" class="faq_question-btn" aria-expanded="false">
            <span>${item.q}</span>
            <img src="./assets/images/icon-arrow-right.webp" alt="" class="faq_arrow" aria-hidden="true" />
          </button>
          <div class="faq_answer-wrap">
            <div class="faq_answer-inner">
              <p class="faq_answer">${item.a}</p>
            </div>
          </div>
        `;
        const qBtn = wrapper.querySelector(".faq_question-btn");
        qBtn.addEventListener("click", () => {
          const isOpen = wrapper.classList.contains("is-open");
          panel.querySelectorAll(".faq_item.is-open").forEach((openEl) => {
            openEl.classList.remove("is-open");
            openEl.querySelector(".faq_question-btn").setAttribute("aria-expanded", "false");
          });
          if (!isOpen) {
            wrapper.classList.add("is-open");
            qBtn.setAttribute("aria-expanded", "true");
          }
          if (typeof window.ScrollTrigger !== "undefined") {
            setTimeout(() => window.ScrollTrigger.refresh(), 420);
          }
        });
        panel.appendChild(wrapper);
      });

      faqPanels.appendChild(panel);
    });
  }

  buildFaqPanels();

  faqTopicBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const topic = btn.dataset.faqTopic;
      faqTopicBtns.forEach((b) => {
        const active = b.dataset.faqTopic === topic;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      faqPanels.querySelectorAll(".faq_panel").forEach((p) => {
        const active = p.dataset.faqPanel === topic;
        p.classList.toggle("is-active", active);
        if (active && typeof window.gsap !== "undefined" && !reduceMotion) {
          window.gsap.fromTo(
            p.querySelectorAll(".faq_item"),
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: 0.75, stagger: 0.06, ease: "alyssa", overwrite: true }
          );
        }
      });
      if (typeof window.ScrollTrigger !== "undefined") {
        window.ScrollTrigger.refresh();
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Frontend-Only Booking System (ONLY Name, Phone Number, and Dates)
     ------------------------------------------------------------------------ */
  const STORAGE_KEY = "alyssa_tunis_bookings_v1";

  const bookingForm = document.getElementById("bookingForm");
  const nameInput = document.getElementById("bookingName");
  const phoneInput = document.getElementById("bookingPhone");
  const calMonthLabel = document.getElementById("calMonthLabel");
  const calDays = document.getElementById("calDays");
  const calPrev = document.getElementById("calPrev");
  const calNext = document.getElementById("calNext");
  const selectedDatesWrap = document.getElementById("selectedDatesWrap");
  const bookingError = document.getElementById("bookingError");
  const bookingSuccess = document.getElementById("bookingSuccess");
  const bookAnotherBtn = document.getElementById("bookAnotherBtn");
  const savedBookingsSection = document.getElementById("savedBookingsSection");
  const savedBookingsList = document.getElementById("savedBookingsList");

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let viewYear = today.getFullYear();
  let viewMonth = today.getMonth();
  let selectedDates = [];

  const monthFormatter = new Intl.DateTimeFormat("fr-FR", {
    month: "long",
    year: "numeric"
  });

  const dateChipFormatter = new Intl.DateTimeFormat("fr-FR", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric"
  });

  function toISO(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function parseISO(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d);
  }

  function loadBookings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveBookings(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage errors
    }
  }

  function getBookedDateSet() {
    const set = new Set();
    loadBookings().forEach((b) => {
      (b.dates || []).forEach((d) => set.add(d));
    });
    return set;
  }

  function renderSelectedChips() {
    selectedDates.sort();
    if (selectedDates.length === 0) {
      selectedDatesWrap.innerHTML =
        '<span class="booking_date-placeholder">Aucune date sélectionnée</span>';
      return;
    }

    selectedDatesWrap.innerHTML = "";
    selectedDates.forEach((iso) => {
      const chip = document.createElement("span");
      chip.className = "booking_date-chip";
      const label = dateChipFormatter.format(parseISO(iso));
      chip.innerHTML = `<span>${label}</span>`;
      const rm = document.createElement("button");
      rm.type = "button";
      rm.className = "booking_chip-remove";
      rm.setAttribute("aria-label", `Retirer ${label}`);
      rm.textContent = "×";
      rm.addEventListener("click", () => {
        selectedDates = selectedDates.filter((d) => d !== iso);
        renderSelectedChips();
        renderCalendar();
      });
      chip.appendChild(rm);
      selectedDatesWrap.appendChild(chip);
    });
  }

  function renderCalendar() {
    const firstOfMonth = new Date(viewYear, viewMonth, 1);
    calMonthLabel.textContent = monthFormatter.format(firstOfMonth);

    const isCurrentMonth =
      viewYear === today.getFullYear() && viewMonth === today.getMonth();
    calPrev.disabled = isCurrentMonth;

    const maxDate = new Date(today.getFullYear(), today.getMonth() + 12, 1);
    const nextMonthDate = new Date(viewYear, viewMonth + 1, 1);
    calNext.disabled = nextMonthDate > maxDate;

    const startOffset = (firstOfMonth.getDay() + 6) % 7;
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const bookedSet = getBookedDateSet();

    calDays.innerHTML = "";

    for (let i = 0; i < startOffset; i++) {
      const blank = document.createElement("span");
      blank.className = "cal_day is-empty";
      calDays.appendChild(blank);
    }

    const todayISO = toISO(today);

    for (let day = 1; day <= daysInMonth; day++) {
      const d = new Date(viewYear, viewMonth, day);
      const iso = toISO(d);
      const isPast = d < today;
      const isSunday = d.getDay() === 0;
      const isSelected = selectedDates.includes(iso);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cal_day";
      btn.textContent = String(day);
      btn.setAttribute("aria-label", dateChipFormatter.format(d));

      if (iso === todayISO) btn.classList.add("is-today");
      if (isSelected) btn.classList.add("is-selected");
      if (bookedSet.has(iso)) {
        btn.classList.add("is-booked");
        btn.title = "Date déjà réservée dans vos demandes";
      }

      if (isPast || isSunday) {
        btn.disabled = true;
        if (isSunday) btn.title = "Cabinet fermé le dimanche";
      } else {
        btn.addEventListener("click", () => {
          if (selectedDates.includes(iso)) {
            selectedDates = selectedDates.filter((x) => x !== iso);
          } else {
            selectedDates.push(iso);
          }
          hideError();
          renderSelectedChips();
          renderCalendar();
        });
      }

      calDays.appendChild(btn);
    }
  }

  calPrev.addEventListener("click", () => {
    viewMonth -= 1;
    if (viewMonth < 0) {
      viewMonth = 11;
      viewYear -= 1;
    }
    renderCalendar();
  });

  calNext.addEventListener("click", () => {
    viewMonth += 1;
    if (viewMonth > 11) {
      viewMonth = 0;
      viewYear += 1;
    }
    renderCalendar();
  });

  function showError(msg) {
    bookingError.textContent = msg;
    bookingError.classList.add("is-visible");
  }

  function hideError() {
    bookingError.textContent = "";
    bookingError.classList.remove("is-visible");
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderSavedBookings() {
    const list = loadBookings();
    if (list.length === 0) {
      savedBookingsSection.classList.remove("has-items");
      savedBookingsList.innerHTML = "";
      return;
    }

    savedBookingsSection.classList.add("has-items");
    savedBookingsList.innerHTML = "";

    list.forEach((b) => {
      const formattedDates = (b.dates || [])
        .map((iso) => dateChipFormatter.format(parseISO(iso)))
        .join(" · ");

      const row = document.createElement("div");
      row.className = "saved_booking-item";
      row.innerHTML = `
        <div class="saved_booking-info">
          <strong>${escapeHtml(b.name)}</strong> &middot; ${escapeHtml(b.phone)}
          <div class="saved_booking-meta">${escapeHtml(b.ref)} &mdash; ${escapeHtml(formattedDates)}</div>
        </div>
        <button type="button" class="saved_booking-del" data-del-ref="${escapeHtml(b.ref)}">Annuler</button>
      `;

      row.querySelector(".saved_booking-del").addEventListener("click", () => {
        const updated = loadBookings().filter((item) => item.ref !== b.ref);
        saveBookings(updated);
        renderSavedBookings();
        renderCalendar();
      });

      savedBookingsList.appendChild(row);
    });
  }

  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    hideError();

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const digitsOnly = phone.replace(/\D/g, "");

    if (name.length < 2) {
      showError("Veuillez indiquer votre nom complet.");
      nameInput.focus();
      return;
    }

    if (digitsOnly.length < 8) {
      showError("Veuillez indiquer un numéro de téléphone valide (au moins 8 chiffres).");
      phoneInput.focus();
      return;
    }

    if (selectedDates.length === 0) {
      showError("Veuillez sélectionner au moins une date dans le calendrier.");
      return;
    }

    selectedDates.sort();
    const ref = `ALY-TN-${Math.floor(1000 + Math.random() * 9000)}`;
    const record = {
      ref,
      name,
      phone,
      dates: [...selectedDates]
    };

    const existing = loadBookings();
    existing.unshift(record);
    saveBookings(existing);

    const formattedDates = record.dates
      .map((iso) => dateChipFormatter.format(parseISO(iso)))
      .join(", ");

    document.getElementById("confirmRef").textContent = ref;
    document.getElementById("confirmName").textContent = name;
    document.getElementById("confirmPhone").textContent = phone;
    document.getElementById("confirmDates").textContent = formattedDates;

    bookingForm.style.display = "none";
    bookingSuccess.classList.add("is-visible");
    renderSavedBookings();
    renderCalendar();
  });

  bookAnotherBtn.addEventListener("click", () => {
    bookingForm.reset();
    selectedDates = [];
    hideError();
    bookingSuccess.classList.remove("is-visible");
    bookingForm.style.display = "block";
    renderSelectedChips();
    renderCalendar();
    nameInput.focus();
  });

  renderSelectedChips();
  renderCalendar();
  renderSavedBookings();

  /* ------------------------------------------------------------------------
     7. Signature GSAP 3.15 + ScrollTrigger + SplitText Motion System
     Load, scroll-scrubbed parallax, curtain wipes & rising-text reveals
     ------------------------------------------------------------------------ */
  function initMotion() {
    if (
      typeof window.gsap === "undefined" ||
      typeof window.ScrollTrigger === "undefined" ||
      typeof window.SplitText === "undefined"
    ) {
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    const SplitText = window.SplitText;
    const CustomEase = window.CustomEase;

    gsap.registerPlugin(ScrollTrigger, SplitText);
    if (CustomEase) {
      gsap.registerPlugin(CustomEase);
      CustomEase.create("alyssa", "0.625, 0.05, 0, 1");
      CustomEase.create("alyssaSettle", "0.33, 1, 0.68, 1");
    }

    const LUX_EASE = CustomEase ? "alyssa" : "power4.out";
    const SETTLE_EASE = CustomEase ? "alyssaSettle" : "power3.out";
    const isDesktop = window.matchMedia("(min-width: 992px)").matches;

    if (reduceMotion) {
      gsap.set(".home-hero_bg", { scale: 1 });
      return;
    }

    /* --- A. Hero Load Sequence --- */
    const heroTl = gsap.timeline({ defaults: { ease: LUX_EASE } });

    const heroBgImg = document.getElementById("heroBgImage");
    if (heroBgImg) {
      heroTl.fromTo(
        heroBgImg,
        { scale: 1.1 },
        { scale: 1, duration: 3.2, ease: SETTLE_EASE },
        0
      );
    }

    const heroTitle = document.getElementById("heroTitle");
    if (heroTitle) {
      const heroSplit = SplitText.create(heroTitle, {
        type: "lines",
        mask: "lines",
        linesClass: "split-line"
      });
      heroTl.fromTo(
        heroSplit.lines,
        { yPercent: 110 },
        { yPercent: 0, duration: 1.3, stagger: 0.12 },
        0.15
      );
    }

    const heroCopy = document.querySelectorAll(".js-hero-copy");
    if (heroCopy.length) {
      heroTl.fromTo(
        heroCopy,
        { opacity: 0, y: "2rem" },
        { opacity: 1, y: 0, duration: 1.2, stagger: 0.06 },
        0.55
      );
    }

    const heroButtons = document.getElementById("heroButtons");
    if (heroButtons) {
      heroTl.fromTo(
        heroButtons,
        { opacity: 0, y: "2rem" },
        { opacity: 1, y: 0, duration: 1.2 },
        0.8
      );
    }

    /* --- B. Hero Scroll-Scrubbed Parallax (scrub: 0.8) --- */
    const heroSection = document.getElementById("heroSection");
    if (heroSection && isDesktop) {
      const heroScrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: heroSection,
          start: "top top",
          end: "bottom top",
          scrub: 0.8
        }
      });

      heroScrollTl
        .to("#heroBgParallax", { yPercent: 12, ease: "none" }, 0)
        .to("#heroBottom", { y: "-4rem", opacity: 0.3, ease: "none" }, 0)
        .to("#heroList", { y: "-2rem", opacity: 0.3, ease: "none" }, 0);
    }

    /* --- C. Eyebrow Reveal (rotating chevron + rising words) --- */
    document.querySelectorAll('[data-reveal="eyebrow"]').forEach((el) => {
      const icon = el.querySelector(".eyebrow_icon");
      const text = el.querySelector(".eyebrow_text");
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 95%",
          once: true
        }
      });

      if (icon) {
        tl.fromTo(
          icon,
          { opacity: 0, x: "-0.75rem", rotation: -90 },
          { opacity: 1, x: 0, rotation: 0, duration: 1.1, ease: LUX_EASE },
          0
        );
      }

      if (text) {
        const split = SplitText.create(text, {
          type: "words",
          mask: "words",
          wordsClass: "split-word"
        });
        tl.fromTo(
          split.words,
          { yPercent: 110 },
          { yPercent: 0, duration: 1.0, stagger: 0.07, ease: LUX_EASE },
          0.1
        );
      }
    });

    /* --- D. Rising Masked-Line Headings ([data-reveal="lines"] & "enter-lines") --- */
    document
      .querySelectorAll('[data-reveal="lines"], [data-reveal="enter-lines"]')
      .forEach((el) => {
        const isEnter = el.dataset.reveal === "enter-lines";
        const accents = el.querySelectorAll(".text-brand, .text-gold");

        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit(self) {
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: el,
                start: isEnter ? "top bottom" : "top 90%",
                once: true
              }
            });

            tl.fromTo(
              self.lines,
              { yPercent: 110 },
              {
                yPercent: 0,
                duration: 1.3,
                stagger: 0.12,
                ease: LUX_EASE
              },
              0
            );

            if (accents.length) {
              tl.fromTo(
                accents,
                { opacity: 0.3 },
                { opacity: 1, duration: 1.2, ease: "power2.out" },
                0.45
              );
            }

            return tl;
          }
        });
      });

    /* --- E. Display Number Counter Character Rise ("90") --- */
    document.querySelectorAll('[data-reveal="counter"]').forEach((el) => {
      const split = SplitText.create(el, {
        type: "chars",
        mask: "chars",
        charsClass: "split-char"
      });
      gsap.fromTo(
        split.chars,
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.4,
          delay: 0.15,
          stagger: { each: 0.08, from: "end" },
          ease: LUX_EASE,
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true
          }
        }
      );
    });

    /* --- F. Block / Late / Last / Enter Fade-Rise --- */
    const blockSpecs = [
      { sel: '[data-reveal="block"]', start: "top 90%", y: "2rem", dur: 1.2, delay: 0 },
      { sel: '[data-reveal="enter"]', start: "top bottom", y: "2rem", dur: 1.2, delay: 0 },
      { sel: '[data-reveal="late"]', start: "top 90%", y: "2rem", dur: 1.2, delay: 0.3 },
      { sel: '[data-reveal="last"]', start: "top 90%", y: "1.5rem", dur: 1.1, delay: 0.55 }
    ];

    blockSpecs.forEach(({ sel, start, y, dur, delay }) => {
      document.querySelectorAll(sel).forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y },
          {
            opacity: 1,
            y: 0,
            duration: dur,
            delay,
            ease: LUX_EASE,
            scrollTrigger: {
              trigger: el,
              start,
              once: true
            }
          }
        );
      });
    });

    /* --- G. Staggered Children ([data-reveal="stagger"] & "enter-stagger") --- */
    document
      .querySelectorAll('[data-reveal="stagger"], [data-reveal="enter-stagger"]')
      .forEach((container) => {
        const isEnter = container.dataset.reveal === "enter-stagger";
        const children = Array.from(container.children);
        if (!children.length) return;

        gsap.fromTo(
          children,
          { opacity: 0, y: isEnter ? "2rem" : "2.5rem" },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            stagger: isEnter ? 0.1 : 0.12,
            ease: LUX_EASE,
            scrollTrigger: {
              trigger: container,
              start: isEnter ? "top bottom" : "top 90%",
              once: true
            }
          }
        );
      });

    /* --- H. Masked Image Curtain Reveal ([data-reveal="image"]) --- */
    document.querySelectorAll('[data-reveal="image"]').forEach((inner) => {
      const img = inner.querySelector("img");
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: inner.parentElement || inner,
          start: "top 90%",
          once: true
        }
      });

      tl.fromTo(
        inner,
        { yPercent: 100 },
        { yPercent: 0, duration: 1.5, ease: LUX_EASE },
        0
      );

      if (img) {
        tl.fromTo(
          img,
          { yPercent: -100, scale: 1.3 },
          { yPercent: 0, duration: 1.5, ease: LUX_EASE },
          0
        );
        tl.to(img, { scale: 1, duration: 2.2, ease: "power3.out" }, 0);
      }
    });

    /* --- I. Image Zoom Settle ([data-reveal="zoom"]) --- */
    document.querySelectorAll('[data-reveal="zoom"]').forEach((img) => {
      gsap.fromTo(
        img,
        { scale: 1.25 },
        {
          scale: 1,
          duration: 2.4,
          ease: "power3.out",
          scrollTrigger: {
            trigger: img.parentElement || img,
            start: "top 90%",
            once: true
          }
        }
      );
    });

    /* --- J. Scroll-Scrubbed Image Parallax ([data-reveal="parallax"], desktop) --- */
    if (isDesktop) {
      document.querySelectorAll('[data-reveal="parallax"]').forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.18, yPercent: -7 },
          {
            scale: 1.18,
            yPercent: 7,
            ease: "none",
            scrollTrigger: {
              trigger: img.parentElement || img,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8
            }
          }
        );
      });
    }

    /* --- K. Card Scale-Rise ([data-reveal="card"] & "enter-card") --- */
    document
      .querySelectorAll('[data-reveal="card"], [data-reveal="enter-card"]')
      .forEach((card) => {
        const isEnter = card.dataset.reveal === "enter-card";
        gsap.fromTo(
          card,
          { opacity: 0, y: "4rem", scale: 0.94 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.4,
            ease: LUX_EASE,
            scrollTrigger: {
              trigger: card,
              start: isEnter ? "top bottom" : "top 90%",
              once: true
            }
          }
        );
      });

    /* --- L. Scroll-Scrubbed Word-by-Word Read ([data-reveal="read"]) --- */
    document.querySelectorAll('[data-reveal="read"]').forEach((quote) => {
      const split = SplitText.create(quote, {
        type: "words",
        wordsClass: "split-word"
      });

      gsap.fromTo(
        split.words,
        { opacity: 0.15 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: {
            trigger: quote,
            start: "top 80%",
            end: "bottom 50%",
            scrub: 0.8
          }
        }
      );
    });

    /* --- M. Footer Giant Wordmark Center-Out Letter Rise ([data-reveal="wordmark"]) --- */
    document.querySelectorAll('[data-reveal="wordmark"]').forEach((el) => {
      const split = SplitText.create(el, {
        type: "chars",
        mask: "chars",
        charsClass: "split-char"
      });

      gsap.fromTo(
        split.chars,
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.6,
          stagger: { amount: 0.5, from: "center" },
          ease: LUX_EASE,
          scrollTrigger: {
            trigger: el.parentElement || el,
            start: "top 95%",
            once: true
          }
        }
      );
    });

    window.addEventListener("load", () => ScrollTrigger.refresh());
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(initMotion);
  } else {
    window.addEventListener("DOMContentLoaded", initMotion);
  }
})();
