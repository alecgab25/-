const categories = [
  {
    name: "Պատմութիւն եւ իմաստ",
    questions: [
      {
        value: 100,
        question: "Բարեկենդանը հիմնականում ո՞ր շրջանին անմիջապես նախորդող տօնն է։",
        answers: ["Մեծ պահքին", "Սուրբ Ծննդյան շաբաթին", "Պայծառակերպութեան պահքին", "Խաչվերացի աւարտին"],
        correct: 0,
      },
      {
        value: 200,
        question: "Ո՞ր ձեւակերպումն է աւելի ճիշտ բացատրում Բարեկենդանի եւ պահքի կապը։",
        answers: ["Ուրախ եւ համախմբված մուտք դեպի կարգապահ հոգեւոր շրջան", "Պահքը չեղարկելու հնարք", "Գարնան օրացուցային տօն առանց հոգեւոր իմաստի", "Միայն խոհարարական ցուցահանդես"],
        correct: 0,
      },
      {
        value: 300,
        question: "«Բարեկենդան» հասկացութեան «բարի կյանք» իմաստը տօնի շրջանակում ո՞ր մեկնաբանութեանն է աւելի մոտ։",
        answers: ["Կյանքի շնորհների համար երախտագիտութիւն եւ համատեղ ուրախութիւն", "Անսահման սպառման խրախուսում", "Միայն անհատական հաճույք", "Խաղերից լիակատար հրաժարում"],
        correct: 0,
      },
      {
        value: 400,
        question: "Ո՞ր տարբերակն է լաւագույնս արտահայտում Բարեկենդանի գաղափարական հաւասարակշռութիւնը։",
        answers: ["Ուրախ տօն + ներքին պատրաստութիւն ապաշխարութեան շրջանի համար", "Միայն զվարճանք առանց արժեքային շերտի", "Միայն տխրութիւն առանց տօնականութեան", "Պարտադիր մրցակցային պայքար"],
        correct: 0,
      },
      {
        value: 500,
        question: "Դպրոցական միջոցառման համար ո՞ր որոշումն է ամենաճշգրիտ, եթե նպատակը տօնի իմաստը խորքով փոխանցելն է։",
        answers: ["Կապել խաղը, սեղանը եւ բացատրութիւնը՝ ինչպես ուրախութիւնը նախապատրաստում է պահքի գիտակից մեկնարկին", "Միայն տարազային ցուցադրութիւն անել", "Միայն տեսական դաս անել առանց մասնակցային մասի", "Միայն մրցանակաբաշխութիւն կազմակերպել"],
        correct: 0,
      },
    ],
  },
  {
    name: "Սովորութիւններ եւ դիմակներ",
    questions: [
      {
        value: 100,
        question: "Բարեկենդանի դիմակաւորման ամենահիմնական նպատակը ո՞րն է։",
        answers: ["Խաղային կերպարանափոխութիւն եւ տօնական մթնոլորտ", "Բժշկական անվտանգութիւն", "Դասարանի լռեցում", "Քննութեան վերահսկում"],
        correct: 0,
      },
      {
        value: 200,
        question: "Համայնքային ներկայացումներում դիմակների կիրառումը սովորաբար ինչպիսի՞ դերաբաշխում է ստեղծում։",
        answers: ["Ժամանակաւոր դերափոխութիւն, հումոր եւ մասնակցութիւն", "Խիստ հիերարխիա եւ միայն հանդիսատես", "Միայն մասնագիտական դերասանների ելույթ", "Խաղերի ամբողջական արգելք"],
        correct: 0,
      },
      {
        value: 300,
        question: "Տնայցերի ու հյուրասիրութեան աւանդույթը սոցիալական առումով ո՞ր ֆունկցիան է աւելի ուժեղացնում։",
        answers: ["Վստահութեան ցանցը եւ փոխօգնութեան մշակոյթը", "Խմբերի մեկուսացումը", "Մրցակցային թշնամանքը", "Միայն ֆինանսական հաշվարկը"],
        correct: 0,
      },
      {
        value: 400,
        question: "Ո՞ր տարբերակում է դիմակի խորհրդանիշը մեկնաբանված աւելի խորքային։",
        answers: ["Այն թույլ է տալիս անվտանգ խաղային տարածքում քննադատել առօրեան եւ վերաիմաստաւորել դերերը", "Այն միայն դեմքը ծածկելու գործիք է", "Այն եկեղեցական պարտադիր պարագա է", "Այն բացառապես երեխաների խաղալիք է"],
        correct: 0,
      },
      {
        value: 500,
        question: "Եթե դպրոցը ուզում է պահել աւանդույթը, բայց խուսափել ծաղրից ու վիրաւորանքից, ո՞ր կանոնադրութիւնն է ամենաճշգրիտ։",
        answers: ["Դիմակաւորում + հումոր, բայց առանց անձնական վիրաւորանքի՝ արժանապատվութեան պահպանումով", "Ամեն տեսակի ծաղր թույլատրել", "Դիմակները լիովին արգելել", "Միայն լուռ շարքով քայլել"],
        correct: 0,
      },
    ],
  },
  {
    name: "Ուտեստներ եւ սեղան",
    questions: [
      {
        value: 100,
        question: "Ինչո՞ւ է Բարեկենդանի սեղանը սովորաբար առատ։",
        answers: ["Տօնական համատեղ ուրախութեան եւ պահքից առաջ ընտանեկան հաւաքի համար", "Որպեսզի ուտելիքը չօգտագործվի", "Միայն ցուցադրութեան համար", "Քանի որ պահքը վերացված է"],
        correct: 0,
      },
      {
        value: 200,
        question: "Գաթան տօնական համատեքստում ո՞ր գաղափարին է աւելի համապատասխան։",
        answers: ["Ընտանեկան հյուրընկալութիւն եւ աւանդական համերի շարունակութիւն", "Պահքային խիստ սահմանափակում", "Արագ սննդի մրցույթ", "Ծովային ուտեստների հատուկ տեսակ"],
        correct: 0,
      },
      {
        value: 300,
        question: "Պահքից առաջ կազմվող ճաշացանկում ո՞ր ընտրութիւնն է աւելի բնորոշ Բարեկենդանին։",
        answers: ["Բազմազան եւ հագեցած ուտեստներ՝ համայնքային կիսման շեշտով", "Միայն ջուր եւ աղ", "Միայն մեկ տեսակի հաց", "Միայն հում բանջարեղեն"],
        correct: 0,
      },
      {
        value: 400,
        question: "Ո՞ր մոտեցումն է ճիշտ, եթե նպատակն է սեղանով փոխանցել «կիսել եւ միասին լինել» արժեքը։",
        answers: ["Պատրաստել տարբեր ուտեստներ, բաժանել խմբերով եւ բացատրել աւանդույթի իմաստը", "Ամենքին առանձին-առանձին ուտեցնել առանց շփման", "Միայն մեկ հոգու համար հատուկ սեղան", "Ուտելիքը պահել, բայց չմատուցել"],
        correct: 0,
      },
      {
        value: 500,
        question: "Դասարանը պէտք է ընտրի միջոցառում, որը միաժամանակ ցույց է տալիս տօնական առատութիւն եւ պահքի նախապատրաստութիւն. ո՞ր տարբերակն է լաւագույնը։",
        answers: ["Համայնքային սեղան + կարճ բացատրութիւն՝ ինչպես երախտագիտութեամբ անցնել ինքնակարգապահ շրջանի", "Միայն սննդի մրցույթ առանց բացատրութեան", "Միայն տեսական դաս առանց սեղանի", "Սննդի արգելք Բարեկենդանի օրը"],
        correct: 0,
      },
    ],
  },
  {
    name: "Խաղեր, երգ ու պար",
    questions: [
      {
        value: 100,
        question: "Բարեկենդանի երգն ու պարը ամենապարզ մակարդակում ի՞նչ դեր ունեն։",
        answers: ["Միաւորում են մարդկանց եւ բարձրացնում տօնական տրամադրութիւնը", "Փոխարինում են դպրոցական քննութիւնները", "Նպաստում են մենակացմանը", "Պարտադրում են լռութիւն"],
        correct: 0,
      },
      {
        value: 200,
        question: "Ո՞ր նկարագրութիւնն է աւելի համապատասխան տօնական երաժշտութեան շարժիչ բնույթին։",
        answers: ["Ռիթմիկ, մասնակցային եւ շրջանային շարժման համար հարմար", "Ծայրաստիճան դանդաղ եւ անշարժ", "Միայն մենակատարի լսողական ելույթ", "Լռութեան երկար դադարներ"],
        correct: 0,
      },
      {
        value: 300,
        question: "Երեխաների խաղերը ե՞րբ են աւելի համապատասխան Բարեկենդանի կրթական նպատակին։",
        answers: ["Երբ կան համագործակցային կանոններ, դերաբաշխում եւ բոլորի մասնակցութիւն", "Երբ միայն մեկ «ուժեղ» խաղացող է գործում", "Երբ խաղը լրիվ անհատական է", "Երբ մնացածը միայն դիտում են"],
        correct: 0,
      },
      {
        value: 400,
        question: "Ո՞ր ծրագրային կազմն է աւելի հաւասարակշռված դպրոցական Բարեկենդանի համար։",
        answers: ["Կարճ բացատրութիւն + խմբային խաղ + երգ/պար + ամփոփում", "Միայն երկար դասախոսութիւն", "Միայն աղմկոտ մրցույթ առանց կանոնների", "Միայն պասիվ դիտում"],
        correct: 0,
      },
      {
        value: 500,
        question: "Դասարանի մեջ հակասութիւն կար. ուսուցիչը ուզում է խաղը դարձնել եւ՛ ուրախ, եւ՛ ներառական. ո՞ր մեթոդն է ամենաարդյունաւետը։",
        answers: ["Միաւորներ տալ ոչ միայն արագութեանը, այլեւ համագործակցութեանը, փոխօգնութեանը եւ յարգալից վարքագծին", "Միայն արագ խումբին պարգեւատրել", "Թույլատրել ծաղրանքը մրցակցութեան համար", "Խաղերը ամբողջութեամբ չեղարկել"],
        correct: 0,
      },
    ],
  },
  {
    name: "Բառապաշար եւ վարք",
    questions: [
      {
        value: 100,
        question: "«Դիմակ» բառը Բարեկենդանի համատեքստում ամենից առաջ ի՞նչ է նշանակում։",
        answers: ["Կերպարանափոխութեան խաղային միջոց", "Մաթեմատիկական գործիք", "Քարտեզագրական նշան", "Տեխնիկական սարք"],
        correct: 0,
      },
      {
        value: 200,
        question: "Լրացրո՛ւ ճիշտ տարբերակը. «Տօնին մարդիկ սովորաբար ___ եւ ___»։",
        answers: ["երգում են եւ պարում են", "վիճում են եւ բաժանվում են", "լռում են եւ հեռանում են", "փակվում են ու չեն մասնակցում"],
        correct: 0,
      },
      {
        value: 300,
        question: "Ո՞ր նախադասութիւնն է լեզվական եւ արժեքային առումով ամենաճիշտը տօնի միջաւայրի համար։",
        answers: ["«Մենք խաղում ենք ուրախ, բայց յարգանքով եւ փոխօգնութեամբ»։", "«Յաղթելու համար կրնայ վիրաւորել»։", "«Ամեն մարդ թող մենակ մնա»։", "«Կանոնները կարեւոր չեն»։"],
        correct: 0,
      },
      {
        value: 400,
        question: "Ո՞ր տարբերակում է վարքականոնի ձեւակերպումը ամենահստակ եւ կիրառելի դասարանի համար։",
        answers: ["«Մասնակցում ենք բոլորս, լսում ենք իրար, չենք ծաղրում, օգնում ենք հետ մնացողներին»։", "«Արագները թող որոշեն ամեն բան»։", "«Յաղթող խումբը կարող է խախտել կանոնները»։", "«Միայն ուսուցիչը խաղա, աշակերտները դիտեն»։"],
        correct: 0,
      },
      {
        value: 500,
        question: "Ո՞ր ամփոփ դատողութիւնն է ամենաամբողջականը՝ միաւորելով բառապաշար, վարք եւ տօնի իմաստ։",
        answers: ["Բարեկենդանը լեզվի, վարքի եւ աւանդույթի համադրված փորձառութիւն է, որտեղ ուրախութիւնը ուղեկցվում է յարգանքով", "Բարեկենդանը միայն ուտելու օր է", "Բարեկենդանը միայն բեմականացված մրցույթ է", "Բարեկենդանը դպրոցում կիրառելի չէ"],
        correct: 0,
      },
    ],
  },
];const boardEl = document.querySelector(".board");
const categoriesEl = document.getElementById("categories");
const gridEl = document.getElementById("grid");
const boardMessageEl = document.getElementById("boardMessage");
const modal = document.getElementById("modal");
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const modalMeta = document.getElementById("modalMeta");
const hintEl = document.getElementById("hint");
const startBtn = document.getElementById("startBtn");
const closeModal = document.getElementById("closeModal");
const restartBtn = document.getElementById("restartBtn");
const teamNameInput = document.getElementById("teamName");
const addTeamBtn = document.getElementById("addTeam");
const teamListEl = document.getElementById("teamList");
const nextTeamBtn = document.getElementById("nextTeam");
const deleteTeamBtn = document.getElementById("deleteTeam");
const activeTeamEl = document.getElementById("activeTeam");

