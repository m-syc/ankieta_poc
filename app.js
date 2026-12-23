const ENDPOINT_URL = "https://script.google.com/macros/s/AKfycby8riLm6vU7F9dMEIizQzYXL6tIlnkB2xVKbG1ibBSkGHeXXluf9ELzCcMzAiqHEHzSCA/exec";
const DRAFT_KEY = "termoforma_draft_v2";
const FORM_URL = "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=DQSIkWdsW0yxEjajBLZtrQAAAAAAAAAAAANAAcGJTwJUMElWS1VSSllJTzhRTEZKMDBKNjVDODMxNC4u";

const sections = [
  {
    title: "Informacje podstawowe",
    description: "Na początek kilka danych pozwalających oznaczyć zgłoszenie i rozpoznać charakter budynku.",
    questions: [
      {
        id: "q1",
        label: "Numer wniosku (3 ostatnie cyfry numeru telefonu i numer domu, np. 123-45)",
        type: "text",
        placeholder: "np. 123-45",
        hint: "Wpisz trzy ostatnie cyfry telefonu, a po myślniku numer domu. Nie podawaj pełnego numeru telefonu."
      },
      {
        id: "q2",
        label: "Typ budynku",
        type: "radio",
        options: ["Wolnostojący", "Bliźniak", "Szeregowy"],
        other: true,
        wide: true,
        hint: "Wybierz układ budynku względem sąsiednich budynków. Jeśli żadna opcja nie pasuje, wybierz „Inne” i opisz sytuację."
      },
      {
        id: "q3",
        label: "Rok budowy budynku",
        type: "number",
        placeholder: "np. 1998",
        min: 1800,
        max: 2100,
        suffix: "rok",
        hint: "Jeśli znasz dokładny rok, wpisz go. Przybliżona data jest również pomocna."
      }
    ]
  },
  {
    title: "Charakterystyka budynku",
    description: "Podstawowe informacje o wysokości pomieszczeń i obecności kondygnacji podziemnej.",
    questions: [
      {
        id: "q4",
        label: "Wysokość parteru (cm)",
        type: "number",
        placeholder: "np. 270",
        min: 150,
        max: 1000,
        suffix: "cm",
        hint: "Podaj wysokość od podłogi do sufitu. Jeżeli pomieszczenia mają różną wysokość, wpisz typową wartość."
      },
      {
        id: "q5",
        label: "Piwnica",
        type: "radio",
        options: ["Tak", "Nie"],
        hint: "Wybierz „Tak” także wtedy, gdy piwnica znajduje się pod częścią budynku."
      }
    ]
  },
  {
    title: "Powierzchnie i wentylacja",
    description: "Te dane pomagają oszacować kubaturę i potrzeby cieplne w różnych częściach budynku.",
    questions: [
      {
        id: "q6",
        label: "Powierzchnia użytkowa budynku (m²)",
        type: "number",
        placeholder: "np. 145",
        min: 1,
        step: "0.1",
        suffix: "m²",
        hint: "Podaj powierzchnię wszystkich użytkowych kondygnacji. Najlepszym źródłem będzie rzut, dokumentacja lub akt własności."
      },
      {
        id: "q7",
        label: "Powierzchnia ogrzewana do temperatury ok. 20°C (m²)",
        type: "number",
        placeholder: "np. 130",
        min: 0,
        step: "0.1",
        suffix: "m²",
        hint: "Uwzględnij pokoje, kuchnię, łazienki i pozostałe przestrzenie ogrzewane do komfortowej temperatury."
      },
      {
        id: "q8",
        label: "Powierzchnia ogrzewana do temperatury poniżej 12°C, np. garaż (m²)",
        type: "number",
        placeholder: "np. 25",
        min: 0,
        step: "0.1",
        suffix: "m²",
        hint: "Podaj powierzchnię garażu, kotłowni lub innych pomieszczeń utrzymywanych w niższej temperaturze. Jeśli takich miejsc nie ma, wpisz 0."
      },
      {
        id: "q9",
        label: "Kubatura budynku (m³)",
        type: "number",
        placeholder: "np. 380",
        min: 1,
        step: "0.1",
        suffix: "m³",
        hint: "Kubaturę można obliczyć, mnożąc powierzchnię ogrzewaną przez wysokość pomieszczeń. Wartość przybliżona wystarczy."
      },
      {
        id: "q10",
        label: "Rodzaj wentylacji w budynku",
        type: "radio",
        options: ["Grawitacyjna / naturalna", "Mechaniczna wywiewna", "Mechaniczna z odzyskiem ciepła (rekuperacja)"],
        other: true,
        wide: true,
        hint: "Wentylacja grawitacyjna zwykle korzysta z kratek i pionów wywiewnych. Rekuperacja wymaga centrali wentylacyjnej i kanałów nawiewno-wywiewnych."
      }
    ]
  },
  {
    title: "Przegrody budynku",
    description: "Opisz warstwy materiałowe, ich grubość oraz zakres wykonanej termomodernizacji.",
    questions: [
      {
        id: "q11",
        label: "Podłoga na gruncie / w piwnicy nieogrzewanej: materiały i ich grubości",
        type: "materials",
        addLabel: "Dodaj materiał",
        materialPlaceholder: "np. beton, jastrych, posadzka",
        hint: "Dodaj każdą warstwę osobno, zaczynając np. od betonu. Grubość wpisuj w centymetrach."
      },
      {
        id: "q12",
        label: "Podłoga na gruncie / w piwnicy nieogrzewanej: rodzaj ocieplenia i jego grubość (cm)",
        type: "materials",
        addLabel: "Dodaj ocieplenie",
        materialPlaceholder: "np. styropian EPS 100",
        hint: "Szukaj informacji w projekcie lub na pozostawionych etykietach płyt. Każdy materiał ocieplenia dodaj osobno."
      },
      {
        id: "q13",
        label: "Ściany zewnętrzne: materiały i ich grubości (cm)",
        type: "materials",
        addLabel: "Dodaj materiał",
        materialPlaceholder: "np. pustak ceramiczny, cegła",
        hint: "Podaj materiał konstrukcyjny i warstwy elewacyjne, np. pustak, cegła lub beton komórkowy. Każdy materiał możesz wpisać w osobnej linii."
      },
      {
        id: "q14",
        label: "Ściany zewnętrzne: rodzaj ocieplenia i jego grubość (cm)",
        type: "materials",
        addLabel: "Dodaj ocieplenie",
        materialPlaceholder: "np. styropian grafitowy, wełna",
        hint: "Podaj materiał ocieplenia i łączną grubość. Możliwe przykłady to styropian, styropian grafitowy lub wełna mineralna."
      },
      {
        id: "q15",
        label: "Strop nad ogrzewaną kondygnacją: materiał i jego grubość (cm)",
        type: "materials",
        addLabel: "Dodaj materiał",
        materialPlaceholder: "np. żelbet",
        hint: "Dotyczy stropu graniczącego z kolejnym poziomem ogrzewanego budynku lub poddasza. Jeśli masz projekt, wykorzystaj grubość z przekroju."
      },
      {
        id: "q16",
        label: "Strop nad ogrzewaną kondygnacją: rodzaj ocieplenia i jego grubość (cm)",
        type: "materials",
        addLabel: "Dodaj ocieplenie",
        materialPlaceholder: "np. wełna mineralna",
        hint: "Podaj materiał, który ogranicza ucieczkę ciepła przez strop lub dach, oraz jego łączną grubość."
      },
      {
        id: "q17",
        label: "Strop nad nieogrzewaną piwnicą: materiał, ocieplenie i grubości (cm)",
        type: "materials",
        addLabel: "Dodaj warstwę",
        materialPlaceholder: "np. żelbet, styropian",
        hint: "Dodaj kolejno konstrukcję i każdą warstwę ocieplenia. Jeżeli pytanie nie dotyczy budynku, pozostaw puste pola."
      },
      {
        id: "q18",
        label: "Skosy dachowe: materiał i jego grubość (cm)",
        type: "materials",
        addLabel: "Dodaj materiał",
        materialPlaceholder: "np. płyta OSB, płyta gipsowa",
        hint: "Dodaj osobno warstwy konstrukcyjne pochyłego dachu. Jeżeli budynek ma płaski dach, pozostaw puste pola."
      },
      {
        id: "q19",
        label: "Skosy dachowe: rodzaj ocieplenia i jego grubość (cm)",
        type: "materials",
        addLabel: "Dodaj ocieplenie",
        materialPlaceholder: "np. wełna mineralna między krokwiami",
        hint: "Uwzględnij ocieplenie między krokwiami i ewentualne dodatkowe warstwy ocieplenia."
      },
      {
        id: "q20",
        label: "Rok termomodernizacji budynku (podłoga, ściany, strop, dach)",
        type: "text",
        placeholder: "np. ściany 2020, dach 2018",
        hint: "Wymień rok i zakres prac. Jeśli termomodernizacji nie wykonano, wpisz rok budowy budynku."
      }
    ]
  },
  {
    title: "Okna i drzwi",
    description: "Liczba, wymiary i parametry otworów zewnętrznych wpływają na straty ciepła.",
    questions: [
      {
        id: "q21",
        label: "Ile jest drzwi zewnętrznych w budynku?",
        type: "radio",
        options: ["1", "2", "3"],
        other: true,
        wide: true,
        hint: "Policz wszystkie drzwi prowadzące bezpośrednio na zewnątrz, także wejścia do garażu."
      },
      {
        id: "q22",
        label: "Drzwi zewnętrzne: parametry każdego zestawu",
        type: "doors",
        hint: "Dodaj każdy komplet drzwi osobno. Jeśli współczynnik U nie jest znany, pozostaw to pole puste."
      },
      {
        id: "q23",
        label: "Ile jest okien zewnętrznych w budynku?",
        type: "number",
        placeholder: "np. 12",
        min: 0,
        hint: "Policz zestawy okienne według osobnych otworów w ścianie. Duże okno wieloskrzydłowe licz jako jedno, jeśli stanowi jeden zestaw."
      },
      {
        id: "q24",
        label: "Rodzaj okien",
        type: "radio",
        options: ["Jednoszybowe", "Dwuszybowe", "Trzyszybowe", "Różne rodzaje"],
        wide: true,
        hint: "Wybierz liczbę szyb tworzących pakiet. W opisach okien często stosuje się zapisy 1-szybowe, 2-szybowe lub 3-szybowe."
      },
      {
        id: "q25",
        label: "Materiał ram okiennych",
        type: "radio",
        options: ["PCV", "Drewno", "Aluminium"],
        other: true,
        wide: true,
        hint: "Jeżeli w domu występują różne rodzaje ram, wybierz materiał dominujący i doprecyzuj różnice w polu „Inne”."
      },
      {
        id: "q26",
        label: "Okna zewnętrzne: parametry każdego zestawu",
        type: "windows",
        hint: "Podaj wysokość i szerokość każdego zestawu. Jeśli jest wiele identycznych okien, możesz zapisać ich liczbę i wspólne parametry."
      }
    ]
  },
  {
    title: "Instalacja CO",
    description: "Informacje o odbiornikach ciepła, parametrach pracy i układzie obiegów grzewczych.",
    questions: [
      {
        id: "q27",
        label: "Rodzaj instalacji grzewczej (CO)",
        type: "radio",
        options: ["Podłogowa", "Grzejnikowa", "Podłogowa i grzejnikowa"],
        other: true,
        wide: true,
        hint: "Wybierz układ występujący w większości ogrzewanych pomieszczeń. Jeśli instalacje są mieszane, zaznacz odpowiednią opcję."
      },
      {
        id: "q28",
        label: "Temperatura robocza instalacji CO (°C)",
        type: "text",
        placeholder: "np. zasilanie 45°C / powrót 35°C",
        hint: "Temperaturę można odczytać z automatyki źródła ciepła lub dokumentacji projektowej. Najlepiej podać temperaturę zasilania i powrotu."
      },
      {
        id: "q29",
        label: "Moc instalacji grzewczej (kW)",
        type: "number",
        placeholder: "np. 10,5",
        min: 0,
        step: "0.1",
        suffix: "kW",
        hint: "Szukaj wartości w projekcie wykonawczym lub audycie energetycznym. Jeżeli znasz tylko nominalną moc obecnego kotła, możesz ją podać."
      },
      {
        id: "q30",
        label: "Rok wykonania instalacji CO",
        type: "number",
        placeholder: "np. 2017",
        min: 1900,
        max: 2100,
        hint: "Podaj rok montażu instalacji. Jeśli instalacja była przebudowywana etapami, wpisz orientacyjny rok najnowszej większej modernizacji."
      },
      {
        id: "q31",
        label: "Liczba obiegów grzewczych",
        type: "radio",
        options: ["1", "2", "3"],
        other: true,
        wide: true,
        hint: "Obieg to oddzielna trasa zasilania i powrotu sterowana np. własną pompą lub zaworem. Policz obiegi w rozdzielaczu lub kotłowni."
      },
      {
        id: "q32",
        label: "Czy w instalacji CO jest bufor (nie mylić z zasobnikiem CWU)?",
        type: "radio",
        options: ["Tak", "Nie"],
        hint: "Bufor jest zbiornikiem magazynującym wodę instalacji centralnego ogrzewania. Zasobnik ciepłej wody użytkowej zasila krany i nie należy go liczyć jako bufora."
      }
    ]
  },
  {
    title: "Ciepła woda użytkowa",
    description: "Dane o przygotowaniu ciepłej wody, liczbie osób i istniejącym zasobniku.",
    questions: [
      {
        id: "q33",
        label: "Źródło ciepła do ciepłej wody użytkowej (CWU)",
        type: "radio",
        options: ["Kocioł gazowy", "Kocioł na paliwo stałe", "Kocioł olejowy", "Podgrzewacz elektryczny"],
        other: true,
        wide: true,
        hint: "Wybierz urządzenie, które obecnie podgrzewa wodę do kranów. Jeśli działa kilka źródeł, opisz je w polu „Inne”."
      },
      {
        id: "q34",
        label: "Liczba osób korzystających z ciepłej wody użytkowej",
        type: "radio",
        options: ["1", "2", "3", "4", "5"],
        other: true,
        wide: true,
        hint: "Podaj typową liczbę domowników korzystających z instalacji na co dzień."
      },
      {
        id: "q35",
        label: "Rok montażu źródła ciepła do CWU",
        type: "number",
        placeholder: "np. 2018",
        min: 1900,
        max: 2100,
        hint: "Jeżeli instalacja jest połączona z kotłem, użyj roku montażu kotła. Dla osobnego podgrzewacza podaj rok jego instalacji."
      },
      {
        id: "q36",
        label: "Czy w instalacji CWU jest cyrkulacja?",
        type: "radio",
        options: ["Tak", "Nie"],
        hint: "Cyrkulacja powoduje, że ciepła woda pojawia się przy punktach poboru w krótkim czasie i zwykle działa za pomocą dodatkowej pompy i rury powrotnej."
      },
      {
        id: "q37",
        label: "Pojemność zasobnika CWU (litry)",
        type: "number",
        placeholder: "np. 200",
        min: 0,
        step: "1",
        suffix: "l",
        hint: "Pojemność jest często podana na tabliczce znamionowej zasobnika lub w instrukcji urządzenia. Jeżeli zasobnika nie ma, wpisz 0."
      },
      {
        id: "q38",
        label: "Czy planowana jest wymiana zasobnika CWU?",
        type: "radio",
        options: ["Tak", "Nie"],
        hint: "Uwzględnij planowaną wymianę w najbliższym przedsięwzięciu remontowym lub modernizacji źródła ciepła."
      },
      {
        id: "q39",
        label: "Materiał rur instalacji CWU",
        type: "radio",
        options: ["Miedź", "Stal", "Plastik / PP", "PEX"],
        other: true,
        wide: true,
        hint: "Podaj materiał rur prowadzących do i od źródła ciepłej wody. Jeżeli użyto kilku materiałów, opisz je w polu „Inne”."
      }
    ]
  },
  {
    title: "Uwagi i podsumowanie",
    description: "Dodaj informacje, których nie dało się przypisać do wcześniejszych pytań.",
    questions: [
      {
        id: "q40",
        label: "Dodatkowe uwagi o budynku lub instalacji",
        type: "textarea",
        placeholder: "np. wcześniejsze zalania, trwające osuszanie, remont instalacji...",
        hint: "Opisz zdarzenia i cechy, które mogą wpływać na pracę przyszłego systemu, np. wilgoć, modernizacje, planowany rozkład pomieszczeń."
      },
      {
        id: "q41",
        label: "Dodatkowe uwagi ogólne, notatki",
        type: "textarea",
        placeholder: "Miejsce na inne ważne informacje...",
        hint: "Możesz dopisać pytania, zastrzeżenia lub informacje, które warto uwzględnić przy rozmowie technicznej."
      }
    ]
  }
];

