const lifePathInterpretations = {
  1: {
    keywords: "개척자 · 리더",
    strength:
      "독립심과 추진력이 강하며, 새로운 길을 개척하는 타고난 리더입니다. 자기주장이 뚜렷하고 목표 지향적입니다.",
    caution:
      "독단적이거나 고집이 세질 수 있으며, 타인의 조언을 무시하거나 외로움을 타기 쉽습니다.",
  },
  2: {
    keywords: "중재자 · 조화",
    strength:
      "공감 능력이 뛰어나고 섬세하며, 갈등을 조율하고 평화를 만드는 능력이 탁월합니다. 협력과 파트너십에 강합니다.",
    caution:
      "타인의 눈치를 과도하게 보거나 우유부단해질 수 있으며, 감정 기복에 휘둘리기 쉽습니다.",
  },
  3: {
    keywords: "창조자 · 표현",
    strength:
      "유머 감각과 사교성이 풍부하고, 말·글·예술 등 자신을 표현하는 재능이 뛰어납니다. 주변에 긍정적인 에너지를 줍니다.",
    caution:
      "산만해져 한 가지 일을 끝까지 마무리하지 못하거나, 감정을 숨기고 겉으로만 밝은 척할 수 있습니다.",
  },
  4: {
    keywords: "건축가 · 안정",
    strength:
      "성실하고 체계적이며, 현실적인 기반을 탄탄하게 다지는 실용주의자입니다. 신뢰감이 높고 인내심이 강합니다.",
    caution:
      "융통성이 부족해 완고해질 수 있으며, 변화에 대한 두려움으로 새로운 시도를 피하려 합니다.",
  },
  5: {
    keywords: "모험가 · 자유",
    strength:
      "호기심이 많고 변화를 두려워하지 않으며, 자유로운 영혼과 뛰어난 적응력을 지녔습니다. 다재다능하고 역동적입니다.",
    caution:
      "싫증을 빨리 내고 충동적으로 행동할 수 있으며, 책임감이나 구속을 회피하려는 경향이 있습니다.",
  },
  6: {
    keywords: "양육자 · 책임",
    strength:
      "가족과 공동체에 대한 헌신과 사랑이 깊으며, 타인을 돌보고 보호하는 따뜻한 성품을 지녔습니다. 미적 감각도 뛰어납니다.",
    caution:
      "지나친 간섭이나 통제로 이어질 수 있고, 남을 챙기느라 정작 자신의 욕구를 희생하기 쉽습니다.",
  },
  7: {
    keywords: "탐구자 · 지혜",
    strength:
      "분석력과 직관력이 뛰어나며, 진리와 본질을 깊이 파고드는 학자·철학자 기질이 있습니다. 혼자만의 사색 시간을 중요시합니다.",
    caution:
      "폐쇄적이거나 냉소적으로 변할 수 있으며, 타인을 쉽게 믿지 못하고 고립을 자초할 수 있습니다.",
  },
  8: {
    keywords: "성취자 · 권위",
    strength:
      "현실적 야망과 비즈니스 감각이 뛰어나며, 조직을 이끌고 물질적·사회적 성취를 이루는 힘이 강합니다.",
    caution:
      "일중독에 빠지거나 물질·권력에 지나치게 집착할 수 있으며, 타인을 지배하려 들 수 있습니다.",
  },
  9: {
    keywords: "인도주의자 · 완성",
    strength:
      "포용력이 넓고 이타적이며, 이상주의적이고 예술적 감수성이 풍부합니다. 인류애와 봉사의 가치를 추구합니다.",
    caution:
      "현실 감각이 떨어지거나 과거에 집착할 수 있으며, 감정 소모가 크고 희생자 의식에 빠지기 쉽습니다.",
  },
  11: {
    baseNumber: 2,
    keywords: "영적 메신저 · 직관의 마스터",
    strength:
      "매우 예민한 직관력과 영감, 카리스마를 지녔습니다. 타인에게 영감을 주고 정신적·예술적 영역에서 비전을 제시하는 역할을 합니다.",
    caution:
      "높은 감수성으로 인해 신경이 예민해지거나 불안감을 느끼기 쉬우며, 이상과 현실의 괴리를 조율하는 법을 배워야 합니다.",
  },
  22: {
    baseNumber: 4,
    keywords: "마스터 빌더 · 실현의 마스터",
    strength:
      "가장 강력한 현실화 에너지를 지닌 숫자입니다. 11번의 거대한 비전을 4번의 체계적이고 실용적인 실행력으로 결합해 큰 시스템이나 결과물을 만들어냅니다.",
    caution:
      "스스로에게 거는 기대치가 너무 높아 극심한 스트레스를 받거나, 실패에 대한 두려움으로 에너지를 억누를 수 있습니다.",
  },
  33: {
    baseNumber: 6,
    keywords: "마스터 티처 · 헌신의 마스터",
    strength:
      "조건 없는 사랑과 치유, 이타적 봉사를 상징합니다. 11번의 직관과 22번의 실행력을 바탕으로 공동체를 치유하고 이끄는 스승의 자질을 지녔습니다.",
    caution:
      "세상의 고통을 모두 짊어지려는 과도한 책임감에 지칠 수 있으므로, 건강한 경계선을 설정하는 것이 중요합니다.",
  },
};

