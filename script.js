const categories = [
  {
    name: "Պատմութիւն եւ իմաստ",
    questions: [
      {
        value: 100,
        question: "Բարեկենդանը եկեղեցական տարուան ո՞ր մեծ շրջանին անմիջապէս առաջ կու գայ։",
        answers: ["Մեծ պահքին", "Ծննդեան պահքին", "Հոգեգալստեան շրջանին", "Խաչվերացի շրջանին"],
        correct: 0,
      },
      {
        value: 200,
        question: "Ո՞ր նախադասութիւնը ճիշդ կը ցոյց տայ Բարեկենդանի եւ Մեծ Պահքի կապը։",
        answers: ["Բարեկենդանը ուրախ մուտք մըն է՝ նախքան ինքնազսպումի շրջանը", "Բարեկենդանը Պահքը կը փոխարինէ", "Բարեկենդանը միայն կերակուրի տօն մըն է", "Պահքը կը սկսի Բարեկենդանէն շատ ետք"],
        correct: 0,
      },
      {
        value: 300,
        question: "«Բարեկենդան» բառին իմաստը ո՞ր բացատրութեան հետ աւելի մօտիկ է։",
        answers: ["Կեանքը գոհութեամբ եւ ուրախութեամբ ապրիլ", "Ամէն տեսակ չափ պահելէ հրաժարիլ", "Միայն անձնական հաճոյք փնտռել", "Տօնական խաղերէն ամբողջովին հեռանալ"],
        correct: 0,
      },
      {
        value: 400,
        question: "Ո՞ր տարբերակը կը պահէ Բարեկենդանի երկու երեսը՝ ուրախութիւն եւ հոգեւոր պատրաստութիւն։",
        answers: ["Ուրախ տօն եւ գիտակից պատրաստութիւն Մեծ Պահքին", "Միայն զուարճանքի օր առանց իմաստի", "Միայն լուռ ու տխուր օր", "Միայն մրցում եւ յաղթանակ"],
        correct: 0,
      },
      {
        value: 500,
        question: "Դպրոցին մէջ ո՞ր ծրագիրը լաւագոյնս կը փոխանցէ Բարեկենդանի խոր իմաստը։",
        answers: ["Խաղ, երգ, սեղան եւ կարճ մեկնաբանութիւն՝ Պահքի անցումին մասին", "Միայն տարազի ցուցադրութիւն", "Միայն տեսական դաս առանց մասնակցութեան", "Միայն պարգեւատրում եւ միաւորներ"],
        correct: 0,
      },
    ],
  },
  {
    name: "Սովորութիւններ եւ դիմակներ",
    questions: [
      {
        value: 100,
        question: "Բարեկենդանի դիմակաւորման հիմնական նպատակը ո՞րն է։",
        answers: ["Կերպարանափոխութեամբ տօնական ուրախութիւն ստեղծել", "Բժշկական պաշտպանութիւն ապահովել", "Դասարանին լռութիւն պարտադրել", "Քննութիւն վերահսկել"],
        correct: 0,
      },
      {
        value: 200,
        question: "Դիմակներով խաղերու ընթացքին մարդիկ սովորաբար ո՞ր դերակատարումն ունին։",
        answers: ["Ժամանակաւոր դերեր կ'առնեն եւ խմբովին կը մասնակցին", "Միայն դիտորդ կը մնան", "Միայն մասնագէտ դերասաններ կը խաղան", "Երեխաները չեն մասնակցիր"],
        correct: 0,
      },
      {
        value: 300,
        question: "Հիւր այցելելն ու հիւրասիրելը համայնքին մէջ ի՞նչ կը զօրացնէ։",
        answers: ["Վստահութիւն, կապ եւ փոխօգնութիւն", "Մրցակցային թշնամութիւն", "Մարդոց մեկուսացում", "Միայն նիւթական հաշիւ"],
        correct: 0,
      },
      {
        value: 400,
        question: "Դիմակը Բարեկենդանին ինչո՞վ աւելի նշանակալից է, քան պարզ զարդը։",
        answers: ["Թոյլ կու տայ խաղով դեր փոխել եւ միտք արտայայտել", "Միայն դէմքը ծածկելու գործիք է", "Պարտադիր եկեղեցական իր մըն է", "Միայն մանկական խաղալիք է"],
        correct: 0,
      },
      {
        value: 500,
        question: "Ո՞ր կանոնը դպրոցական Բարեկենդանը կը պահէ եւ՛ ուրախ, եւ՛ յարգալից։",
        answers: ["Կատակ՝ առանց անձնական ծաղրի կամ վիրաւորանքի", "Ամէն տեսակի ծաղր թոյլատրել", "Դիմակները լրիւ արգիլել", "Միայն լուռ քայլերթ ընել"],
        correct: 0,
      },
    ],
  },
  {
    name: "Ուտեստներ եւ սեղան",
    questions: [
      {
        value: 100,
        question: "Ինչո՞ւ Բարեկենդանի սեղանը սովորաբար առատ կ'ըլլայ։",
        answers: ["Տօնական հաւաքի եւ Պահքէն առաջ միասնական ուրախութեան համար", "Որպէսզի ուտելիքը չօգտագործուի", "Միայն ցուցադրութեան համար", "Քանի որ Պահք գոյութիւն չունի"],
        correct: 0,
      },
      {
        value: 200,
        question: "Գաթան Բարեկենդանի սեղանին վրայ ի՞նչ կը խորհրդանշէ աւելի շատ։",
        answers: ["Տան հիւրընկալութիւն եւ աւանդական համեր", "Խիստ արգելքներու շրջան", "Արագ սնունդի մրցում", "Օտար ծովամթերք"],
        correct: 0,
      },
      {
        value: 300,
        question: "Պահքէն առաջ կազմուած ճաշացանկը ո՞ր նկարագրութեամբ աւելի ճիշդ է։",
        answers: ["Բազմազան եւ տօնական՝ կիսման շեշտով", "Միայն ջուր եւ աղ", "Միայն հացի մէկ տեսակ", "Միայն հում մթերք"],
        correct: 0,
      },
      {
        value: 400,
        question: "Սեղանը ինչպէ՞ս կրնայ նաեւ կրթական իմաստ ունենալ, ոչ միայն ուտելու։",
        answers: ["Ուտելիքը բաժնել, բացատրել աւանդոյթը, եւ բոլորին ներգրաւել", "Ամէնքս առանձին ուտել առանց խօսելու", "Միայն մէկ հոգիի համար սեղան դնել", "Ուտելիքը չմատուցել"],
        correct: 0,
      },
      {
        value: 500,
        question: "Ո՞ր միջոցառումը միաժամանակ կը ներկայացնէ տօնական առատութիւն եւ Պահքի պատրաստութիւն։",
        answers: ["Միասնական սեղան եւ մտածուած կարճ բացատրութիւն", "Միայն արագ ուտելու մրցում", "Միայն դասախօսութիւն առանց սեղանի", "Ուտելիքի ամբողջական արգելք"],
        correct: 0,
      },
    ],
  },
  {
    name: "Խաղեր, երգ ու պար",
    questions: [
      {
        value: 100,
        question: "Բարեկենդանի երգն ու պարը համայնքին մէջ ի՞նչ դեր կ'ունենան։",
        answers: ["Մարդիկ կը միացնեն եւ ուրախ մթնոլորտ կը ստեղծեն", "Քննութիւնները կը փոխարինեն", "Մարդիկը իրարմէ կը հեռացնեն", "Լռութիւն կը պարտադրեն"],
        correct: 0,
      },
      {
        value: 200,
        question: "Տօնական երաժշտութեան ո՞ր նկարագրութիւնն է աւելի յարմար։",
        answers: ["Ռիթմիկ ու շարժուն, որ խմբային մասնակցութիւն հեշտացնէ", "Շատ դանդաղ եւ անշարժ", "Միայն մեներգ առանց մասնակցութեան", "Երկար լռութիւններով"],
        correct: 0,
      },
      {
        value: 300,
        question: "Երեխաներու խաղերը ե՞րբ լաւագոյն կրթական արդիւնքը կու տան։",
        answers: ["Երբ կան կանոն, համագործակցութիւն եւ բոլորին մասնակցութիւն", "Երբ միայն ամէնէն ուժեղը կը յաղթէ", "Երբ խաղը լրիւ անհատական է", "Երբ շատերը միայն դիտեն"],
        correct: 0,
      },
      {
        value: 400,
        question: "Դպրոցական Բարեկենդանի համար ո՞ր ծրագրային կառուցուածքն է աւելի հաւասարակշռուած։",
        answers: ["Բացատրութիւն + խաղ + երգ/պար + կարճ ամփոփում", "Միայն երկար դասախօսութիւն", "Միայն աղմկոտ մրցում առանց կանոններու", "Միայն պասիւ դիտում"],
        correct: 0,
      },
      {
        value: 500,
        question: "Ուսուցիչը ինչպէ՞ս կրնայ խաղը դարձնել եւ՛ ուրախ, եւ՛ արդար բոլորին համար։",
        answers: ["Միաւոր տալ նաեւ համագործակցութեան, յարգալից վարքին եւ փոխօգնութեան", "Միայն ամենարագ խումբը պարգեւատրել", "Ծաղրանքը թոյլ տալ մրցումին համար", "Խաղերը ընդհանրապէս դադրեցնել"],
        correct: 0,
      },
    ],
  },
  {
    name: "Բառապաշար եւ վարք",
    questions: [
      {
        value: 100,
        question: "Բարեկենդանի մէջ «դիմակ» բառը առաջին հերթին ի՞նչ կը նշանակէ։",
        answers: ["Կերպարանափոխութեան խաղային միջոց", "Թուաբանական գործիք", "Քարտէսային նշան", "Տեխնիկական սարք"],
        correct: 0,
      },
      {
        value: 200,
        question: "Լրացուր. «Տօնին մարդիկ սովորաբար ___ եւ ___»։",
        answers: ["կը երգեն եւ կը պարեն", "կը վիճին եւ կը բաժնուին", "կը լռեն եւ կը հեռանան", "կը փակուին ու չեն մասնակցիր"],
        correct: 0,
      },
      {
        value: 300,
        question: "Ո՞ր նախադասութիւնը աւելի յարմար է Բարեկենդանի դասարանային մթնոլորտին։",
        answers: ["Մենք ուրախ կը խաղանք, բայց իրար կը յարգենք", "Յաղթելու համար վիրաւորելը ընդունելի է", "Ամէն մարդ թող մինակ մնայ", "Կանոնները կարեւոր չեն"],
        correct: 0,
      },
      {
        value: 400,
        question: "Ո՞ր վարքականոնը կը պաշտպանի եւ՛ ուրախութիւնը, եւ՛ արդարութիւնը։",
        answers: ["Բոլորը կը մասնակցին, իրար կը լսեն, եւ չեն ծաղրեր", "Արագները միայն որոշեն", "Յաղթողը կրնայ կանոն խախտել", "Միայն ուսուցիչը խաղայ"],
        correct: 0,
      },
      {
        value: 500,
        question: "Ո՞ր ամփոփ միտքը Բարեկենդանի ամբողջ իմաստը աւելի լաւ կը ներկայացնէ։",
        answers: ["Ուրախ տօն, որ կը միացնէ մարդիկը եւ կը սորվեցնէ յարգանք", "Միայն ուտելու օր մըն է", "Միայն մրցակցութիւն է", "Դպրոցին մէջ կիրառելի չէ"],
        correct: 0,
      },
    ],
  },
];