const totalQuestions = sections.reduce((total, section) => total + section.questions.length, 0);
const questionById = new Map(
  sections.flatMap((section) => section.questions.map((question) => [question.id, question]))
);

const repeaterFields = {
  materials: [
    {
      key: "material",
      label: "Materiał / warstwa",
      placeholder: "np. beton, styropian, żelbet",
      wide: true
    },
    {
      key: "thickness",
      label: "Grubość (cm)",
      type: "number",
      placeholder: "np. 12",
      min: 0,
      step: "0.1"
    }
  ],
  doors: [
    { key: "material", label: "Materiał", placeholder: "np. stal, PCV, drewno" },
    { key: "thickness", label: "Grubość (cm)", type: "number", placeholder: "np. 7", min: 0, step: "0.1" },
    { key: "width", label: "Szerokość (m)", type: "number", placeholder: "np. 0,9", min: 0, step: "0.01" },
    { key: "height", label: "Wysokość (m)", type: "number", placeholder: "np. 2,1", min: 0, step: "0.01" },
    { key: "year", label: "Rok montażu", type: "number", placeholder: "np. 2019", min: 1900, max: 2100 },
    { key: "uValue", label: "Współczynnik U", type: "number", placeholder: "np. 1,1", min: 0, step: "0.01" },
    { key: "notes", label: "Dodatkowe informacje", placeholder: "np. drzwi do garażu", wide: true }
  ],
  windows: [
    { key: "width", label: "Szerokość (m)", type: "number", placeholder: "np. 1,4", min: 0, step: "0.01" },
    { key: "height", label: "Wysokość (m)", type: "number", placeholder: "np. 1,5", min: 0, step: "0.01" },
    { key: "year", label: "Rok montażu", type: "number", placeholder: "np. 2020", min: 1900, max: 2100 },
    {
      key: "glazing",
      label: "Rodzaj pakietu",
      type: "select",
      options: ["Jednoszybowe", "Dwuszybowe", "Trzyszybowe"]
    },
    { key: "uValue", label: "Współczynnik U", type: "number", placeholder: "np. 0,9", min: 0, step: "0.01" },
    {
      key: "direction",
      label: "Kierunek świata",
      type: "select",
      options: ["Północ", "Południe", "Wschód", "Zachód", "Północny wschód", "Południowy wschód", "Południowy zachód", "Północny zachód"]
    },
    { key: "quantity", label: "Liczba identycznych zestawów", type: "number", placeholder: "np. 3", min: 1, step: "1" },
    { key: "notes", label: "Dodatkowe informacje", placeholder: "np. okna balkonowe", wide: true }
  ]
};

