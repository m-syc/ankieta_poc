const ENDPOINT_URL = "https://script.google.com/macros/s/AKfycby8riLm6vU7F9dMEIizQzYXL6tIlnkB2xVKbG1ibBSkGHeXXluf9ELzCcMzAiqHEHzSCA/exec";

const routeName = window.location.pathname.split("/").filter(Boolean).find((part) => window.SURVEY_CONFIGS[part]) || "pompa-ciepla";
const activeSurvey = window.SURVEY_CONFIGS[routeName];
const sections = activeSurvey.sections;
const DRAFT_KEY = `termoforma_draft_v3_${activeSurvey.id}`;
const FORM_URL = activeSurvey.formUrl;
const questionById = new Map(
  sections.flatMap((section) => section.questions.map((question) => [question.id, question]))
);

function isQuestionVisible(question) {
  return !question.showIf || answers[question.showIf.question] === question.showIf.value;
}

function visibleQuestions(section) {
  return section.questions.filter(isQuestionVisible);
}

function totalQuestionCount() {
  return sections.reduce((total, section) => total + visibleQuestions(section).length, 0);
}

function getQuestionNumber(question) {
  const rawNumber = Number(question.id.replace(/\D/g, ""));
  if (question.pvPlanned && answers.q19 !== "Tak") {
    return rawNumber - 20;
  }
  return rawNumber;
}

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
  return visibleQuestions(section).filter((question) => {
    if (!hasAnswer(question.id)) {
      return false;
    }
    const selected = answers[question.id];
    const usesOther = selected === "other" || (Array.isArray(selected) && selected.includes("other"));
    return !usesOther || hasAnswer(`${question.id}_other`);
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
    const visibleCount = visibleQuestions(section).length;
    const countLabel = createElement("span", "nav-count", `${count}/${visibleCount}`);

    button.type = "button";
    button.dataset.section = index;
    button.setAttribute("aria-label", `${index + 1}. ${section.title}, ${count} z ${visibleCount} odpowiedzi`);
    if (index === currentSection) button.setAttribute("aria-current", "step");
    button.append(number, title, countLabel);
    item.append(button);
    elements.sectionList.append(item);
  });
}

function renderQuestion(question) {
  const card = createElement("article", "question-card");
  card.dataset.questionCard = question.id;
  const header = createElement("div", "question-card__header");
  const label = createElement("h3", "question-label");
  const questionNumber = createElement("span", "question-number", `${String(getQuestionNumber(question)).padStart(2, "0")} `);
  const hintButton = createElement("button", "hint-button");
  const hintIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const hintCircle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  const hintPath = document.createElementNS("http://www.w3.org/2000/svg", "path");

  label.append(questionNumber, document.createTextNode(question.label));
  if (question.required) {
    label.append(createElement("span", "required-mark", " *"));
  }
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

  const hint = createElement(
    "div",
    "hint",
    question.hint || "Jeżeli nie znasz dokładnej odpowiedzi, podaj wartość przybliżoną albo pozostaw pole puste."
  );
  hint.id = `${question.id}-hint`;
  hint.hidden = true;

  header.append(label, hintButton);
  card.append(header, hint);

  if (question.type === "radio" || question.type === "checkbox") {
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
    field.required = Boolean(question.required);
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

  if (!question.required) {
    card.append(createElement("p", "optional-note", "Możesz pominąć to pytanie."));
  }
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
    const mark = createElement("span", question.type === "checkbox" ? "radio-mark checkbox-mark" : "radio-mark");
    const text = createElement("span", "", optionText);

    input.type = question.type === "checkbox" ? "checkbox" : "radio";
    input.name = question.id;
    input.value = value;
    input.id = `${question.id}-${index}`;
    input.checked = question.type === "checkbox"
      ? Array.isArray(answers[question.id]) && answers[question.id].includes(value)
      : answers[question.id] === value;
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
  elements.questionList.replaceChildren(...visibleQuestions(section).map(renderQuestion));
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

function applySurveyIdentity() {
  document.title = activeSurvey.formName;
  document.querySelector('meta[name="description"]').content = `${activeSurvey.formName}. Wypełnij ankietę krok po kroku.`;
  document.querySelector(".hero .eyebrow").textContent = activeSurvey.eyebrow;
  document.querySelector(".hero h1").textContent = activeSurvey.title;
  document.querySelector(".hero__lead").textContent = activeSurvey.intro;
  document.querySelector(".hero__meta span").lastChild.textContent = activeSurvey.duration;
  document.getElementById("totalQuestions").textContent = totalQuestionCount();
  document.querySelectorAll("[data-survey-link]").forEach((link) => {
    const isCurrent = link.dataset.surveyLink === activeSurvey.id;
    link.classList.toggle("survey-tabs__link--active", isCurrent);
    if (isCurrent) link.setAttribute("aria-current", "page");
  });
}

function updateProgress() {
  const answered = totalAnswered();
  const total = totalQuestionCount();
  const percent = total === 0 ? 0 : Math.round((answered / total) * 100);
  elements.progressPercent.textContent = `${percent}%`;
  elements.answeredCount.textContent = answered;
  elements.progressBar.style.width = `${percent}%`;
  elements.progressTrack.setAttribute("aria-valuenow", String(percent));
  document.getElementById("totalQuestions").textContent = total;
}

function updateOtherField(questionId) {
  const otherField = document.getElementById(`${questionId}_other`);
  if (!otherField) return;
  const selected = answers[questionId];
  otherField.hidden = selected !== "other" && !(Array.isArray(selected) && selected.includes("other"));
  if (!otherField.hidden) {
    otherField.focus();
  }
}

function showReview() {
  const answered = totalAnswered();
  const completedSections = sections.filter((section) => answeredInSection(section) > 0).length;
  const unanswered = totalQuestionCount() - answered;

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
    const countLabel = createElement("span", "review-row__count", `${count} z ${visibleQuestions(section).length}`);
    label.append(
      createElement("strong", "", section.title),
      createElement("span", "", count === 0 ? "Sekcja pominięta" : "Dane zostały uzupełnione")
    );
    row.append(label, countLabel);
    elements.reviewSections.append(row);
  });
  elements.reviewDialog.showModal();
}