let teams = [];
let currentTeamIndex = 0;
let activeCard = null;
let gameStarted = false;
let selectedTeamIndex = null;
const teamNamePattern = /^[\u0531-\u058F\s-]+$/;
const translitMap = [
  { latin: "tch", arm: "ճ" },
  { latin: "sh", arm: "շ" },
  { latin: "ch", arm: "չ" },
  { latin: "dz", arm: "ձ" },
  { latin: "ts", arm: "ց" },
  { latin: "gh", arm: "ղ" },
  { latin: "kh", arm: "խ" },
  { latin: "rr", arm: "ռ" },
  { latin: "ev", arm: "եւ" },
];
const translitSingles = {
  a: "ա",
  b: "բ",
  g: "գ",
  d: "դ",
  e: "ե",
  z: "զ",
  y: "յ",
  t: "տ",
  j: "ժ",
  i: "ի",
  l: "լ",
  x: "ք",
  c: "ց",
  k: "կ",
  h: "հ",
  m: "մ",
  n: "ն",
  o: "օ",
  p: "պ",
  r: "ր",
  s: "ս",
  v: "վ",
  u: "ու",
  f: "ֆ",
  q: "ք",
};

function applyCase(char, isUpper) {
  return isUpper ? char.toUpperCase() : char;
}