let answers = {};
let currentSection = 0;
let toastTimeout;
let submittedPayload = null;

const elements = {
  form: document.getElementById("surveyForm"),
  questionList: document.getElementById("questionList"),
  sectionList: document.getElementById("sectionList"),
  sectionTitle: document.getElementById("sectionTitle"),
  sectionDescription: document.getElementById("sectionDescription"),
  stepLabel: document.getElementById("stepLabel"),
  stepBadge: document.getElementById("stepBadge"),
  backButton: document.getElementById("backButton"),
  nextButton: document.getElementById("nextButton"),
  progressPercent: document.getElementById("progressPercent"),
  progressBar: document.getElementById("progressBar"),
  progressTrack: document.querySelector(".progress-track"),
  answeredCount: document.getElementById("answeredCount"),
  formView: document.getElementById("formView"),
  successView: document.getElementById("successView"),
  reviewDialog: document.getElementById("reviewDialog"),
  closeReviewButton: document.getElementById("closeReviewButton"),
  editAnswersButton: document.getElementById("editAnswersButton"),
  submitButton: document.getElementById("submitButton"),
  submitButtonText: document.getElementById("submitButtonText"),
  reviewAnsweredCount: document.getElementById("reviewAnsweredCount"),
  reviewCompletedSections: document.getElementById("reviewCompletedSections"),
  reviewNote: document.getElementById("reviewNote"),
  reviewSections: document.getElementById("reviewSections"),
  clearDraftButton: document.getElementById("clearDraftButton"),
  clearDialog: document.getElementById("clearDialog"),
  cancelClearButton: document.getElementById("cancelClearButton"),
  confirmClearButton: document.getElementById("confirmClearButton"),
  downloadButton: document.getElementById("downloadButton"),
  restartButton: document.getElementById("restartButton"),
  toast: document.getElementById("toast")
};

