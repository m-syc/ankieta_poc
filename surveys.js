(() => {
  const text = (id, label, options = {}) => ({ id, label, type: "text", ...options });
  const number = (id, label, options = {}) => ({ id, label, type: "number", ...options });
  const textarea = (id, label, options = {}) => ({ id, label, type: "textarea", ...options });
  const radio = (id, label, options, extra = {}) => ({
    id,
    label,
    type: "radio",
    options,
    ...extra
  });
  const checkbox = (id, label, options, extra = {}) => ({
    id,
    label,
    type: "checkbox",
    options,
    ...extra
  });
  const materials = (id, label, placeholder, extra = {}) => ({
    id,
    label,
    type: "materials",
    materialPlaceholder: placeholder,
    addLabel: "Dodaj warstwę",
    ...extra
  });
  const yesNo = (id, label, extra = {}) => radio(id, label, ["Tak", "Nie"], extra);
  const hint = (textValue) => `Podpowiedź: ${textValue}`;

  const roofMaterials = ["Dachówka ceramiczna", "Dachówka betonowa", "Blachodachówka", "Blacha na rąbek", "Blacha trapezowa", "Gont"];
  const roofTypes = ["Dwuspadowy", "Jednospadowy", "Czterospadowy", "Płaski", "Skomplikowany kształt"];
  const yesNoOptions = ["Tak", "Nie"];

  const pumpSections = [
    {
      title: "Informacje podstawowe",
      description: "Dane potrzebne do oznaczenia zgłoszenia i rozpoznania charakteru budynku.",
      questions: [
        text("q1", "Numer wniosku (3 ostatnie cyfry numeru telefonu i numer domu, np. 123-45)", { placeholder: "np. 123-45", hint: hint("Nie wpisuj pełnego numeru telefonu.") }),
        radio("q2", "Typ budynku", ["Wolnostojący", "Bliźniak", "Szeregowy"], { other: true, wide: true, hint: hint("Wybierz układ względem sąsiednich budynków.") }),
        number("q3", "Rok budowy budynku", { placeholder: "np. 1998", min: 1800, max: 2100, hint: hint("Przybliżona data również będzie pomocna.") })
      ]
    },
    {
      title: "Charakterystyka budynku",
      description: "Wskaż występujące kondygnacje oraz ich wysokość.",
      questions: [
        number("q4", "Wysokość parteru (cm)", { placeholder: "np. 270", min: 150, max: 1000 }),
        yesNo("q5", "Piwnica"),
        number("q6", "Wysokość piwnicy (cm)", { placeholder: "np. 220", min: 150, max: 500 }),
        yesNo("q7", "Piętro I"),
        number("q8", "Wysokość kondygnacji na I piętrze (cm)", { placeholder: "np. 270", min: 150, max: 500 }),
        yesNo("q9", "Piętro II"),
        number("q10", "Wysokość kondygnacji na II piętrze (cm)", { placeholder: "np. 270", min: 150, max: 500 }),
        yesNo("q11", "Poddasze"),
        number("q12", "Wysokość poddasza (cm)", { placeholder: "np. 240", min: 100, max: 500 }),
        yesNo("q13", "Garaż"),
        number("q14", "Wysokość w garażu (cm)", { placeholder: "np. 250", min: 150, max: 500 })
      ]
    },
    {
      title: "Powierzchnie i wentylacja",
      description: "Te dane pomagają oszacować kubaturę i potrzeby cieplne budynku.",
      questions: [
        number("q15", "Powierzchnia użytkowa budynku (m²)", { placeholder: "np. 145", min: 1, step: "0.1" }),
        number("q16", "Powierzchnia ogrzewana do temperatury ok. 20°C (m²)", { placeholder: "np. 130", min: 0, step: "0.1" }),
        number("q17", "Powierzchnia ogrzewana do temperatury poniżej 12°C, np. garaż (m²)", { placeholder: "np. 25", min: 0, step: "0.1" }),
        number("q18", "Kubatura budynku (m³)", { placeholder: "np. 380", min: 1, step: "0.1" }),
        radio("q19", "Rodzaj wentylacji w budynku", ["Grawitacyjna / naturalna", "Mechaniczna wywiewna", "Mechaniczna z odzyskiem ciepła (rekuperacja)"], { other: true, wide: true })
      ]
    },
    {
      title: "Przegrody budynku",
      description: "Dodaj każdą warstwę materiału osobno wraz z jej grubością.",
      questions: [
        materials("q20", "Podłoga na gruncie / w piwnicy nieogrzewanej: materiały i ich grubości", "np. beton, jastrych, posadzka"),
        materials("q21", "Podłoga na gruncie / w piwnicy nieogrzewanej: rodzaj ocieplenia i jego grubość (cm)", "np. styropian EPS 100"),
        materials("q22", "Ściany zewnętrzne: materiały i ich grubości (cm)", "np. pustak ceramiczny, cegła"),
        materials("q23", "Ściany zewnętrzne: rodzaj ocieplenia i jego grubość (cm)", "np. styropian grafitowy, wełna"),
        materials("q24", "Strop nad ogrzewaną kondygnacją: materiał i jego grubość (cm)", "np. żelbet"),
        materials("q25", "Strop nad ogrzewaną kondygnacją: rodzaj ocieplenia i jego grubość (cm)", "np. wełna szklana"),
        materials("q26", "Strop nad nieogrzewaną piwnicą: materiał, ocieplenie i grubości (cm)", "np. żelbet, styropian"),
        materials("q27", "Skosy dachowe: materiał i jego grubość (cm)", "np. drewno, płyta OSB"),
        materials("q28", "Skosy dachowe: rodzaj ocieplenia i jego grubość (cm)", "np. wełna mineralna"),
        text("q29", "Czy i w którym roku przeprowadzono termomodernizację budynku?", { placeholder: "np. ściany 2020, dach 2018", hint: hint("Jeśli nie było termomodernizacji, wpisz rok budowy budynku.") })
      ]
    },
    {
      title: "Okna i drzwi",
      description: "Dodaj każdy zestaw drzwi i okien, aby zachować komplet parametrów.",
      questions: [
        radio("q30", "Ile jest drzwi zewnętrznych w budynku?", ["1", "2", "3"], { other: true, wide: true }),
        { id: "q31", label: "Drzwi zewnętrzne: parametry każdego zestawu", type: "doors" },
        number("q32", "Ile jest okien zewnętrznych w budynku?", { placeholder: "np. 12", min: 0 }),
        radio("q33", "Rodzaj okien", ["Jednoszybowe", "Dwuszybowe", "Trzyszybowe", "Różne rodzaje"], { wide: true }),
        radio("q34", "Materiał ram okiennych", ["PCV", "Drewno", "Aluminium"], { other: true, wide: true }),
        { id: "q35", label: "Okna zewnętrzne: parametry każdego zestawu", type: "windows" }
      ]
    },
    {
      title: "Instalacja CO",
      description: "Parametry układu grzewczego, obecnego źródła ciepła i planowanej pompy.",
      questions: [
        radio("q36", "Rodzaj instalacji grzewczej (CO)", ["Podłogowa", "Grzejnikowa", "Podłogowa i grzejnikowa"], { other: true, wide: true }),
        text("q37", "Temperatura robocza instalacji CO (°C)", { placeholder: "np. zasilanie 45°C / powrót 35°C" }),
        number("q38", "Moc instalacji grzewczej (kW)", { placeholder: "np. 10,5", min: 0, step: "0.1" }),
        number("q39", "Rok wykonania instalacji CO", { placeholder: "np. 2017", min: 1900, max: 2100 }),
        radio("q40", "Liczba obiegów grzewczych", ["1", "2", "3"], { other: true, wide: true }),
        yesNo("q41", "Czy w instalacji CO jest bufor (nie mylić z zasobnikiem na ciepłą wodę użytkową)?"),
        number("q42", "Jaka jest objętość bufora CO? (litry)", { placeholder: "np. 100", min: 0 }),
        radio("q43", "Materiał rur instalacji CO", ["Miedź", "Stal", "Plastik / PP", "PEX"], { other: true, wide: true }),
        radio("q44", "Obecne źródło ciepła do CO", ["Kocioł gazowy", "Kocioł na paliwo stałe", "Kocioł olejowy", "Ogrzewanie elektryczne"], { other: true, wide: true }),
        number("q45", "Rok montażu obecnego źródła ciepła", { placeholder: "np. 2015", min: 1900, max: 2100 }),
        number("q46", "Moc obecnego źródła ciepła (kW)", { placeholder: "np. 18", min: 0, step: "0.1" }),
        text("q47", "Roczne zużycie paliwa lub energii na ogrzewanie (kWh)", { placeholder: "np. 12 000 kWh / 2 000 m³" }),
        yesNo("q48", "Czy po montażu pompy ciepła obecne źródło ciepła zostanie zlikwidowane?"),
        radio("q49", "Planowany typ pompy ciepła", ["Monoblok", "Split", "Jeszcze nie wiem"], { wide: true }),
        text("q50", "Planowana lokalizacja jednostki zewnętrznej pompy ciepła", { placeholder: "np. północna ściana budynku" }),
        radio("q51", "Odległość jednostki zewnętrznej od pomieszczenia przyłączeniowego", ["Do 5 m", "Od 5 do 10 m", "Powyżej 10 m", "Nie wiem"], { wide: true }),
        number("q52", "Najkrótsza odległość jednostki zewnętrznej od granicy działki (m)", { placeholder: "np. 4", min: 0, step: "0.1" })
      ]
    },
    {
      title: "Ciepła woda użytkowa",
      description: "Dane o przygotowaniu ciepłej wody, liczbie osób i istniejącym zasobniku.",
      questions: [
        radio("q53", "Źródło ciepła do ciepłej wody użytkowej (CWU)", ["Kocioł gazowy", "Kocioł na paliwo stałe", "Kocioł olejowy", "Podgrzewacz elektryczny"], { other: true, wide: true }),
        radio("q54", "Liczba osób korzystających z ciepłej wody użytkowej", ["1", "2", "3", "4", "5"], { other: true, wide: true }),
        number("q55", "Rok montażu źródła ciepła do CWU", { placeholder: "np. 2018", min: 1900, max: 2100 }),
        yesNo("q56", "Czy w instalacji CWU jest cyrkulacja?"),
        number("q57", "Pojemność zasobnika CWU (litry)", { placeholder: "np. 200", min: 0 }),
        yesNo("q58", "Czy planowana jest wymiana zasobnika CWU?"),
        radio("q59", "Materiał rur instalacji CWU", ["Miedź", "Stal", "Plastik / PP", "PEX"], { other: true, wide: true })
      ]
    },
    {
      title: "Uwagi i podsumowanie",
      description: "Dodaj informacje, których nie dało się przypisać do wcześniejszych pytań.",
      questions: [
        textarea("q60", "Dodatkowe uwagi o budynku lub instalacji", { placeholder: "np. zalania, osuszanie budynku, wcześniejsze remonty..." }),
        textarea("q61", "Dodatkowe uwagi ogólne, notatki", { placeholder: "Miejsce na inne ważne informacje..." })
      ]
    }
  ];

  const pvPlannedQuestions = [
    radio("q40", "Lokalizacja modułów", ["Dach budynku mieszkalnego", "Dach budynku gospodarczego", "Dach wiaty garażowej", "Na gruncie"], { other: true, wide: true, pvPlanned: true }),
    radio("q41", "Pokrycie dachu", roofMaterials, { other: true, wide: true, pvPlanned: true }),
    radio("q42", "Rodzaj dachu", roofTypes, { other: true, wide: true, pvPlanned: true }),
    number("q43", "Przybliżona wysokość miejsca montażu od gruntu (m)", { placeholder: "np. 6", min: 0, step: "0.1", pvPlanned: true }),
    number("q44", "Orientacja paneli obwodu 1 (0° – północ, 90° – wschód, 180° – południe, 270° – zachód)", { min: 0, max: 360, pvPlanned: true }),
    number("q45", "Pochylenie paneli obwodu 1 (0° – poziomo, 90° – pionowo)", { min: 0, max: 90, pvPlanned: true }),
    yesNo("q46", "Zacienienie paneli obwodu 1", { pvPlanned: true }),
    text("q47", "Planowana moc zainstalowana i liczba paneli w obwodzie 1 (Wp)", { placeholder: "np. 12 × 450 Wp", pvPlanned: true }),
    number("q48", "Orientacja paneli obwodu 2 (0° – północ, 90° – wschód, 180° – południe, 270° – zachód)", { min: 0, max: 360, pvPlanned: true }),
    number("q49", "Pochylenie paneli obwodu 2 (0° – poziomo, 90° – pionowo)", { min: 0, max: 90, pvPlanned: true }),
    yesNo("q50", "Zacienienie paneli obwodu 2", { pvPlanned: true }),
    text("q51", "Planowana moc zainstalowana i liczba paneli w obwodzie 2 (Wp)", { placeholder: "np. 8 × 450 Wp", pvPlanned: true }),
    text("q52", "Moc inwertera", { placeholder: "np. 8 kW", pvPlanned: true }),
    text("q53", "Lokalizacja inwertera (pomieszczenie)", { placeholder: "np. garaż", pvPlanned: true }),
    radio("q54", "Typ inwertera", ["On-grid", "Off-grid", "Hybrydowy"], { wide: true, pvPlanned: true }),
    yesNo("q55", "Zabezpieczenie przepięciowe", { pvPlanned: true }),
    yesNo("q56", "Zabezpieczenie nadprądowe", { pvPlanned: true }),
    yesNo("q57", "Rozłącznik p. poż.", { pvPlanned: true }),
    number("q58", "Długość przewodów DC (m)", { min: 0, step: "0.1", pvPlanned: true }),
    number("q59", "Długość przewodów AC (m)", { min: 0, step: "0.1", pvPlanned: true }),
    text("q60", "Opis miejsca wpięcia", { placeholder: "np. rozdzielnica główna przy wejściu", pvPlanned: true }),
    number("q61", "Pojemność magazynu energii (kWh)", { min: 0, step: "0.1", pvPlanned: true }),
    text("q62", "Lokalizacja magazynu energii (pomieszczenie)", { placeholder: "np. kotłownia", pvPlanned: true })
  ];

  const pvSections = [
    {
      title: "Przyłącze elektryczne",
      description: "Informacje o operatorze, przyłączu, zabezpieczeniach i zużyciu energii.",
      questions: [
        radio("q1", "Operator sieci", ["Tauron", "PGE"], { wide: true }),
        radio("q2", "Sprzedawca energii", ["Tauron", "PGE"], { wide: true }),
        radio("q3", "Liczba faz", ["3 fazy", "1 faza"], { wide: true }),
        text("q4", "Moc umowna (kW)", { placeholder: "np. 11 kW", hint: hint("Wartość znajduje się w umowie lub na rachunku.") }),
        text("q5", "Taryfa", { placeholder: "np. G11 lub G12" }),
        radio("q6", "Układ sieci", ["TN-C", "TN-S", "TN-C-S", "TT"], { wide: true }),
        radio("q7", "Rodzaj przyłącza", ["Kabel ziemny", "Kabel napowietrzny"], { wide: true }),
        radio("q8", "Uziemienie w domu", ["Pełne", "Częściowe", "Brak"], { wide: true }),
        radio("q9", "Zabezpieczenie różnicowoprądowe", ["Cała instalacja", "Częściowo", "Brak"], { wide: true }),
        radio("q10", "Zabezpieczenie nadprądowe", ["Automatyczne", "Topikowe"], { wide: true }),
        radio("q11", "Zabezpieczenie przepięciowe", ["Typ 1", "Typ 2", "Typ 3", "Typ 1+2", "Brak"], { wide: true }),
        radio("q12", "Lokalizacja licznika", ["W domu", "Na elewacji budynku lub na zamkniętej posesji", "Na zewnątrz ogrodzenia lub otwartej posesji"], { wide: true }),
        text("q13", "Numer Punktu Poboru Energii (PPE)", { placeholder: "Numer PPE z rachunku" }),
        text("q14", "Numer licznika", { placeholder: "Numer z licznika" }),
        number("q15", "Roczne zużycie energii (kWh/rok)", { placeholder: "np. 5000", min: 0 })
      ]
    },
    {
      title: "Rozdzielnica główna",
      description: "Dane dotyczące rozdzielnicy, do której zostanie przyłączona instalacja.",
      questions: [
        number("q16", "Rok budowy", { placeholder: "np. 2018", min: 1900, max: 2100 }),
        radio("q17", "Lokalizacja", ["Wewnątrz budynku", "W garażu", "Na zewnątrz"], { wide: true }),
        yesNo("q18", "Czy wymagana przebudowa?")
      ]
    },
    {
      title: "Istniejąca fotowoltaika",
      description: "Jeżeli fotowoltaika już istnieje, uzupełnij parametry instalacji i inwertera.",
      questions: [
        yesNo("q19", "Czy w Państwa lokalizacji istnieje instalacja fotowoltaiczna?"),
        radio("q20", "Liczba obwodów", ["1", "2"], { showIf: { question: "q19", value: "Tak" }, wide: true }),
        text("q21", "Liczba paneli i ich moc w obwodzie 1 (Wp)", { showIf: { question: "q19", value: "Tak" } }),
        number("q22", "Orientacja paneli obwodu 1 (°)", { min: 0, max: 360, showIf: { question: "q19", value: "Tak" } }),
        number("q23", "Pochylenie paneli obwodu 1 (°)", { min: 0, max: 90, showIf: { question: "q19", value: "Tak" } }),
        text("q24", "Liczba paneli i ich moc w obwodzie 2 (Wp)", { showIf: { question: "q19", value: "Tak" } }),
        number("q25", "Orientacja paneli obwodu 2 (°)", { min: 0, max: 360, showIf: { question: "q19", value: "Tak" } }),
        number("q26", "Pochylenie paneli obwodu 2 (°)", { min: 0, max: 90, showIf: { question: "q19", value: "Tak" } }),
        yesNo("q27", "Czy trasa przewodów DC przebiega po powierzchniach z materiałów palnych?", { showIf: { question: "q19", value: "Tak" } }),
        text("q28", "Moc istniejącego inwertera", { showIf: { question: "q19", value: "Tak" } }),
        radio("q29", "Liczba faz", ["3-fazowy", "1-fazowy"], { showIf: { question: "q19", value: "Tak" }, wide: true }),
        radio("q30", "Rodzaj", ["On-grid", "Off-grid", "Hybrydowy"], { showIf: { question: "q19", value: "Tak" }, wide: true }),
        text("q31", "Producent inwertera", { showIf: { question: "q19", value: "Tak" } }),
        text("q32", "Typ inwertera (z tabliczki znamionowej)", { showIf: { question: "q19", value: "Tak" } }),
        yesNo("q33", "Magazyn energii?", { showIf: { question: "q19", value: "Tak" } }),
        yesNo("q34", "Zabezpieczenie przepięciowe?", { showIf: { question: "q19", value: "Tak" } }),
        yesNo("q35", "Zabezpieczenie nadprądowe?", { showIf: { question: "q19", value: "Tak" } }),
        yesNo("q36", "Rozłącznik p. poż.?", { showIf: { question: "q19", value: "Tak" } }),
        radio("q37", "Źródło finansowania", ["Środki własne", "Dotacja (+ ew. środki własne)"], { showIf: { question: "q19", value: "Tak" }, wide: true }),
        yesNo("q38", "Okres utrzymania?", { showIf: { question: "q19", value: "Tak" } }),
        yesNo("q39", "Okres gwarancji?", { showIf: { question: "q19", value: "Tak" } })
      ]
    },
    {
      title: "Planowana instalacja",
      description: "Miejsce montażu oraz parametry maksymalnie dwóch obwodów modułów.",
      questions: pvPlannedQuestions.slice(0, 12)
    },
    {
      title: "Planowany inwerter",
      description: "Parametry inwertera, prowadzenia przewodów i magazynu energii.",
      questions: pvPlannedQuestions.slice(12)
    }
  ];

  const solarSections = [
    {
      title: "Informacje o budynku",
      description: "Dane dachowe i warunki planowanego miejsca montażu kolektorów.",
      questions: [
        number("q1", "Powierzchnia budynku (m²)", { placeholder: "np. 145", min: 1, required: true }),
        radio("q2", "Rodzaj pokrycia dachu", roofMaterials, { wide: true, required: true }),
        radio("q3", "Rodzaj dachu", roofTypes, { wide: true, required: true }),
        number("q4", "Kąt nachylenia dachu (°)", { placeholder: "np. 35", min: 0, max: 90 }),
        radio("q5", "Układ montażu kolektorów", ["A", "B", "C", "D", "E", "F", "G"], { other: true, wide: true }),
        number("q6", "Czy miejsce planowanego montażu jest zacienione? Podaj orientacyjny procent zacienienia (0–100%).", { placeholder: "np. 20", min: 0, max: 100, required: true }),
        text("q7", "Jakie elementy znajdują się na wybranej połaci dachu lub elewacji?", { placeholder: "np. okno dachowe, lukarna, antena" }),
        yesNo("q8", "Czy w planowanym pod instalację budynku prowadzona jest działalność gospodarcza lub agroturystyka?")
      ]
    },
    {
      title: "Instalacja solarna",
      description: "Przewidywane zapotrzebowanie oraz istniejąca instalacja ciepłej wody.",
      questions: [
        radio("q9", "Zużycie ciepłej wody użytkowej na osobę", ["Małe", "Średnie", "Duże"], { wide: true }),
        number("q10", "Liczba zainstalowanych kolektorów słonecznych", { min: 0 }),
        number("q11", "Pojemność zasobnika ciepłej wody użytkowej (l)", { placeholder: "np. 300", min: 0 }),
        number("q12", "Odległość między kolektorami a zbiornikiem (mb)", { placeholder: "np. 12", min: 0, step: "0.1" }),
        number("q13", "Wysokość pomieszczenia ze zbiornikiem (cm)", { placeholder: "np. 250", min: 0 }),
        checkbox("q14", "Materiał przyłączeń CWU", ["Miedź", "Stal", "Plastik / PP", "PEX"], { other: true, wide: true }),
        checkbox("q15", "Obecny system grzewczy CWU", ["Kocioł na węgiel", "Piec gazowy", "Piec na pellet", "Pompa ciepła", "Grzałka elektryczna"], { other: true, wide: true }),
        text("q16", "W jakim pomieszczeniu zostanie umieszczony zbiornik CWU?", { placeholder: "np. kotłownia" }),
        text("q17", "Beneficjent posiada dokumentację techniczną? Jeżeli tak, czego dotyczy?", { placeholder: "np. projekt instalacji CO" })
      ]
    },
    {
      title: "Uwagi i podsumowanie",
      description: "Dodaj informacje, które mogą być ważne przy ocenie montażu.",
      questions: [
        textarea("q18", "Dodatkowe uwagi ogólne, notatki", { placeholder: "Miejsce na inne ważne informacje..." })
      ]
    }
  ];

  window.SURVEY_CONFIGS = {
    "pompa-ciepla": {
      id: "pompa-ciepla",
      path: "/pompa-ciepla/",
      title: "Dane budynku do doboru pompy ciepła",
      formName: "Dane budynku i instalacji do doboru pompy ciepła",
      eyebrow: "Dobór pompy ciepła",
      intro: "Zbierz informacje o budynku i instalacjach potrzebne do wstępnej oceny doboru pompy ciepła.",
      duration: "około 20 minut",
      formUrl: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=DQSIkWdsW0yxEjajBLZtrQAAAAAAAAAAAANAAcGJTwJUMElWS1VSSllJTzhRTEZKMDBKNjVDODMxNC4u",
      sections: pumpSections
    },
    pv: {
      id: "pv",
      path: "/pv/",
      title: "Ankieta techniczna – fotowoltaika",
      formName: "Ankieta techniczna – przygotowanie instalacji fotowoltaicznej",
      eyebrow: "Instalacja fotowoltaiczna",
      intro: "Podaj dane przyłącza, istniejącej instalacji i planowanego montażu systemu PV.",
      duration: "około 15 minut",
      formUrl: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=DQSIkWdsW0yxEjajBLZtrQAAAAAAAAAAAANAAcGJTwJUNVg5S0U1UUQ3N0wwU0Q3M01IM1dRQVBKVC4u",
      sections: pvSections
    },
    solar: {
      id: "solar",
      path: "/solar/",
      title: "Ankieta techniczna – instalacja solarna",
      formName: "Ankieta techniczna dotycząca instalacji solarnej",
      eyebrow: "Instalacja solarna",
      intro: "Podaj informacje o dachu, zacienieniu i istniejącej instalacji ciepłej wody użytkowej.",
      duration: "około 10 minut",
      formUrl: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=DQSIkWdsW0yxEjajBLZtrQAAAAAAAAAAAANAAcGJTwJUQURGVFpQREc1R1Y3VEtHSkI1VDVVMUE1RS4u",
      sections: solarSections
    }
  };
})();
