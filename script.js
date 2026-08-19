const questions = [
  {
    question: "파이썬에서 리스트의 마지막 요소를 가져오는 올바른 표기는 무엇인가요?",
    choices: ["array[-1]", "list[-1]", "list.last()", "list.get(-1)"],
    answer: 1,
    explanation: "파이썬 리스트는 음수 인덱스를 지원하며 list[-1]은 마지막 요소를 반환합니다.",
  },
  {
    question: "Pandas에서 DataFrame의 특정 열을 선택할 때 권장되는 구문은 무엇인가요?",
    choices: ["df['column']", "df.column()", "df.column", "df[:, 'column']"],
    answer: 0,
    explanation: "df['column']는 모든 열 이름에 대해 안정적으로 작동하며 Pandas에서 가장 일반적인 선택 방식입니다.",
  },
  {
    question: "머신러닝에서 과적합(overfitting)은 주로 어떤 상황에서 발생하나요?",
    choices: ["훈련 데이터에 모델이 너무 잘 맞을 때", "훈련 데이터가 너무 적을 때", "테스트 데이터의 분포가 바뀔 때", "모델이 너무 단순할 때"],
    answer: 0,
    explanation: "과적합은 모델이 훈련 데이터의 잡음까지 학습하여 일반화 성능이 떨어질 때 발생합니다.",
  },
  {
    question: "모델의 일반화 성능을 평가하기 위해 학습/테스트 데이터를 나누는 주된 이유는 무엇인가요?",
    choices: ["테스트 데이터에서 모델 성능을 최적화하기 위해", "모델이 훈련 데이터를 기억하는지 확인하기 위해", "학습 데이터의 크기를 줄이기 위해", "실제 배포 환경과 동일하게 만들기 위해"],
    answer: 1,
    explanation: "학습/테스트 분리는 모델이 본 적 없는 데이터에서 얼마나 잘 작동하는지 평가하기 위함입니다.",
  },
  {
    question: "딥러닝에서 활성화 함수로 ReLU를 사용하는 주요 이점은 무엇인가요?",
    choices: ["출력값을 항상 0과 1로 제한", "기울기 소실 문제를 완화", "항상 선형 변환을 적용", "모든 입력에 대해 음수를 출력"],
    answer: 1,
    explanation: "ReLU는 양수 영역에서 기울기가 1이므로 깊은 신경망에서 기울기 소실 문제를 완화합니다.",
  },
  {
    question: "생성형 AI에서 RAG(Retrieval-Augmented Generation)의 핵심 목적은 무엇인가요?",
    choices: ["모델 크기를 줄이기 위해", "추론 속도를 높이기 위해", "외부 지식을 검색해 응답을 개선하기 위해", "학습 데이터를 자동으로 수집하기 위해"],
    answer: 2,
    explanation: "RAG는 외부 문서를 검색해 모델 응답에 필요한 추가 지식을 제공하는 방식입니다.",
  },
  {
    question: "LLM에 프롬프트를 설계할 때 가장 중요한 요소는 무엇인가요?",
    choices: ["최대한 짧게 작성하는 것", "모델의 온도를 낮추는 것", "명확하고 구체적으로 지시하는 것", "한 번에 많은 문장을 입력하는 것"],
    answer: 2,
    explanation: "명확하고 구체적인 프롬프트는 모델이 원하는 답변을 생성하는 데 가장 큰 영향을 줍니다.",
  },
  {
    question: "머신러닝 모델이 새로운 데이터에 대해 잘 예측하도록 하기 위해 필요한 것은 무엇인가요?",
    choices: ["훈련 데이터의 정확도만 높이는 것", "검증 데이터에서의 성능도 고려하는 것", "모델을 가능한 한 복잡하게 만드는 것", "훈련 데이터를 최대한 많이 반복 학습하는 것"],
    answer: 1,
    explanation: "검증/테스트 성능을 통해 모델 일반화 능력을 평가하는 것이 중요합니다.",
  },
  {
    question: "딥러닝에서 과적합을 완화하기 위한 방법으로 적절하지 않은 것은?",
    choices: ["드롭아웃을 사용하는 것", "데이터 증강을 활용하는 것", "모델 파라미터 수를 늘리는 것", "조기 종료를 적용하는 것"],
    answer: 2,
    explanation: "모델 파라미터 수를 늘리면 과적합이 더 심해질 수 있어 완화 방법이 아닙니다.",
  },
  {
    question: "LLM 기반 에이전트가 외부 도구를 호출할 수 있도록 만드는 이유는 무엇인가요?",
    choices: ["모델 크기를 작게 유지하기 위해", "도메인 특정 작업을 수행하기 위해", "훈련 시간을 단축하기 위해", "모델의 수렴을 보장하기 위해"],
    answer: 1,
    explanation: "에이전트는 외부 도구를 활용해 검색, 계산, API 호출 등 특정 작업을 수행하기 위해 설계됩니다.",
  },
];