function loadDraft() {
  try {
    const draft = JSON.parse(localStorage.getItem(DRAFT_KEY));
    if (draft && typeof draft.answers === "object") {
      answers = draft.answers;
      currentSection = Number.isInteger(draft.currentSection)
        ? Math.min(Math.max(draft.currentSection, 0), sections.length - 1)
        : 0;
    }
  } catch {
    localStorage.removeItem(DRAFT_KEY);
    showToast("Nie udało się odczytać szkicu. Rozpoczynasz od pustej ankiety.", true);
  }
}

function saveDraft() {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify({
      answers,
      currentSection,
      savedAt: new Date().toISOString()
    }));
  } catch {
    showToast("Przeglądarka nie może zapisać szkicu. Nie zamykaj tej karty do czasu wysłania.", true);
  }
}

function hasAnswer(questionId) {
  const value = answers[questionId];
  if (Array.isArray(value)) {
    return value.some((row) => Object.values(row).some((entry) => String(entry ?? "").trim() !== ""));
  }
  if (typeof value === "string" && value.trim()) {
    return true;
  }
  return value !== undefined && value !== null && value !== "" && typeof value !== "string";
}

function answeredInSection(section) {
  return section.questions.filter((question) => {
    if (!hasAnswer(question.id)) {
      return false;
    }
    return answers[question.id] !== "other" || hasAnswer(`${question.id}_other`);
  }).length;
}