function transliterateLatinToArmenian(value) {
  let output = "";
  let i = 0;
  while (i < value.length) {
    const char = value[i];
    const lower = value.slice(i).toLowerCase();
    const isUpper = char >= "A" && char <= "Z";
    let matched = false;

    for (const entry of translitMap) {
      if (lower.startsWith(entry.latin)) {
        output += applyCase(entry.arm, isUpper);
        i += entry.latin.length;
        matched = true;
        break;
      }
    }

    if (matched) {
      continue;
    }

    const lowerChar = char.toLowerCase();
    if (Object.prototype.hasOwnProperty.call(translitSingles, lowerChar)) {
      output += applyCase(translitSingles[lowerChar], isUpper);
      i += 1;
      continue;
    }

    output += char;
    i += 1;
  }
  return output;
}

function normalizeTeamName(value) {
  const transliterated = transliterateLatinToArmenian(value);
  return transliterated
    .replace(/[^\u0531-\u058F\s-]/g, "")
    .replace(/\s+/g, " ")
    .trimStart();
}

function updateBoardMessage() {
  if (teams.length === 0) {
    boardMessageEl.textContent =
      "Աւելացրէ խումբեր, ապա սեղմէ «Սկսիլ խաղը»՝ հարցերը տեսնելու համար։";
    return;
  }

  if (!gameStarted) {
    boardMessageEl.textContent =
      "Խումբերը պատրաստ են։ Սեղմէ «Սկսիլ խաղը»՝ խաղը սկսելու համար։";
    return;
  }
}