function randomizeAnswerOrder() {
  categories.forEach((category) => {
    category.questions.forEach((question) => {
      const indexedAnswers = question.answers.map((text, index) => ({
        text,
        isCorrect: index === question.correct,
      }));

      for (let i = indexedAnswers.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [indexedAnswers[i], indexedAnswers[j]] = [indexedAnswers[j], indexedAnswers[i]];
      }

      question.answers = indexedAnswers.map((item) => item.text);
      question.correct = indexedAnswers.findIndex((item) => item.isCorrect);
    });
  });
}

randomizeAnswerOrder();

const boardEl = document.querySelector(".board");
const categoriesEl = document.getElementById("categories");
const gridEl = document.getElementById("grid");
const boardMessageEl = document.getElementById("boardMessage");
const modal = document.getElementById("modal");
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const modalMeta = document.getElementById("modalMeta");
const hintEl = document.getElementById("hint");
const startBtn = document.getElementById("startBtn");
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
let questionTimerId = null;
let timeLeft = 60;
let timerExpired = false;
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

function clearQuestionTimer() {
  if (questionTimerId) {
    clearInterval(questionTimerId);
    questionTimerId = null;
  }
}

function updateModalMeta(category, question) {
  modalMeta.innerHTML = `<span>${category.name} · ${question.value} միաւոր</span><span class="timer">${timeLeft}s</span>`;
}

function startQuestionTimer(category, question) {
  clearQuestionTimer();
  timeLeft = 60;
  timerExpired = false;
  updateModalMeta(category, question);

  questionTimerId = setInterval(() => {
    timeLeft -= 1;
    updateModalMeta(category, question);

    if (timeLeft <= 0) {
      clearQuestionTimer();
      timerExpired = true;
      const buttons = Array.from(answersEl.querySelectorAll(".answer"));
      buttons.forEach((btn) => (btn.disabled = true));
      hintEl.textContent = "Ժամանակը վերջացաւ։ Այս հարցին միաւոր չկայ։";
      if (activeCard) {
        activeCard.classList.add("used");
      }
      advanceTeam();
      setTimeout(closeQuestion, 900);
    }
  }, 1000);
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
  questionEl.textContent = question.question;
  answersEl.innerHTML = "";
  startQuestionTimer(category, question);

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
  if (timerExpired || !activeCard) return;
  clearQuestionTimer();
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
  clearQuestionTimer();
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  activeCard = null;
  timerExpired = false;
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