function totalAnswered() {
  return sections.reduce((total, section) => total + answeredInSection(section), 0);
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function renderNavigation() {
  elements.sectionList.replaceChildren();
  sections.forEach((section, index) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    const number = createElement("span", "nav-number", String(index + 1).padStart(2, "0"));
    const title = createElement("span", "nav-title", section.title);
    const count = answeredInSection(section);
    const countLabel = createElement("span", "nav-count", `${count}/${section.questions.length}`);

    button.type = "button";
    button.dataset.section = index;
    button.setAttribute("aria-label", `${index + 1}. ${section.title}, ${count} z ${section.questions.length} odpowiedzi`);
    if (index === currentSection) button.setAttribute("aria-current", "step");
    button.append(number, title, countLabel);
    item.append(button);
    elements.sectionList.append(item);
  });
}

function renderQuestion(question) {
  const card = createElement("article", "question-card");
  const header = createElement("div", "question-card__header");
  const label = createElement("h3", "question-label");
  const questionNumber = createElement("span", "question-number", `${question.id.slice(1).padStart(2, "0")} `);
  const hintButton = createElement("button", "hint-button");
  const hintIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const hintCircle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  const hintPath = document.createElementNS("http://www.w3.org/2000/svg", "path");

  label.append(questionNumber, document.createTextNode(question.label));
  if (question.suffix) {
    const suffix = createElement("span", "optional-note", ` Jednostka: ${question.suffix}`);
    label.append(suffix);
  }

  hintIcon.setAttribute("viewBox", "0 0 24 24");
  hintIcon.setAttribute("aria-hidden", "true");
  hintCircle.setAttribute("cx", "12");
  hintCircle.setAttribute("cy", "12");
  hintCircle.setAttribute("r", "9");
  hintPath.setAttribute("d", "M9.8 9a2.3 2.3 0 0 1 4.5.7c0 1.8-2.3 2-2.3 3.6M12 17h.01");
  hintIcon.append(hintCircle, hintPath);
  hintButton.type = "button";
  hintButton.setAttribute("aria-expanded", "false");
  hintButton.setAttribute("aria-controls", `${question.id}-hint`);
  hintButton.append(hintIcon, document.createTextNode("Wskazówka"));

  const hint = createElement("div", "hint", question.hint);
  hint.id = `${question.id}-hint`;
  hint.hidden = true;

  header.append(label, hintButton);
  card.append(header, hint);

  if (question.type === "radio") {
    card.append(renderRadioOptions(question));
  } else if (repeaterFields[question.type]) {
    card.append(renderRepeater(question));
  } else {
    const field = document.createElement(question.type === "textarea" ? "textarea" : "input");
    field.className = "field";
    field.id = question.id;
    field.name = question.id;
    field.placeholder = question.placeholder || "Wpisz odpowiedź";
    field.value = answers[question.id] ?? "";
    field.dataset.question = question.id;
    if (question.type === "number") {
      field.type = "number";
      field.inputMode = "decimal";
      if (question.min !== undefined) field.min = question.min;
      if (question.max !== undefined) field.max = question.max;
      if (question.step !== undefined) field.step = question.step;
    } else if (question.type === "text") {
      field.type = "text";
    } else {
      field.rows = 3;
    }
    card.append(field);
  }

  const optionalNote = createElement("p", "optional-note", "Możesz pominąć to pytanie.");
  card.append(optionalNote);
  return card;
}