const personalYearInterpretations = {
  1: {
    keywords: "새로운 시작 · 독립 · 씨앗 뿌리기",
    guidance:
      "9년 주기의 첫해입니다. 새로운 목표를 세우고 도전하며 주도적으로 움직여야 합니다.",
  },
  2: {
    keywords: "협력 · 인내 · 관계와 조화",
    guidance:
      "1번 해에 뿌린 씨앗이 자라기를 기다리는 시기입니다. 서두르지 말고 타인과 협력하며 내실을 다지세요.",
  },
  3: {
    keywords: "창의성 · 소통 · 확장과 즐거움",
    guidance:
      "에너지가 외부로 발산되는 해입니다. 자기표현, 취미, 사교 활동을 즐기며 아이디어를 넓히기 좋습니다.",
  },
  4: {
    keywords: "안정 · 노력 · 기반 다지기",
    guidance:
      "성실함과 인내가 요구되는 시기입니다. 당장의 성과보다 일상을 체계화하고 튼튼한 토대를 구축하세요.",
  },
  5: {
    keywords: "변화 · 자유 · 모험과 전환점",
    guidance:
      "역동적인 변화가 찾아옵니다. 여행, 이직, 새로운 환경 등 변화를 유연하게 받아들이고 경험의 폭을 넓히세요.",
  },
  6: {
    keywords: "책임 · 가정 · 사랑과 봉사",
    guidance:
      "가족, 연인, 공동체에 대한 책임감이 커집니다. 주변 사람들을 돌보고 관계를 치유하며 안정을 찾는 해입니다.",
  },
  7: {
    keywords: "내면 성찰 · 휴식 · 탐구와 지혜",
    guidance:
      "잠시 멈춰 서서 자신을 돌아보는 시기입니다. 외부 활동보다는 공부, 명상, 재충전에 집중하는 것이 좋습니다.",
  },
  8: {
    keywords: "성취 · 권위 · 물질적 보상",
    guidance:
      "그동안 노력한 결실을 거두는 해입니다. 커리어, 재정, 사회적 지위 등에서 실질적인 성과를 내기 유리합니다.",
  },
  9: {
    keywords: "마무리 · 비움 · 정리와 준비",
    guidance:
      "한 주기를 끝맺는 시기입니다. 불필요한 관계나 습관을 정리하고, 다가올 새로운 1번 해를 맞이할 준비를 하세요.",
  },
};

const form = document.querySelector("#birthdate-form");
const birthdateInput = document.querySelector("#birthdate");
const formError = document.querySelector("#form-error");
const results = document.querySelector("#results");