function updateBoardVisibility() {
  const shouldShowBoard = gameStarted && teams.length > 0;
  boardEl.classList.toggle("locked", !shouldShowBoard);

  if (shouldShowBoard) {
    renderBoard();
  } else {
    categoriesEl.innerHTML = "";
    gridEl.innerHTML = "";
    updateBoardMessage();
  }
}

function renderTeams() {
  teamListEl.innerHTML = "";
  if (teams.length === 0) {
    activeTeamEl.textContent = "Ակտիվ խումբ՝ —";
    return;
  }

  teams.forEach((team, index) => {
    const row = document.createElement("div");
    row.className = "team selectable";
    if (index === currentTeamIndex) {
      row.classList.add("active");
    }
    if (index === selectedTeamIndex) {
      row.classList.add("selected");
    }
    row.innerHTML = `<span>${team.name}</span><span>${team.score}</span>`;
    row.addEventListener("click", () => {
      selectedTeamIndex = index;
      hintEl.textContent = `${team.name} ընտրուած է։ Կրնայք ջնջել խումբը։`;
      renderTeams();
    });
    teamListEl.appendChild(row);
  });

  activeTeamEl.textContent = `Ակտիվ խումբ՝ ${teams[currentTeamIndex].name}`;
}

function advanceTeam() {
  if (teams.length === 0) return;
  currentTeamIndex = (currentTeamIndex + 1) % teams.length;
  renderTeams();
}