function renderRadioOptions(question) {
  const wrapper = createElement("div", "radio-question");
  const options = createElement("div", question.wide ? "option-grid option-grid--wide" : "option-grid");
  const allOptions = [...question.options];
  if (question.other) allOptions.push("Inne");

  allOptions.forEach((optionText, index) => {
    const value = optionText === "Inne" ? "other" : optionText;
    const label = createElement("label", "option");
    const input = document.createElement("input");
    const mark = createElement("span", "radio-mark");
    const text = createElement("span", "", optionText);

    input.type = "radio";
    input.name = question.id;
    input.value = value;
    input.id = `${question.id}-${index}`;
    input.checked = answers[question.id] === value;
    input.dataset.question = question.id;
    label.append(input, mark, text);
    options.append(label);
  });
  wrapper.append(options);

  if (question.other) {
    const other = document.createElement("input");
    other.type = "text";
    other.className = "field other-field";
    other.id = `${question.id}_other`;
    other.name = `${question.id}_other`;
    other.placeholder = "Opisz inną odpowiedź";
    other.value = answers[`${question.id}_other`] ?? "";
    other.hidden = answers[question.id] !== "other";
    other.dataset.question = `${question.id}_other`;
    wrapper.append(other);
  }

  return wrapper;
}

function getRepeaterRows(question) {
  const savedValue = answers[question.id];
  if (Array.isArray(savedValue) && savedValue.length > 0) {
    return savedValue;
  }
  if (typeof savedValue === "string" && savedValue.trim()) {
    return [{ [question.type === "materials" ? "material" : "notes"]: savedValue }];
  }
  return [{}];
}

function renderRepeater(question) {
  const wrapper = createElement("div", "repeater");
  const rows = getRepeaterRows(question);
  const fields = repeaterFields[question.type];
  const itemName = question.type === "doors" ? "Drzwi" : question.type === "windows" ? "Okno" : "Materiał";

  rows.forEach((row, rowIndex) => {
    const rowElement = createElement("div", `repeater-row repeater-row--${question.type}`);
    const rowHeader = createElement("div", "repeater-row__header");
    const rowTitle = createElement("strong", "", question.type === "materials" ? `${itemName} ${rowIndex + 1}` : `${itemName} ${rowIndex + 1}`);
    const removeButton = createElement("button", "repeater-remove", "Usuń");

    removeButton.type = "button";
    removeButton.dataset.repeaterRemove = question.id;
    removeButton.dataset.rowIndex = rowIndex;
    removeButton.setAttribute("aria-label", `Usuń ${itemName.toLowerCase()} ${rowIndex + 1}`);
    rowHeader.append(rowTitle, removeButton);

    if (rows.length === 1) {
      removeButton.disabled = true;
      removeButton.title = "Pozostaw przynajmniej jeden pusty wiersz";
    }

    const fieldGrid = createElement("div", "repeater-fields");
    fields.forEach((field) => {
      const fieldWrapper = createElement(
        "label",
        `repeater-field${field.wide ? " repeater-field--wide" : ""}`
      );
      const labelText = createElement("span", "repeater-field__label", field.label);
      const input = document.createElement(field.type === "select" ? "select" : "input");
      const inputId = `${question.id}-${rowIndex}-${field.key}`;

      input.className = "field";
      input.id = inputId;
      input.dataset.repeaterQuestion = question.id;
      input.dataset.rowIndex = rowIndex;
      input.dataset.field = field.key;
      if (field.type === "select") {
        const placeholderOption = document.createElement("option");
        placeholderOption.value = "";
        placeholderOption.textContent = "Wybierz…";
        input.append(placeholderOption);
        field.options.forEach((optionText) => {
          const option = document.createElement("option");
          option.value = optionText;
          option.textContent = optionText;
          input.append(option);
        });
      } else {
        input.type = field.type || "text";
        input.placeholder = field.key === "material" && question.materialPlaceholder
          ? question.materialPlaceholder
          : field.placeholder || "";
        if (field.min !== undefined) input.min = field.min;
        if (field.max !== undefined) input.max = field.max;
        if (field.step !== undefined) input.step = field.step;
        if (field.type === "number") input.inputMode = "decimal";
      }
      input.value = row[field.key] ?? "";
      fieldWrapper.htmlFor = inputId;
      fieldWrapper.append(labelText, input);
      fieldGrid.append(fieldWrapper);
    });

    rowElement.append(rowHeader, fieldGrid);
    wrapper.append(rowElement);
  });

  const addButton = createElement("button", "repeater-add", question.addLabel || `Dodaj ${itemName.toLowerCase()}`);
  addButton.type = "button";
  addButton.dataset.repeaterAdd = question.id;
  addButton.setAttribute("aria-label", question.addLabel || `Dodaj ${itemName.toLowerCase()}`);
  wrapper.append(addButton);
  return wrapper;
}