function sumDigits(value) {
  return String(value)
    .replace(/\D/g, "")
    .split("")
    .reduce((sum, digit) => sum + Number(digit), 0);
}

function reduceToSingleDigit(value, keepMasterNumbers = false) {
  let number = value;

  while (number > 9) {
    if (keepMasterNumbers && [11, 22, 33].includes(number)) {
      return number;
    }
    number = sumDigits(number);
  }

  return number;
}

function calculateLifePath(dateString) {
  return reduceToSingleDigit(sumDigits(dateString), true);
}

function calculatePersonalYear(month, day, year) {
  return reduceToSingleDigit(sumDigits(`${month}${day}${year}`));
}

function formatLocalDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getBirthDate(dateString) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateString);
  if (!match) return null;

  const [, yearText, monthText, dayText] = match;
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  const date = new Date(year, month - 1, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return { year, month, day };
}

function setFormError(message) {
  formError.textContent = message;
  formError.hidden = false;
  birthdateInput.setAttribute("aria-invalid", "true");
}

function renderResults(birthDate) {
  const lifePath = calculateLifePath(birthdateInput.value);
  const interpretation = lifePathInterpretations[lifePath];
  const isMasterNumber = Boolean(interpretation.baseNumber);
  const targetYear = new Date().getFullYear() + 1;
  const personalYear = calculatePersonalYear(
    birthDate.month,
    birthDate.day,
    targetYear,
  );
  const personalYearInterpretation = personalYearInterpretations[personalYear];

  document.querySelector("#life-path-number").textContent = lifePath;
  document.querySelector("#life-path-number").setAttribute(
    "aria-label",
    `Life Path Number ${lifePath}`,
  );
  document.querySelector("#life-path-keywords").textContent = interpretation.keywords;
  document.querySelector("#life-path-strength").textContent =
    interpretation.strength;
  document.querySelector("#life-path-caution").textContent =
    interpretation.caution;
  const masterBaseDetails = document.querySelector("#master-base-details");
  masterBaseDetails.hidden = !isMasterNumber;
  if (isMasterNumber) {
    const baseInterpretation = lifePathInterpretations[interpretation.baseNumber];
    document.querySelector("#master-base-number").textContent =
      interpretation.baseNumber;
    document.querySelector("#master-base-keywords").textContent =
      baseInterpretation.keywords;
    document.querySelector("#master-base-strength").textContent =
      baseInterpretation.strength;
    document.querySelector("#master-base-caution").textContent =
      baseInterpretation.caution;
  }
  document.querySelector("#target-year").textContent = targetYear;
  document.querySelector("#personal-year-intro").textContent =
    `귀하의 ${targetYear}년 개인 연도수는 ${personalYear}년입니다.`;
  document.querySelector("#personal-year-number").textContent = personalYear;
  document.querySelector("#personal-year-number").setAttribute(
    "aria-label",
    `개인연도수 ${personalYear}`,
  );
  document.querySelector("#cycle-year").textContent = personalYear;
  document.querySelector("#cycle-ordinal").textContent = personalYear;
  document.querySelector("#personal-year-keywords").textContent =
    personalYearInterpretation.keywords;
  document.querySelector("#personal-year-guidance").textContent =
    personalYearInterpretation.guidance;

  results.hidden = false;
  results.scrollIntoView({ behavior: "smooth", block: "start" });
}

birthdateInput.max = formatLocalDate(new Date());

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formError.hidden = true;
  birthdateInput.removeAttribute("aria-invalid");

  const birthDate = getBirthDate(birthdateInput.value);
  if (!birthDate) {
    setFormError("유효한 생년월일을 입력해 주세요.");
    return;
  }

  if (birthdateInput.value > formatLocalDate(new Date())) {
    setFormError("미래 날짜는 입력할 수 없습니다.");
    return;
  }

  renderResults(birthDate);
});