function renderBoard() {
  categoriesEl.innerHTML = "";
  gridEl.innerHTML = "";
  categoriesEl.style.gridTemplateColumns = `repeat(${categories.length}, minmax(160px, 1fr))`;
  gridEl.style.gridTemplateColumns = `repeat(${categories.length}, minmax(160px, 1fr))`;

  categories.forEach((category) => {
    const catEl = document.createElement("div");
    catEl.className = "category";
    catEl.textContent = category.name;
    categoriesEl.appendChild(catEl);
  });

  const maxQuestionCount = Math.max(
    ...categories.map((category) => category.questions.length)
  );

  for (let qIndex = 0; qIndex < maxQuestionCount; qIndex += 1) {
    categories.forEach((category, catIndex) => {
      const question = category.questions[qIndex];
      if (!question) {
        const spacer = document.createElement("div");
        spacer.className = "card used";
        spacer.textContent = "";
        spacer.disabled = true;
        spacer.setAttribute("aria-hidden", "true");
        gridEl.appendChild(spacer);
        return;
      }

      const card = document.createElement("button");
      card.className = "card";
      card.textContent = `${question.value}`;
      card.dataset.cat = catIndex;
      card.dataset.q = qIndex;
      card.addEventListener("click", () => openQuestion(card, category, question));
      gridEl.appendChild(card);
    });
  }
}

function openQuestion(card, category, question) {
  if (teams.length === 0) {
    hintEl.textContent = "Նախ աւելացրէ խումբեր, ապա սկսէ խաղը։";
    return;
  }

  if (!gameStarted) {
    hintEl.textContent = "Նախ սեղմէ «Սկսիլ խաղը»՝ հարցերը բացելու համար։";
    return;
  }

  if (card.classList.contains("used")) {
    hintEl.textContent = "Այս հարցը արդէն օգտագործուած է։";
    return;
  }

  activeCard = card;
  modalMeta.textContent = `${category.name} · ${question.value} միաւոր`;
  questionEl.textContent = question.question;
  answersEl.innerHTML = "";

  question.answers.forEach((answer, index) => {
    const btn = document.createElement("button");
    btn.className = "answer";
    btn.textContent = `${index + 1}. ${answer}`;
    btn.addEventListener("click", () => handleAnswer(btn, question, index));
    answersEl.appendChild(btn);
  });

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function handleAnswer(button, question, index) {
  const buttons = Array.from(answersEl.querySelectorAll(".answer"));
  buttons.forEach((btn) => (btn.disabled = true));

  const isCorrect = index === question.correct;
  if (isCorrect) {
    button.classList.add("correct");
    teams[currentTeamIndex].score += question.value;
    hintEl.textContent = "Ճիշդ է։ Խումբը ստացաւ միաւորներ։";
  } else {
    button.classList.add("wrong");
    buttons[question.correct].classList.add("correct");
    hintEl.textContent = "Սխալ է։ Ճիշդ պատասխանը նշուեցաւ։";
  }

  activeCard.classList.add("used");
  advanceTeam();
  setTimeout(closeQuestion, 1200);
}

function closeQuestion() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  activeCard = null;
}