function renderSection(scrollToPanel = false) {
  const section = sections[currentSection];
  elements.sectionTitle.textContent = section.title;
  elements.sectionDescription.textContent = section.description;
  elements.stepLabel.textContent = `Krok ${currentSection + 1} z ${sections.length}`;
  elements.stepBadge.textContent = String(currentSection + 1);
  elements.questionList.replaceChildren(...section.questions.map(renderQuestion));
  elements.backButton.hidden = currentSection === 0;
  elements.nextButton.firstChild.textContent = currentSection === sections.length - 1 ? "Sprawdź i wyślij " : "Dalej ";
  renderNavigation();
  updateProgress();
  saveDraft();

  if (scrollToPanel) {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelector(".survey-panel").scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start"
    });
  }
}

function updateProgress() {
  const answered = totalAnswered();
  const percent = Math.round((answered / totalQuestions) * 100);
  elements.progressPercent.textContent = `${percent}%`;
  elements.answeredCount.textContent = answered;
  elements.progressBar.style.width = `${percent}%`;
  elements.progressTrack.setAttribute("aria-valuenow", String(percent));
}

function updateOtherField(questionId) {
  const otherField = document.getElementById(`${questionId}_other`);
  if (!otherField) return;
  otherField.hidden = answers[questionId] !== "other";
  if (!otherField.hidden) {
    otherField.focus();
  }
}

function showReview() {
  const answered = totalAnswered();
  const completedSections = sections.filter((section) => answeredInSection(section) > 0).length;
  const unanswered = totalQuestions - answered;

  elements.reviewAnsweredCount.textContent = answered;
  elements.reviewCompletedSections.textContent = completedSections;
  elements.reviewNote.textContent = unanswered > 0
    ? `Pozostało ${unanswered} pytań bez odpowiedzi. Możesz je pominąć i wysłać dostępne informacje.`
    : "Uzupełniono wszystkie pytania. Możesz teraz wysłać ankietę.";

  elements.reviewSections.replaceChildren();
  sections.forEach((section) => {
    const count = answeredInSection(section);
    const row = createElement("div", "review-row");
    const label = createElement("div");
    const countLabel = createElement("span", "review-row__count", `${count} z ${section.questions.length}`);
    label.append(
      createElement("strong", "", section.title),
      createElement("span", "", count === 0 ? "Sekcja pominięta" : "Dane zostały uzupełnione")
    );
    row.append(label, countLabel);
    elements.reviewSections.append(row);
  });
  elements.reviewDialog.showModal();
}

function buildPayload() {
  const answerList = [];
  sections.forEach((section) => {
    section.questions.forEach((question) => {
      let value = answers[question.id] ?? "";
      if (value === "other") value = answers[`${question.id}_other`] ?? "";
      if (Array.isArray(value)) {
        value = value
          .map((row) => Object.fromEntries(
            Object.entries(row)
              .map(([key, entry]) => [key, typeof entry === "string" ? entry.trim() : entry])
              .filter(([, entry]) => String(entry ?? "") !== "")
          ))
          .filter((row) => Object.keys(row).length > 0);
      }
      answerList.push({
        number: Number(question.id.slice(1)),
        section: section.title,
        question: question.label,
        answer: typeof value === "string" ? value.trim() : value
      });
    });
  });

  return {
    form: "Dane budynku i instalacji do doboru pompy ciepła",
    formVersion: "2.0",
    sourceFormUrl: FORM_URL,
    submittedAt: new Date().toISOString(),
    completion: Math.round((totalAnswered() / totalQuestions) * 100),
    answerCount: totalAnswered(),
    totalQuestions,
    answers: Object.fromEntries(answerList.map((item) => [`q${item.number}`, item.answer])),
    answerList
  };
}