function validateCurrentSection() {
  const missing = visibleQuestions(sections[currentSection]).filter(
    (question) => question.required && !hasAnswer(question.id)
  );
  elements.questionList.querySelectorAll(".question-card--invalid").forEach((card) => {
    card.classList.remove("question-card--invalid");
  });
  if (missing.length === 0) return true;

  missing.forEach((question) => {
    elements.questionList.querySelector(`[data-question-card="${question.id}"]`)
      ?.classList.add("question-card--invalid");
  });
  const firstQuestion = missing[0];
  elements.questionList.querySelector(`[data-question-card="${firstQuestion.id}"]`)
    ?.querySelector("input, textarea, select")
    ?.focus();
  showToast("Uzupełnij pola oznaczone gwiazdką.", true);
  return false;
}

function buildPayload() {
  const answerList = [];
  sections.forEach((section) => {
    visibleQuestions(section).forEach((question) => {
      let value = answers[question.id] ?? "";
      if (value === "other") value = answers[`${question.id}_other`] ?? "";
      if (Array.isArray(value) && value.includes("other")) {
        value = value.filter((entry) => entry !== "other");
        const otherValue = answers[`${question.id}_other`];
        if (typeof otherValue === "string" && otherValue.trim()) value.push(otherValue.trim());
      }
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
        number: getQuestionNumber(question),
        section: section.title,
        question: question.label,
        answer: typeof value === "string" ? value.trim() : value
      });
    });
  });

  return {
    surveyId: activeSurvey.id,
    form: activeSurvey.formName,
    formVersion: "3.0",
    sourceFormUrl: FORM_URL,
    submittedAt: new Date().toISOString(),
    completion: Math.round((totalAnswered() / totalQuestionCount()) * 100),
    answerCount: totalAnswered(),
    totalQuestions: totalQuestionCount(),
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
  const checkboxField = event.target.closest('input[type="checkbox"][data-question]');
  if (checkboxField) {
    const selected = Array.isArray(answers[checkboxField.dataset.question])
      ? [...answers[checkboxField.dataset.question]]
      : [];
    const valueIndex = selected.indexOf(checkboxField.value);
    if (checkboxField.checked && valueIndex === -1) selected.push(checkboxField.value);
    if (!checkboxField.checked && valueIndex !== -1) selected.splice(valueIndex, 1);
    answers[checkboxField.dataset.question] = selected;
    updateOtherField(checkboxField.dataset.question);
    updateProgress();
    renderNavigation();
    saveDraft();
    return;
  }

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
  field.closest(".question-card")?.classList.remove("question-card--invalid");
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
  if (field.dataset.question === "q19" && activeSurvey.id === "pv") {
    renderSection();
    return;
  }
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
  if (!validateCurrentSection()) return;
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
applySurveyIdentity();
renderSection();