startBtn.addEventListener("click", () => {
  if (teams.length === 0) {
    hintEl.textContent = "Նախ աւելացրէ խումբեր, ապա սեղմէ «Սկսիլ խաղը»։";
    updateBoardVisibility();
    return;
  }

  gameStarted = true;
  teams = teams.map((team) => ({ ...team, score: 0 }));
  currentTeamIndex = 0;
  renderTeams();
  hintEl.textContent = teams.length
    ? "Խաղը սկսած է։ Ընտրէք առաջին հարցը։"
    : "Նախ աւելացրէ խումբեր։";
  updateBoardVisibility();
});

restartBtn.addEventListener("click", () => {
  if (teams.length === 0) {
    hintEl.textContent = "Նախ աւելացրէ խումբեր, ապա սեղմէ «Սկսիլ խաղը»։";
    updateBoardVisibility();
    return;
  }

  gameStarted = true;
  teams = teams.map((team) => ({ ...team, score: 0 }));
  currentTeamIndex = 0;
  renderTeams();
  hintEl.textContent = teams.length
    ? "Խաղը վերագործարկուեցաւ։ Ընտրէք նոր հարց։"
    : "Նախ աւելացրէ խումբեր։";
  updateBoardVisibility();
  closeQuestion();
});

closeModal.addEventListener("click", closeQuestion);
modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeQuestion();
  }
});

addTeamBtn.addEventListener("click", () => {
  const name = normalizeTeamName(teamNameInput.value.trim());
  if (!name) {
    teamNameInput.focus();
    return;
  }
  if (!teamNamePattern.test(name)) {
    hintEl.textContent = "Խումբի անունը պէտք է հայերէն տառերով ըլլայ։";
    teamNameInput.focus();
    return;
  }
  teams.push({ name, score: 0 });
  teamNameInput.value = "";
  currentTeamIndex = 0;
  selectedTeamIndex = null;
  renderTeams();
  hintEl.textContent = "Խումբը աւելցուած է։ Կրնայք սկսիլ խաղը։";
  updateBoardVisibility();
});

teamNameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTeamBtn.click();
  }
});

teamNameInput.addEventListener("input", () => {
  const normalized = normalizeTeamName(teamNameInput.value);
  if (normalized !== teamNameInput.value) {
    teamNameInput.value = normalized;
    teamNameInput.setSelectionRange(normalized.length, normalized.length);
  }
});

nextTeamBtn.addEventListener("click", () => {
  advanceTeam();
  hintEl.textContent = teams.length
    ? "Ակտիվ խումբը փոխուած է։"
    : "Նախ աւելացրէ խումբեր։";
});

deleteTeamBtn.addEventListener("click", () => {
  if (teams.length === 0) {
    hintEl.textContent = "Ջնջելու համար խումբ չկայ։";
    return;
  }

  if (selectedTeamIndex === null) {
    hintEl.textContent = "Նախ ընտրէք խումբը, ապա սեղմէ «Ջնջել խումբը»։";
    return;
  }

  teams.splice(selectedTeamIndex, 1);

  if (teams.length === 0) {
    currentTeamIndex = 0;
    selectedTeamIndex = null;
    gameStarted = false;
    renderTeams();
    updateBoardVisibility();
    hintEl.textContent = "Խումբերը ջնջուած են։ Աւելացրէ նոր խումբ։";
    return;
  }

  if (selectedTeamIndex < currentTeamIndex) {
    currentTeamIndex -= 1;
  }

  if (currentTeamIndex >= teams.length) {
    currentTeamIndex = 0;
  }

  selectedTeamIndex = null;
  renderTeams();
  updateBoardVisibility();
  hintEl.textContent = "Խումբը ջնջուած է։";
});

updateBoardVisibility();
renderTeams();