async function submitSurvey() {
  elements.submitButton.disabled = true;
  elements.submitButtonText.textContent = "Wysyłanie…";
  submittedPayload = buildPayload();

  try {
    await fetch(ENDPOINT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(submittedPayload)
    });
    localStorage.removeItem(DRAFT_KEY);
    elements.reviewDialog.close();
    elements.formView.hidden = true;
    elements.successView.hidden = false;
    elements.successView.scrollIntoView({ behavior: "smooth", block: "center" });
  } catch (error) {
    showToast(`Nie udało się wysłać ankiety: ${error.message}. Spróbuj ponownie.`, true);
  } finally {
    elements.submitButton.disabled = false;
    elements.submitButtonText.textContent = "Wyślij ankietę";
  }
}

function resetSurvey() {
  answers = {};
  currentSection = 0;
  submittedPayload = null;
  localStorage.removeItem(DRAFT_KEY);
  elements.successView.hidden = true;
  elements.formView.hidden = false;
  elements.clearDialog.close();
  renderSection(true);
}

function downloadAnswers() {
  const data = submittedPayload || buildPayload();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `ankieta-pompy-ciepla-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function showToast(message, isError = false) {
  clearTimeout(toastTimeout);
  elements.toast.textContent = message;
  elements.toast.classList.toggle("toast--error", isError);
  elements.toast.hidden = false;
  toastTimeout = window.setTimeout(() => {
    elements.toast.hidden = true;
  }, 5000);
}

elements.questionList.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-repeater-add]");
  if (addButton) {
    const question = questionById.get(addButton.dataset.repeaterAdd);
    if (!question) return;
    answers[question.id] = getRepeaterRows(question).map((row) => ({ ...row }));
    answers[question.id].push({});
    renderSection();
    const newRow = elements.questionList.querySelector(
      `[data-repeater-question="${question.id}"][data-row-index="${answers[question.id].length - 1}"]`
    );
    newRow?.focus();
    return;
  }

  const removeButton = event.target.closest("[data-repeater-remove]");
  if (removeButton && !removeButton.disabled) {
    const question = questionById.get(removeButton.dataset.repeaterRemove);
    if (!question) return;
    answers[question.id] = getRepeaterRows(question).map((row) => ({ ...row }));
    answers[question.id].splice(Number(removeButton.dataset.rowIndex), 1);
    renderSection();
    return;
  }

  const hintButton = event.target.closest(".hint-button");
  if (!hintButton) return;
  const hint = document.getElementById(hintButton.getAttribute("aria-controls"));
  const expanded = hintButton.getAttribute("aria-expanded") === "true";
  hintButton.setAttribute("aria-expanded", String(!expanded));
  hint.hidden = expanded;
});

elements.questionList.addEventListener("input", (event) => {
  const repeaterField = event.target.closest("[data-repeater-question]");
  if (repeaterField) {
    const questionId = repeaterField.dataset.repeaterQuestion;
    const question = questionById.get(questionId);
    if (!question) return;
    const rows = getRepeaterRows(question).map((row) => ({ ...row }));
    const rowIndex = Number(repeaterField.dataset.rowIndex);
    rows[rowIndex] = { ...(rows[rowIndex] || {}), [repeaterField.dataset.field]: repeaterField.value };
    answers[questionId] = rows;
    updateProgress();
    renderNavigation();
    saveDraft();
    return;
  }

  const field = event.target.closest("[data-question]");
  if (!field) return;
  const questionId = field.dataset.question;
  answers[questionId] = field.value;
  if (field.type === "radio") {
    updateOtherField(questionId);
  }
  updateProgress();
  renderNavigation();
  saveDraft();
});

elements.questionList.addEventListener("change", (event) => {
  const field = event.target.closest('input[type="radio"][data-question]');
  if (!field) return;
  answers[field.dataset.question] = field.value;
  updateOtherField(field.dataset.question);
  updateProgress();
  renderNavigation();
  saveDraft();
});

elements.sectionList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-section]");
  if (!button) return;
  currentSection = Number(button.dataset.section);
  renderSection(true);
});

elements.backButton.addEventListener("click", () => {
  if (currentSection === 0) return;
  currentSection -= 1;
  renderSection(true);
});

elements.nextButton.addEventListener("click", () => {
  if (currentSection === sections.length - 1) {
    showReview();
    return;
  }
  currentSection += 1;
  renderSection(true);
});

elements.form.addEventListener("submit", (event) => event.preventDefault());
elements.closeReviewButton.addEventListener("click", () => elements.reviewDialog.close());
elements.editAnswersButton.addEventListener("click", () => elements.reviewDialog.close());
elements.submitButton.addEventListener("click", submitSurvey);
elements.clearDraftButton.addEventListener("click", () => elements.clearDialog.showModal());
elements.cancelClearButton.addEventListener("click", () => elements.clearDialog.close());
elements.confirmClearButton.addEventListener("click", resetSurvey);
elements.downloadButton.addEventListener("click", downloadAnswers);
elements.restartButton.addEventListener("click", resetSurvey);

loadDraft();
renderSection();