let currentIndex = 0;
let score = 0;
let answered = false;

const questionCounter = document.getElementById("question-counter");
const questionText = document.getElementById("question-text");
const choicesContainer = document.getElementById("choices");
const feedbackPanel = document.getElementById("feedback-panel");
const feedbackText = document.getElementById("feedback-text");
const explanationText = document.getElementById("explanation-text");
const nextButton = document.getElementById("next-button");
const retryButton = document.getElementById("retry-button");

function renderQuestion() {
  const current = questions[currentIndex];
  questionCounter.textContent = `${currentIndex + 1} / ${questions.length}`;
  questionText.textContent = current.question;
  choicesContainer.innerHTML = "";
  feedbackPanel.classList.add("hidden");
  nextButton.disabled = true;
  answered = false;

  current.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.className = "choice-button";
    button.textContent = `${String.fromCharCode(65 + index)}. ${choice}`;
    button.type = "button";
    button.addEventListener("click", () => handleChoice(index, button));
    choicesContainer.appendChild(button);
  });
}

function handleChoice(index, button) {
  if (answered) return;
  answered = true;
  const current = questions[currentIndex];
  const isCorrect = index === current.answer;
  if (isCorrect) {
    score += 1;
    feedbackText.innerHTML = `<strong>정답!</strong> 잘 풀었습니다.`;
  } else {
    feedbackText.innerHTML = `<strong>오답.</strong> 정답은 ${String.fromCharCode(65 + current.answer)}번입니다.`;
  }

  explanationText.textContent = current.explanation;
  feedbackPanel.classList.remove("hidden");

  const buttons = choicesContainer.querySelectorAll("button");
  buttons.forEach((btn, idx) => {
    btn.classList.add("disabled");
    if (idx === current.answer) {
      btn.classList.add("correct");
    }
    if (idx === index && !isCorrect) {
      btn.classList.add("wrong");
    }
  });

  nextButton.disabled = false;
}

function showResult() {
  questionCounter.textContent = "퀴즈 완료";
  questionText.textContent = `총점 ${score} / ${questions.length}`;
  choicesContainer.innerHTML = "";
  feedbackText.innerHTML = "<strong>최종 결과</strong>";
  explanationText.textContent = getGradeMessage();
  feedbackPanel.classList.remove("hidden");
  nextButton.classList.add("hidden");
  retryButton.classList.remove("hidden");
}

function getGradeMessage() {
  if (score >= 9) return "AI 마스터: 개념을 잘 이해하고 있습니다.";
  if (score >= 7) return "AI 활용자: 복습이 잘 되어 있습니다.";
  if (score >= 5) return "AI 탐색자: 기본 개념은 잡혔지만 복습이 필요합니다.";
  return "AI 입문자: 주요 개념을 다시 확인해 보세요.";
}

nextButton.addEventListener("click", () => {
  currentIndex += 1;
  if (currentIndex < questions.length) {
    renderQuestion();
  } else {
    showResult();
  }
});

retryButton.addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  nextButton.classList.remove("hidden");
  retryButton.classList.add("hidden");
  renderQuestion();
});

renderQuestion();
