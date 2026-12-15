// 이 값을 '01', '02', '03'처럼 올리면 문서 제목과 화면 버전이 함께 갱신됩니다.
const APP_VERSION = '56';
const WELCOME_HIDE_UNTIL_KEY = 'ryanSubjectFinderWelcomeHideUntil';
const ONE_DAY_MS = 24 * 60 * 60 * 1000;
const SUBJECT_GUIDE_SCRIPT = `subject-guide-data.js?v=${APP_VERSION}`;
const APP_TITLE = `라이언의 2022 선택과목 검색기(ver.${APP_VERSION})`;
document.title = APP_TITLE;
document.querySelectorAll('[data-app-version]').forEach((element) => {
  element.textContent = APP_VERSION;
});

const SUBJECT_GROUPS = [
  {
    group: '국어',
    common: ['공통국어1', '공통국어2'],
    general: ['화법과 언어', '독서와 작문', '문학'],
    career: ['주제 탐구 독서', '문학과 영상', '직무 의사소통'],
    convergence: ['독서 토론과 글쓰기', '매체 의사소통', '언어생활 탐구']
  },
  {
    group: '수학',
    common: ['공통수학1', '공통수학2', '기본수학1', '기본수학2'],
    general: ['대수', '미적분Ⅰ', '확률과 통계'],
    career: ['기하', '미적분Ⅱ', '경제 수학', '인공지능 수학', '직무 수학'],
    convergence: ['수학과 문화', '실용 통계', '수학과제 탐구']
  },
  {
    group: '영어',
    common: ['공통영어1', '공통영어2', '기본영어1', '기본영어2'],
    general: ['영어Ⅰ', '영어Ⅱ', '영어 독해와 작문'],
    career: ['영미 문학 읽기', '영어 발표와 토론', '심화 영어', '심화 영어 독해와 작문', '직무 영어'],
    convergence: ['실생활 영어 회화', '미디어 영어', '세계 문화와 영어']
  },
  {
    group: '사회\n(역사/도덕 포함)',
    common: ['한국사1', '한국사2', '통합사회1', '통합사회2'],
    general: ['세계시민과 지리', '세계사', '사회와 문화', '현대사회와 윤리'],
    career: ['한국지리 탐구', '도시의 미래 탐구', '동아시아 역사 기행', '정치', '법과 사회', '경제', '윤리와 사상', '인문학과 윤리', '국제 관계의 이해'],
    convergence: ['여행지리', '역사로 탐구하는 현대 세계', '사회문제 탐구', '금융과 경제생활', '윤리문제 탐구', '기후변화와 지속가능한 세계']
  },
  {
    group: '과학',
    common: ['통합과학1', '통합과학2', '과학탐구실험1', '과학탐구실험2'],
    general: ['물리학', '화학', '생명과학', '지구과학'],
    career: ['역학과 에너지', '전자기와 양자', '물질과 에너지', '화학 반응의 세계', '세포와 물질대사', '생물의 유전', '지구시스템과학', '행성우주과학'],
    convergence: ['과학의 역사와 문화', '기후변화와 환경생태', '융합과학 탐구']
  },
  {
    group: '체육',
    common: [],
    general: ['체육1', '체육2'],
    career: ['운동과 건강', '스포츠 문화*', '스포츠 과학*'],
    convergence: ['스포츠 생활1', '스포츠 생활2']
  },
  {
    group: '예술',
    common: [],
    general: ['음악', '미술', '연극'],
    career: ['음악 연주와 창작', '음악 감상과 비평', '미술 창작', '미술 감상과 비평'],
    convergence: ['음악과 미디어', '미술과 매체']
  },
  {
    group: '기술·가정/정보',
    common: [],
    general: ['기술·가정', '정보'],
    career: ['로봇과 공학세계', '생활과학 탐구', '인공지능 기초', '데이터 과학'],
    convergence: ['창의 공학 설계', '지식 재산 일반', '생애 설계와 자립*', '아동발달과 부모', '소프트웨어와 생활']
  },
  {
    group: '제2외국어/한문',
    common: [],
    general: ['독일어', '프랑스어', '스페인어', '중국어', '일본어', '러시아어', '아랍어', '베트남어', '한문'],
    career: ['독일어 회화', '프랑스어 회화', '스페인어 회화', '중국어 회화', '일본어 회화', '러시아어 회화', '아랍어 회화', '베트남어 회화', '심화 독일어', '심화 프랑스어', '심화 스페인어', '심화 중국어', '심화 일본어', '심화 러시아어', '심화 아랍어', '심화 베트남어', '한문 고전 읽기'],
    convergence: ['독일어권 문화', '프랑스어권 문화', '스페인어권 문화', '중국 문화', '일본 문화', '러시아 문화', '아랍 문화', '베트남 문화', '언어생활과 한자']
  },
  {
    group: '교양',
    common: [],
    general: ['진로와 직업', '생태와 환경'],
    career: ['인간과 철학', '논리와 사고', '인간과 심리', '교육의 이해', '삶과 종교', '보건'],
    convergence: ['인간과 경제활동', '논술']
  }
];

// 2028학년도 수능 출제 대상: 공통·일반선택 직접 출제(○)와
// 제2외국어·한문 선택영역(선택)을 함께 표시한다.
const CSAT_TESTED_SUBJECTS = new Set([
  '화법과 언어', '독서와 작문', '문학',
  '대수', '미적분Ⅰ', '확률과 통계',
  '영어Ⅰ', '영어Ⅱ',
  '한국사1', '한국사2', '통합사회1', '통합사회2',
  '통합과학1', '통합과학2',
  '독일어', '프랑스어', '스페인어', '중국어', '일본어', '러시아어', '아랍어', '베트남어', '한문'
]);

const SCHOOL_OFFERINGS = {
  '2025': {
    label: '2025 입학생',
    subjects: [
      '공통국어1', '공통국어2', '문학', '화법과 언어', '독서와 작문', '독서 토론과 글쓰기', '주제 탐구 독서', '문학과 영상', '매체 의사소통',
      '공통수학1', '공통수학2', '대수', '미적분Ⅰ', '확률과 통계', '기하', '미적분Ⅱ', '인공지능 수학', '수학과 문화', '실용 통계',
      '공통영어1', '공통영어2', '영어Ⅰ', '영어Ⅱ', '영어 독해와 작문', '심화 영어', '심화 영어 독해와 작문', '미디어 영어', '세계 문화와 영어',
      '한국사1', '한국사2', '통합사회1', '통합사회2', '세계시민과 지리', '세계사', '사회와 문화', '현대사회와 윤리', '한국지리 탐구', '도시의 미래 탐구', '동아시아 역사 기행', '정치', '법과 사회', '경제', '윤리와 사상', '인문학과 윤리', '여행지리', '역사로 탐구하는 현대 세계', '사회문제 탐구', '금융과 경제생활', '윤리문제 탐구', '기후변화와 지속가능한 세계',
      '통합과학1', '통합과학2', '과학탐구실험1', '과학탐구실험2', '물리학', '화학', '생명과학', '지구과학', '역학과 에너지', '전자기와 양자', '물질과 에너지', '화학 반응의 세계', '세포와 물질대사', '생물의 유전', '지구시스템과학', '행성우주과학', '기후변화와 환경생태', '융합과학 탐구',
      '체육1', '체육2', '운동과 건강', '스포츠 생활1', '스포츠 문화', '스포츠 과학',
      '음악', '미술', '음악 감상과 비평', '미술 감상과 비평',
      '정보', '인공지능 기초', '데이터 과학',
      '중국어', '일본어', '중국어 회화', '일본어 회화', '심화 중국어', '심화 일본어', '중국 문화', '일본 문화',
      '진로와 직업', '생태와 환경', '인간과 철학', '논리와 사고', '삶과 종교', '논술'
    ],
    professional: ['프로그래밍', '알고리즘 설계', '컴퓨터 구조', '정보 과학']
  },
  '2026': {
    label: '2026 입학생',
    subjects: [
      '공통국어1', '공통국어2', '문학', '화법과 언어', '독서와 작문', '주제 탐구 독서', '문학과 영상', '직무 의사소통', '매체 의사소통', '언어생활 탐구',
      '공통수학1', '공통수학2', '대수', '미적분Ⅰ', '확률과 통계', '기하', '미적분Ⅱ', '인공지능 수학', '수학과 문화', '실용 통계',
      '공통영어1', '공통영어2', '영어Ⅰ', '영어Ⅱ', '영어 독해와 작문', '영어 발표와 토론', '심화 영어', '심화 영어 독해와 작문', '미디어 영어', '세계 문화와 영어',
      '한국사1', '한국사2', '통합사회1', '통합사회2', '세계시민과 지리', '세계사', '사회와 문화', '현대사회와 윤리', '도시의 미래 탐구', '동아시아 역사 기행', '정치', '법과 사회', '경제', '윤리와 사상', '인문학과 윤리', '여행지리', '역사로 탐구하는 현대 세계', '사회문제 탐구', '윤리문제 탐구', '기후변화와 지속가능한 세계',
      '통합과학1', '통합과학2', '과학탐구실험1', '과학탐구실험2', '물리학', '화학', '생명과학', '지구과학', '역학과 에너지', '전자기와 양자', '물질과 에너지', '화학 반응의 세계', '세포와 물질대사', '생물의 유전', '지구시스템과학', '행성우주과학', '기후변화와 환경생태', '융합과학 탐구',
      '체육1', '체육2', '운동과 건강', '스포츠 생활1', '스포츠 문화', '스포츠 과학',
      '음악', '미술', '음악 연주와 창작', '음악 감상과 비평', '미술 창작', '미술 감상과 비평', '음악과 미디어', '미술과 매체',
      '정보', '인공지능 기초', '데이터 과학',
      '중국어', '일본어', '중국어 회화', '일본어 회화', '심화 중국어', '심화 일본어', '중국 문화', '일본 문화',
      '진로와 직업', '생태와 환경', '인간과 철학', '논리와 사고', '삶과 종교', '논술'
    ],
    professional: ['프로그래밍', '컴퓨터 구조', '정보 과학']
  }
};

Object.values(SCHOOL_OFFERINGS).forEach((entry) => {
  entry.subjectSet = new Set(entry.subjects);
});

const DATA = window.UNIVERSITY_DATA || {};
const REPRESENTATIVE_DATA = window.REPRESENTATIVE_MAJOR_DATA || { majors: {} };
const ALL_SUBJECTS = [...new Set(SUBJECT_GROUPS.flatMap((row) => [
  ...row.common,
  ...row.general,
  ...row.career,
  ...row.convergence
].map((subject) => subject.replace(/\*$/, ''))))];

const SUBJECT_NEEDLES = ALL_SUBJECTS.map(subject => [subject, compact(subject)])
  .sort((a, b) => b[1].length - a[1].length);
const ALIASES = {
  '생물과 유전': '생물의 유전',
  '화학반응의 세계': '화학 반응의 세계',
  '사화와 문화': '사회와 문화',
  '사회 문제 탐구': '사회문제 탐구',
  '수학 과제 탐구': '수학과제 탐구',
  '지구 시스템 과학': '지구시스템과학',
  '행성 우주 과학': '행성우주과학'
};

const TRACK_GROUPS = {
  humanitiesSocial: ['국어', '영어', '사회\n(역사/도덕 포함)'],
  business: ['국어', '영어', '수학', '사회\n(역사/도덕 포함)'],
  stemMedical: ['국어', '영어', '수학', '과학'],
  openMajor: ['국어', '영어', '수학'],
  artsSports: ['국어', '영어', '사회\n(역사/도덕 포함)']
};

const SUBJECT_GROUP_ROWS = {
  '국어교과(군)': '국어',
  '영어교과(군)': '영어',
  '수학교과(군)': '수학',
  '사회교과(군)': '사회\n(역사/도덕 포함)',
  '과학교과(군)': '과학',
  '체육교과(군)': '체육',
  '예술교과(군)': '예술',
  '기술·가정/정보교과(군)': '기술·가정/정보',
  '제2외국어/한문교과(군)': '제2외국어/한문',
  '교양교과(군)': '교양'
};

const AUTO_HIGHLIGHT_MIN_LENGTH = 2;

const state = {
  searchIndex: [],
  matches: [],
  detailMatches: [],
  selectedKey: null,
  core: new Set(),
  recommended: new Set(),
  importantGroups: new Set(),
  statedSubjectGroups: new Set(),
  highlightOnly: false,
  exactMatch: false,
  schoolCohort: '2026',
  schoolOnly: false
};

const elements = {
  homeLink: document.querySelector('#homeLink'),
  sidebar: document.querySelector('#appSidebar'),
  sidebarHomeLink: document.querySelector('#sidebarHomeLink'),
  sidebarViewButtons: document.querySelectorAll('[data-sidebar-view]'),
  searchForm: document.querySelector('#searchForm'),
  searchButton: document.querySelector('#searchButton'),
  searchResetButton: document.querySelector('#searchResetButton'),
  universitySelect: document.querySelector('#universitySelect'),
  majorInput: document.querySelector('#majorInput'),
  exactMatchToggle: document.querySelector('#exactMatchToggle'),
  suggestions: document.querySelector('#suggestions'),
  searchView: document.querySelector('#searchView'),
  detailsView: document.querySelector('#detailsView'),
  searchTab: document.querySelector('#searchTab'),
  detailsTab: document.querySelector('#detailsTab'),
  viewTabs: document.querySelector('.view-tabs'),
  detailUniversitySelect: document.querySelector('#detailUniversitySelect'),
  detailMajorSearch: document.querySelector('#detailMajorSearch'),
  detailCount: document.querySelector('#detailCount'),
  resultList: document.querySelector('#resultList'),
  resultUniversity: document.querySelector('#resultUniversity'),
  resultMajor: document.querySelector('#resultMajor'),
  resultGroup: document.querySelector('#resultGroup'),
  matchedCount: document.querySelector('#matchedCount'),
  coreSubjects: document.querySelector('#coreSubjects'),
  recommendedSubjects: document.querySelector('#recommendedSubjects'),
  additionalNoteBlock: document.querySelector('#additionalNoteBlock'),
  additionalNote: document.querySelector('#additionalNote'),
  commonSummary: document.querySelector('#commonSummary'),
  commonSummaryCore: document.querySelector('#commonSummaryCore'),
  commonSummaryRecommended: document.querySelector('#commonSummaryRecommended'),
  commonSummaryRepresentativePanel: document.querySelector('#commonSummaryRepresentativePanel'),
  commonSummaryRepresentativeTitle: document.querySelector('#commonSummaryRepresentativeTitle'),
  commonSummaryRepresentative: document.querySelector('#commonSummaryRepresentative'),
  curriculumBody: document.querySelector('#curriculumBody'),
  highlightOnly: document.querySelector('#highlightOnly'),
  clearHighlight: document.querySelector('#clearHighlight'),
  schoolOnlyToggle: document.querySelector('#schoolOnlyToggle'),
  schoolCohortInputs: document.querySelectorAll('input[name="schoolCohort"]'),
  schoolCourseListButton: document.querySelector('#schoolCourseListButton'),
  schoolCourseDialog: document.querySelector('#schoolCourseDialog'),
  schoolCourseDialogSummary: document.querySelector('#schoolCourseDialogSummary'),
  schoolCourseDialogBody: document.querySelector('#schoolCourseDialogBody'),
  schoolCourseDialogClose: document.querySelector('#schoolCourseDialogClose'),
  subjectGuideDialog: document.querySelector('#subjectGuideDialog'),
  subjectGuideDialogClose: document.querySelector('#subjectGuideDialogClose'),
  subjectGuideTitle: document.querySelector('#subjectGuideTitle'),
  subjectGuideStatus: document.querySelector('#subjectGuideStatus'),
  subjectGuideContent: document.querySelector('#subjectGuideContent'),
  subjectGuideTagline: document.querySelector('#subjectGuideTagline'),
  subjectGuideType: document.querySelector('#subjectGuideType'),
  subjectGuideGroup: document.querySelector('#subjectGuideGroup'),
  subjectGuideCredits: document.querySelector('#subjectGuideCredits'),
  subjectGuideAchievement: document.querySelector('#subjectGuideAchievement'),
  subjectGuideRank: document.querySelector('#subjectGuideRank'),
  subjectGuideCsat: document.querySelector('#subjectGuideCsat'),
  subjectGuideDefaultCredit: document.querySelector('#subjectGuideDefaultCredit'),
  subjectGuideSource: document.querySelector('#subjectGuideSource'),
  scrollTopButton: document.querySelector('#scrollTopButton'),
  welcomeDialog: document.querySelector('#welcomeDialog'),
  welcomeHideDay: document.querySelector('#welcomeHideDay'),
  welcomeConfirm: document.querySelector('#welcomeConfirm')
};

function compact(value = '') {
  return String(value)
    .normalize('NFKC')
    .toLocaleLowerCase('ko-KR')
    .replace(/[\s·ㆍ•∙‧・･,./()\[\]{}_-]+/g, '');
}

function displayTarget(row) {
  return row.target?.trim() || row.group?.trim() || '모집단위 정보';
}

function includesAny(text, keywords) {
  return keywords.some((keyword) => text.includes(compact(keyword)));
}

function inferAcademicTrack(entry) {
  const targetText = compact(entry.target);
  const text = compact([
    entry.target,
    entry.row.group
  ].filter(Boolean).join(' '));

  if (includesAny(text, ['자유전공', '자율전공', '무전공', '자유전공학부', '자율전공학부'])) return 'openMajor';
  if (includesAny(targetText, ['사학', '역사학', '역사교육', '지리학', '지리교육'])) return 'humanitiesSocial';
  if (includesAny(targetText, ['체육', '스포츠', '미술', '음악', '무용', '연극', '공연예술', '조형', '성악', '기악'])) return 'artsSports';
  if (includesAny(text, ['의예', '의학', '치의예', '치의학', '한의예', '한의학', '약학', '수의예', '수의학', '간호', '보건'])) return 'stemMedical';
  if (includesAny(text, ['상경', '경영', '경제', '회계', '세무', '금융', '무역', '국제통상', '부동산'])) return 'business';
  if (includesAny(text, ['자연과학', '공학', '공과', '이공', '컴퓨터', '소프트웨어', '인공지능', '데이터', '반도체', '전자', '전기', '기계', '화학', '생명', '수학', '물리', '지구과학', '환경', '건축', '통계', '식품', '농학'])) return 'stemMedical';
  if (includesAny(text, ['예체능', '미술', '음악', '체육', '스포츠', '무용', '연극', '공연', '조형', '디자인', '성악', '기악'])) return 'artsSports';
  if (includesAny(text, ['인문', '사회', '국어', '영어', '언어', '문학', '역사', '철학', '법학', '행정', '정치', '외교', '심리', '교육', '문화', '문헌정보', '광고', '미디어', '신문방송'])) return 'humanitiesSocial';
  return '';
}

function inferArtsSubjectGroups(entry) {
  const text = compact([entry.target, entry.row.group].filter(Boolean).join(' '));
  const groups = [];
  if (includesAny(text, ['미술', '디자인', '조형', '회화', '조소', '공예', '시각예술', '음악', '성악', '기악', '작곡', '국악', '무용', '연극', '공연예술'])) groups.push('예술');
  if (includesAny(text, ['체육', '스포츠', '운동', '레저', '생활체육'])) groups.push('체육');
  return groups;
}

function buildIndex() {
  state.searchIndex = Object.entries(DATA).flatMap(([university, rows]) =>
    rows
      .map((row, index) => ({
        key: `${university}:${index}`,
        university,
        index,
        row,
        target: displayTarget(row),
        name: compact(row.target),
        aliases: [...(row.aliases || []), ...(row.target.match(/\(([^()]*(?:전공|학과))\)/)?.[1].split(/,\s*/) || [])].map(compact),
        scopes: [row.group, row.scope].filter(Boolean).map(value =>
          compact(value.replace(/\([^)]*제외\)/g, '').replace(/^.*제외 모집단위$/, ''))
        ).filter(scope => scope && !scope.includes('제외'))
      }))
      .filter((entry) => entry.row.target || entry.row.group)
  );

  const universities = Object.keys(DATA).sort((a, b) => a.localeCompare(b, 'ko'));
  universities.forEach((university) => {
    const option = document.createElement('option');
    option.value = university;
    option.textContent = university;
    elements.universitySelect.append(option);

    const detailOption = option.cloneNode(true);
    elements.detailUniversitySelect.append(detailOption);
  });
}

let activeCustomSelect = null;
const customSelectRegistry = new WeakMap();

function closeCustomSelect(controller) {
  if (!controller) return;
  controller.menu.hidden = true;
  controller.trigger.setAttribute('aria-expanded', 'false');
  controller.host.classList.remove('is-open');
  if (activeCustomSelect === controller) activeCustomSelect = null;
}

function syncCustomSelect(select) {
  const controller = customSelectRegistry.get(select);
  if (!controller) return;
  const selected = select.options[select.selectedIndex];
  controller.value.textContent = selected?.textContent || '선택';
  controller.menu.querySelectorAll('button[data-value]').forEach((button) => {
    const isSelected = button.dataset.value === select.value;
    button.classList.toggle('selected', isSelected);
    button.setAttribute('aria-selected', String(isSelected));
  });
}

function initializeCustomSelect(select) {
  if (!select || customSelectRegistry.has(select)) return;
  const host = select.parentElement;
  const trigger = document.createElement('button');
  const value = document.createElement('span');
  const menu = document.createElement('div');
  const menuId = `${select.id}-custom-menu`;

  host.classList.add('custom-select-host');
  select.classList.add('native-select-hidden');
  select.setAttribute('aria-hidden', 'true');
  select.tabIndex = -1;

  trigger.type = 'button';
  trigger.className = 'custom-select-trigger';
  trigger.setAttribute('aria-haspopup', 'listbox');
  trigger.setAttribute('aria-expanded', 'false');
  trigger.setAttribute('aria-controls', menuId);
  value.className = 'custom-select-value';
  trigger.append(value);

  menu.id = menuId;
  menu.className = 'custom-select-menu';
  menu.setAttribute('role', 'listbox');
  menu.hidden = true;
  [...select.options].forEach((option) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.value = option.value;
    button.textContent = option.textContent;
    button.setAttribute('role', 'option');
    menu.append(button);
  });

  host.append(trigger, menu);
  const controller = { host, select, trigger, value, menu };
  customSelectRegistry.set(select, controller);
  syncCustomSelect(select);

  trigger.addEventListener('click', () => {
    const willOpen = menu.hidden;
    if (activeCustomSelect && activeCustomSelect !== controller) closeCustomSelect(activeCustomSelect);
    if (!willOpen) {
      closeCustomSelect(controller);
      return;
    }
    menu.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    host.classList.add('is-open');
    activeCustomSelect = controller;
    menu.querySelector('.selected')?.scrollIntoView({ block: 'nearest' });
  });

  trigger.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeCustomSelect(controller);
    if (event.key === 'ArrowDown' && menu.hidden) {
      event.preventDefault();
      trigger.click();
    }
  });

  menu.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-value]');
    if (!button) return;
    select.value = button.dataset.value;
    select.dispatchEvent(new Event('change', { bubbles: true }));
    syncCustomSelect(select);
    closeCustomSelect(controller);
    trigger.focus();
  });

  select.addEventListener('change', () => syncCustomSelect(select));
}

function initializeCustomSelects() {
  initializeCustomSelect(elements.universitySelect);
  initializeCustomSelect(elements.detailUniversitySelect);
  document.addEventListener('click', (event) => {
    if (activeCustomSelect && !activeCustomSelect.host.contains(event.target)) closeCustomSelect(activeCustomSelect);
  });
}

function extractSubjects(rawText = '') {
  let source = String(rawText).replace(/(^|[,/]\s*)물리(?=\s*[,/]|$)/g, '$1물리학');
  Object.entries(ALIASES).forEach(([alias, standard]) => {
    source = source.replaceAll(alias, standard);
  });

  const found = [];
  // 교과군 표기의 일부를 독립된 과목으로 재집계하지 않는다.
  let working = compact(source.replace(/제2외국어\s*\/\s*한문|기술[·․.]가정\s*\/\s*(?:정보|교양)/g, ' '));
  SUBJECT_NEEDLES.forEach(([subject, needle]) => {
    if (!needle || !working.includes(needle)) return;
    found.push(subject);
    working = working.replaceAll(needle, '');
  });

  if (source.includes('미적분ⅠⅡ')) {
    if (!found.includes('미적분Ⅰ')) found.push('미적분Ⅰ');
    if (!found.includes('미적분Ⅱ')) found.push('미적분Ⅱ');
  }

  const addSubjects = (subjects) => subjects.forEach((subject) => {
    if (!found.includes(subject)) found.push(subject);
  });
  const compactSource = compact(source);
  if (compactSource.includes('동아시아사')) addSubjects(['동아시아 역사 기행']);
  if (compactSource.includes('한국지리') && !compactSource.includes('한국지리탐구')) addSubjects(['한국지리 탐구']);
  if (compactSource.includes('한국사') && !compactSource.includes('한국사1') && !compactSource.includes('한국사2')) addSubjects(['한국사1', '한국사2']);
  if (compactSource.includes('사회문화') && !compactSource.includes('사회와문화')) addSubjects(['사회와 문화']);
  if (compactSource.includes('정치와법')) addSubjects(['정치', '법과 사회']);

  return found.sort((a, b) => ALL_SUBJECTS.indexOf(a) - ALL_SUBJECTS.indexOf(b));
}

function extractSubjectGroups(rawText = '') {
  const source = String(rawText || '')
    .normalize('NFKC')
    .replace(/[，、;]/g, ',')
    .replace(/\s+(?:및|와|과)\s+/g, ',');
  const delimiter = '(?:^|[,/])\\s*';
  const ending = '(?=$|[,/]|\\s*(?:\\(|교과|영역|과목|진로|전\\s*과목))';
  const rules = [
    ['국어교과(군)', new RegExp(`${delimiter}국어\\s*${ending}`)],
    ['영어교과(군)', new RegExp(`${delimiter}영어\\s*${ending}`)],
    ['수학교과(군)', new RegExp(`${delimiter}수학(?:[①②12])?\\s*${ending}`)],
    ['사회교과(군)', new RegExp(`${delimiter}(?:사회(?:\\s*\\([^)]*\\))?|일반사회|역사|윤리|지리)\\s*${ending}`)],
    ['과학교과(군)', new RegExp(`${delimiter}과학\\s*${ending}`)],
    ['체육교과(군)', new RegExp(`${delimiter}체육\\s*${ending}`)],
    ['예술교과(군)', new RegExp(`${delimiter}예술\\s*${ending}`)],
    ['기술·가정/정보교과(군)', /(?:^|,)\s*(?:기술[·․.]가정\/(?:정보|교양)|기술[·․.]가정\s*교과|정보\s*교과)\s*(?=$|,|영역|과목)/],
    ['제2외국어/한문교과(군)', /(?:^|,)\s*(?:제2외국어(?:\/한문)?|전공 관련 제2외국어\/한문)\s*(?:교과(?:\s*\(군\))?)?\s*(?=$|,|영역|과목|적극|이수|권장)/],
    ['교양교과(군)', new RegExp(`${delimiter}교양\\s*${ending}`)]
  ];
  return rules.filter(([, pattern]) => pattern.test(source)).map(([label]) => label);
}

const COMMON_SUMMARY_LIMIT = 10;
const COMMON_SUMMARY_ORDER = new Map([
  ...Object.keys(SUBJECT_GROUP_ROWS),
  ...ALL_SUBJECTS,
  '전 과목'
].map((item, index) => [item, index]));

function extractRecommendationItems(rawText = '') {
  const broad = compact(rawText) === '전과목' ? ['전 과목'] : [];
  return [...new Set([
    ...extractSubjectGroups(rawText),
    ...extractSubjects(rawText),
    ...broad
  ])];
}

function summarizeRecommendationField(matches, field) {
  const itemsByUniversity = new Map();

  matches.forEach((entry) => {
    const items = extractRecommendationItems(entry.row[field]);
    if (!items.length) return;
    if (!itemsByUniversity.has(entry.university)) itemsByUniversity.set(entry.university, new Set());
    items.forEach((item) => itemsByUniversity.get(entry.university).add(item));
  });

  const counts = new Map();
  itemsByUniversity.forEach((items) => {
    items.forEach((item) => counts.set(item, (counts.get(item) || 0) + 1));
  });

  const universityCount = itemsByUniversity.size;
  const minimumCount = universityCount > 1 ? 2 : 1;
  const items = [...counts.entries()]
    .filter(([, count]) => count >= minimumCount)
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) =>
      b.count - a.count
      || (COMMON_SUMMARY_ORDER.get(a.label) ?? Number.MAX_SAFE_INTEGER) - (COMMON_SUMMARY_ORDER.get(b.label) ?? Number.MAX_SAFE_INTEGER)
      || a.label.localeCompare(b.label, 'ko')
    );

  return { universityCount, items };
}

function renderCommonSummaryItems(container, summary, categoryLabel, options = {}) {
  const visibleItems = summary.items.slice(0, options.limit || COMMON_SUMMARY_LIMIT);
  if (!visibleItems.length) {
    const message = summary.universityCount
      ? `여러 대학에서 공통으로 반복 제시된 ${categoryLabel} 없음`
      : `공식 자료에 별도 ${categoryLabel} 미제시`;
    container.innerHTML = `<span class="common-summary__empty">${message}</span>`;
    return visibleItems;
  }

  container.innerHTML = visibleItems.map(({ label, count }) => {
    const isGroup = Object.hasOwn(SUBJECT_GROUP_ROWS, label);
    const frequency = !options.alwaysShowCount && elements.universitySelect.value && summary.universityCount === 1
      ? '해당 대학'
      : `${count}/${summary.universityCount}개교`;
    return `
      <span class="common-summary__tag${isGroup ? ' common-summary__tag--group' : ''}">
        <strong>${escapeHtml(label)}</strong>
        <small>${frequency}</small>
      </span>`;
  }).join('');
  return visibleItems;
}

function findRepresentativeMajorSummary(query = elements.majorInput.value) {
  const normalizedQuery = compact(query);
  if (!normalizedQuery) return null;
  for (const [major, summary] of Object.entries(REPRESENTATIVE_DATA.majors || {})) {
    if ((summary.aliases || [major]).some((alias) => compact(alias) === normalizedQuery)) {
      return { major, ...summary };
    }
  }
  return null;
}

function renderCommonSummary(matches = []) {
  if (!matches.length) {
    elements.commonSummary.hidden = true;
    elements.commonSummaryCore.innerHTML = '';
    elements.commonSummaryRecommended.innerHTML = '';
    elements.commonSummaryRepresentative.innerHTML = '';
    elements.commonSummaryRepresentativePanel.hidden = true;
    return null;
  }

  const core = summarizeRecommendationField(matches, 'core');
  const recommended = summarizeRecommendationField(matches, 'recommend');
  const representative = elements.universitySelect.value ? null : findRepresentativeMajorSummary();
  const unified = matches.every(entry => entry.row.unified || entry.row.sourceStatus);
  elements.commonSummaryCore.parentElement.hidden = unified;
  elements.commonSummaryRecommended.parentElement.classList.toggle('full-width', unified);
  elements.commonSummaryRecommended.previousElementSibling.lastChild.textContent = unified ? '추천 과목·교과군' : '권장 과목·교과군';
  document.querySelector('#commonSummaryTitle').textContent = matches.length === 1
    ? matches[0].university + ' · ' + matches[0].target
    : '공통 권장 선택과목';
  const visibleCore = renderCommonSummaryItems(elements.commonSummaryCore, core, '핵심 과목·교과군');
  const visibleRecommended = renderCommonSummaryItems(elements.commonSummaryRecommended, recommended, '권장 과목·교과군');
  if (matches.length === 1 && unified && !visibleRecommended.length) {
    const row = matches[0].row;
    elements.commonSummaryRecommended.textContent = row.guidance?.[0]?.[1] || row.recommend || row.note || '별도 지정 과목 없음';
  }
  const visibleRepresentative = representative
    ? renderCommonSummaryItems(elements.commonSummaryRepresentative, representative, '대표 모집단위 반영 과목', {
        limit: representative.items.length,
        alwaysShowCount: true
      })
    : [];
  elements.commonSummaryRepresentativePanel.hidden = !representative;
  if (representative) elements.commonSummaryRepresentativeTitle.textContent = `대표 모집단위 반영 과목 · ${representative.major}`;
  elements.commonSummary.hidden = false;

  return { visibleCore, visibleRecommended, visibleRepresentative };
}

function applyCommonSummaryHighlights(summary) {
  if (!summary) return;
  const coreLabels = summary.visibleCore.map((item) => item.label);
  const recommendedLabels = [
    ...summary.visibleRecommended,
    ...(summary.visibleRepresentative || [])
  ].map((item) => item.label);
  const groupLabels = [...coreLabels, ...recommendedLabels].filter((label) => Object.hasOwn(SUBJECT_GROUP_ROWS, label));
  const coreSubjects = coreLabels.filter((label) => ALL_SUBJECTS.includes(label));
  const recommendedSubjects = recommendedLabels.filter((label) => ALL_SUBJECTS.includes(label));
  const statedRows = groupLabels.map((label) => SUBJECT_GROUP_ROWS[label]).filter(Boolean);
  const highlightedSubjects = new Set([...coreSubjects, ...recommendedSubjects]);
  const highlightedRows = SUBJECT_GROUPS.filter((row) =>
    [...row.common, ...row.general, ...row.career, ...row.convergence]
      .some((subject) => highlightedSubjects.has(subject.replace(/\*$/, '')))
  ).map((row) => row.group);
  const selectedEntry = state.searchIndex.find((entry) => entry.key === state.selectedKey);
  const selectedTrack = selectedEntry ? inferAcademicTrack(selectedEntry) : '';
  const contextRows = selectedEntry
    ? [...(TRACK_GROUPS[selectedTrack] || []), ...inferArtsSubjectGroups(selectedEntry)]
    : [];

  state.core = new Set(coreSubjects);
  state.recommended = new Set(recommendedSubjects);
  state.statedSubjectGroups = new Set(statedRows);
  state.importantGroups = new Set([...contextRows, ...statedRows, ...highlightedRows]);
  elements.highlightOnly.disabled = !coreSubjects.length && !recommendedSubjects.length && !statedRows.length;
  elements.clearHighlight.hidden = false;
}

function currentSchoolOffering() {
  return SCHOOL_OFFERINGS[state.schoolCohort];
}

function isSchoolOffered(subject) {
  return currentSchoolOffering().subjectSet.has(subject.replace(/\*$/, ''));
}

function schoolFilteredSubjects(subjects) {
  return state.schoolOnly ? subjects.filter(isSchoolOffered) : subjects;
}

function renderSchoolCourseDialog() {
  const offering = currentSchoolOffering();
  const sections = SUBJECT_GROUPS.map((row) => {
    const subjects = [...row.common, ...row.general, ...row.career, ...row.convergence]
      .map((subject) => subject.replace(/\*$/, ''))
      .filter((subject) => offering.subjectSet.has(subject));
    if (!subjects.length) return '';
    return `
      <section class="school-course-group">
        <h3>${escapeHtml(row.group.replace('\n', ' '))}</h3>
        <div>${subjects.map((subject) => `<span>${escapeHtml(subject)}</span>`).join('')}</div>
      </section>`;
  }).join('');

  const professional = offering.professional.length
    ? `<section class="school-course-group school-course-group--professional">
        <h3>정보 전문교과</h3>
        <div>${offering.professional.map((subject) => `<span>${escapeHtml(subject)}</span>`).join('')}</div>
      </section>`
    : '';

  elements.schoolCourseDialogSummary.textContent = offering.label;
  elements.schoolCourseDialogBody.innerHTML = `${sections}${professional}`;
}

function courseClass(subject) {
  const plainSubject = subject.replace(/\*$/, '');
  const classes = ['course'];
  if (isSchoolOffered(plainSubject)) classes.push('school-offered');
  if (CSAT_TESTED_SUBJECTS.has(plainSubject)) classes.push('csat-tested');
  if (state.core.has(plainSubject)) classes.push('core');
  if (state.recommended.has(plainSubject)) classes.push('recommended');
  if (state.highlightOnly && !state.core.has(plainSubject) && !state.recommended.has(plainSubject)) classes.push('is-muted');
  return classes.join(' ');
}

function renderCourseCell(subjects) {
  const visibleSubjects = schoolFilteredSubjects(subjects);
  if (!visibleSubjects.length) return '<span class="empty-cell">없음</span>';
  return `<div class="subject-list">${visibleSubjects.map((subject) => {
    const label = subject.replace(/\*$/, '');
    const safeLabel = escapeHtml(label);
    const marked = subject.endsWith('*') ? `${safeLabel}<sup>*</sup>` : safeLabel;
    const isCsatTested = CSAT_TESTED_SUBJECTS.has(label);
    const csatIndex = isCsatTested
      ? '<span class="course-index course-index--csat" aria-hidden="true">수능</span>'
      : '';
    const csatDescription = isCsatTested ? ', 수능 출제 과목' : '';
    return `<button type="button" class="${courseClass(subject)}" data-subject="${safeLabel}" aria-label="${safeLabel} 과목 안내 보기${csatDescription}">${marked}${csatIndex}</button>`;
  }).join('')}</div>`;
}

let subjectGuideLoadPromise = null;
let subjectGuideReturnFocus = null;

function loadSubjectGuideData() {
  if (window.SUBJECT_GUIDE_DATA?.subjects) return Promise.resolve(window.SUBJECT_GUIDE_DATA);
  if (subjectGuideLoadPromise) return subjectGuideLoadPromise;
  subjectGuideLoadPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = SUBJECT_GUIDE_SCRIPT;
    script.async = true;
    script.addEventListener('load', () => {
      if (window.SUBJECT_GUIDE_DATA?.subjects) resolve(window.SUBJECT_GUIDE_DATA);
      else reject(new Error('과목 안내 데이터 형식이 올바르지 않습니다.'));
    }, { once: true });
    script.addEventListener('error', () => reject(new Error('과목 안내 데이터를 불러오지 못했습니다.')), { once: true });
    document.head.append(script);
  });
  return subjectGuideLoadPromise;
}

function showSubjectGuideDialog() {
  if (elements.subjectGuideDialog.open) return;
  if (typeof elements.subjectGuideDialog.showModal === 'function') elements.subjectGuideDialog.showModal();
  else elements.subjectGuideDialog.setAttribute('open', '');
}

function renderSubjectGuide(subject, guide) {
  const meta = guide.meta;
  const row = guide.subjects[subject];
  if (!row) throw new Error(`${subject} 과목 안내를 찾지 못했습니다.`);

  const csatLabels = { '○': '출제', '×': '미출제', '선택': '제2외국어·한문 선택', '-': '해당 없음' };
  elements.subjectGuideTitle.textContent = subject;
  elements.subjectGuideTagline.textContent = row.tagline;
  elements.subjectGuideType.textContent = row.type;
  elements.subjectGuideGroup.textContent = row.group.replace(/\s*\n\s*/g, ' ');
  elements.subjectGuideCredits.textContent = row.credits;
  elements.subjectGuideAchievement.textContent = row.achievement;
  elements.subjectGuideRank.textContent = row.rankGrade === '×' ? '미산출' : row.rankGrade;
  elements.subjectGuideCsat.textContent = csatLabels[row.csat] || row.csat;
  elements.subjectGuideDefaultCredit.hidden = !row.defaultTwoCredits;
  elements.subjectGuideSource.textContent = `${meta.publisher} · ${meta.reportNumber} · 책자 ${row.printedPage}쪽`;
  elements.subjectGuideSource.href = meta.officialUrl;
  elements.subjectGuideStatus.hidden = true;
  elements.subjectGuideContent.hidden = false;
}

function openSubjectGuide(subject, trigger) {
  subjectGuideReturnFocus = trigger;
  elements.subjectGuideTitle.textContent = subject;
  elements.subjectGuideStatus.textContent = '공식 과목 안내를 불러오는 중입니다.';
  elements.subjectGuideStatus.hidden = false;
  elements.subjectGuideContent.hidden = true;
  showSubjectGuideDialog();

  loadSubjectGuideData()
    .then((guide) => renderSubjectGuide(subject, guide))
    .catch((error) => {
      elements.subjectGuideStatus.textContent = error.message;
      elements.subjectGuideStatus.hidden = false;
    });
}

function renderCurriculum() {
  elements.curriculumBody.innerHTML = SUBJECT_GROUPS.map((row) => {
    const rowSubjects = [...row.common, ...row.general, ...row.career, ...row.convergence].map((subject) => subject.replace(/\*$/, ''));
    const visibleRowSubjects = state.schoolOnly ? rowSubjects.filter(isSchoolOffered) : rowSubjects;
    const hasHighlight = visibleRowSubjects.some((subject) => state.core.has(subject) || state.recommended.has(subject));
    const isImportantGroup = state.importantGroups.has(row.group);
    const isStatedSubjectGroup = state.statedSubjectGroups.has(row.group);
    const rowClasses = [
      isImportantGroup ? 'row-important-group' : '',
      isStatedSubjectGroup ? 'row-stated-subject-group' : '',
      hasHighlight ? 'row-has-highlight' : '',
      state.highlightOnly && !hasHighlight && !isStatedSubjectGroup ? 'row-is-muted' : ''
    ].filter(Boolean).join(' ');
    return `
      <tr class="${rowClasses}">
        <th scope="row">${row.group.replace('\n', '<br>')}</th>
        <td data-label="공통 과목">${renderCourseCell(row.common)}</td>
        <td data-label="일반 선택">${renderCourseCell(row.general)}</td>
        <td data-label="진로 선택">${renderCourseCell(row.career)}</td>
        <td data-label="융합 선택">${renderCourseCell(row.convergence)}</td>
      </tr>`;
  }).join('');
}

function scoreEntry(entry, query, exactMatch = state.exactMatch) {
  if (!query) return 1;
  if (entry.name === query) return 120;
  if (entry.aliases.includes(query)) return 110;
  if (exactMatch) return 0;
  if (entry.name.startsWith(query)) return 100;
  if (entry.name.includes(query)) return 80;
  if (entry.aliases.some(name => name.includes(query))) return 70;
  if (entry.scopes.includes(query)) return 60;
  return entry.scopes.some(name => /대학$|과학원$/.test(name) && name.includes(query)) ? 45 : 0;
}

// 두 검색창 모두 실제 이름·소속만 사용한다. 유사 계열의 다른 학과로 대체하지 않는다.
function matchingPrograms(university, query, exact) {
  const results = [];
  for (const entry of state.searchIndex) {
    if (university && entry.university !== university) continue;
    const score = scoreEntry(entry, query, exact);
    if (score) results.push({ ...entry, score });
  }
  return results.sort((a,b) => b.score - a.score || a.target.localeCompare(b.target, 'ko') || a.university.localeCompare(b.university, 'ko'));
}

function findMatches() {
  return matchingPrograms(elements.universitySelect.value, compact(elements.majorInput.value), state.exactMatch);
}

function renderSuggestions() {
  const query = compact(elements.majorInput.value);
  if (!query) {
    hideSuggestions();
    return;
  }

  const matches = findMatches().slice(0, 10);
  elements.suggestions.hidden = false;
  elements.majorInput.setAttribute('aria-expanded', 'true');

  if (!matches.length) {
    elements.suggestions.innerHTML = '<div class="empty-suggestion">일치하는 모집단위가 없습니다. 더 짧은 단어로 검색해 보세요.</div>';
    return;
  }

  elements.suggestions.innerHTML = matches.map((entry) => `
    <button type="button" role="option" data-key="${entry.key}">
      <strong>${entry.university}</strong>
      <span>${entry.target}</span>
    </button>`).join('');
}

function hideSuggestions() {
  elements.suggestions.hidden = true;
  elements.majorInput.setAttribute('aria-expanded', 'false');
}

function escapeHtml(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function escapeRegExp(value = '') {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function renderTags(container, subjects, rawText, emptyMessage, subjectGroups = []) {
  const groupTags = [...new Set(subjectGroups)];
  if (subjects.length || groupTags.length) {
    container.innerHTML = [
      ...groupTags.map((group) => `<span class="subject-tag subject-tag--group">${escapeHtml(group)}</span>`),
      ...subjects.map((subject) => `<span class="subject-tag">${escapeHtml(subject)}</span>`)
    ].join('');
    return;
  }

  const shortRecommendation = compact(rawText) === '전과목' ? '전 과목' : '';
  container.innerHTML = shortRecommendation
    ? `<span class="subject-tag subject-tag--broad">${shortRecommendation}</span>`
    : `<span class="empty-tag">${escapeHtml(emptyMessage)}</span>`;
}

function renderSubjectPanels(entry) {
  const row = entry.row;
  const meaningful = value => value && value.trim() !== '-';
  const single = !row.panels && (!meaningful(row.core) || !meaningful(row.recommend));
  const parts = row.panels || [
    ['핵심 과목', row.core],
    [row.unified ? '추천 과목·교과군' : '권장 과목', row.recommend]
  ];
  const named = new Set(schoolFilteredSubjects(extractSubjects([row.core, row.recommend].filter(Boolean).join(', '))));
  const groups = new Set();
  [elements.coreSubjects, elements.recommendedSubjects].forEach((container, i) => {
    const section = container.closest('.recommendation');
    const [title, raw] = parts[i];
    section.hidden = single && !meaningful(raw);
    section.classList.toggle('full-width', single);
    section.querySelector('h3').textContent = title;
    container.replaceChildren();
    if (section.hidden) return;
    const all = extractSubjects(raw);
    const visible = state.schoolOnly ? all.filter(isSchoolOffered) : all;
    const labels = extractSubjectGroups(raw);
    visible.forEach(subject => named.add(subject));
    labels.forEach(label => groups.add(label));
    const fallback = all.length ? '본교 개설 과목과 일치하지 않음' : raw;
    renderTags(container, visible, raw, fallback, labels);
  });
  const count = elements.matchedCount;
  count.parentElement.hidden = !named.size && !groups.size;
  count.textContent = named.size || groups.size;
  count.nextElementSibling.textContent = named.size ? '과목' : '교과군';
  count.parentElement.setAttribute('aria-label', named.size ? '중복을 제외한 과목명 수' : '제시된 교과군 수');
}

function renderAdditionalNote(entry) {
  const { row } = entry;
  const items = [];
  if (row.majors?.length) items.push(['세부 전공', row.majors.join(', ')]);
  if (row.guidance) {
    items.push(...row.guidance);
  } else {
    for (const [title, text] of row.panels || [['핵심 이수 조건',row.core], [row.unified ? '이수 기준' : '권장 이수 조건',row.recommend]]) {
      if (!text || text === '-' || compact(text) === '전과목') continue;
      const subjects = extractSubjects(text);
      const groups = extractSubjectGroups(text);
      if (!subjects.length && !groups.length) continue;
      // Preserve alternatives, quantities, qualifiers and subject wording not captured by tags.
      const tokens = text.split(/[,/]/).map(compact);
      if (!tokens.every(token => subjects.some(s => compact(s) === token) ||
        groups.some(g => compact(g.replace('교과(군)', '')) === token))) items.push([title, text]);
    }
    if (row.note) {
      const lines = row.note.split(/\s+(?=[*-][가-힣‘])/).map(s => s.replace(/^[*-]\s*/, '').trim()).filter(Boolean);
      for (const line of lines) {
        const match = line.match(/^([^:]{1,13}):\s*(.+)$/);
        items.push(match ? [match[1], match[2]] : ['',line]);
      }
    }
  }
  if (row.unified && !row.panels && !row.guidance && !row.sourceStatus && row.sheetRow) {
    const subjects = extractSubjects(row.recommend);
    if (subjects.length >= 2 && !row.note && !items.length) {
      for (const [type, label] of [['common','공통 과목'], ['general','일반선택'], ['career','진로선택'], ['convergence','융합선택']]) {
        const names = subjects.filter(name => SUBJECT_GROUPS.some(group => group[type].some(s => s.replace(/\*$/, '') === name)));
        if (names.length) items.push([label, names.join(', ')]);
      }
    }
    items.push(['추천 범위', '대학이 핵심과 권장을 구분하지 않고 제시한 항목입니다.']);
  }
  if (!row.unified && !row.sourceStatus && !row.panels) {
    const core = row.core && row.core !== '-';
    const rec = row.recommend && row.recommend !== '-';
    if (core || rec) items.push(['과목 구분', core && rec
      ? '핵심은 우선 이수를, 권장은 가급적 이수를 추천하는 과목입니다.'
      : core ? '핵심 과목만 제시했습니다. 별도로 구분한 권장 과목은 없습니다.'
        : '권장 과목만 제시했습니다. 별도로 구분한 핵심 과목은 없습니다.']);
  }
  const link = document.querySelector('#detailSource');
  link.hidden = !row.sheetRow && !row.url;
  link.href = row.url || 'https://www.adiga.kr/uct/ces/archiveView.do?menuId=PCUCTCES1000&prtlBbsId=26634';
  link.textContent = link.hidden ? '' : (row.citation || '대교협 · 어디가 권장과목표 ' + row.sheetRow + '행') + ' ↗';
  elements.additionalNoteBlock.hidden = !items.length && link.hidden;
  elements.additionalNote.innerHTML = items.map(([label, text]) =>
    '<div class="additional-note__item' + (label ? '' : ' additional-note__item--plain') + '">' +
      (label ? '<strong>' + escapeHtml(label) + '</strong>' : '') +
      '<p>' + formatAdditionalNote(text) + '</p></div>'
  ).join('');
}

function formatAdditionalNote(value) {
  const safeText = escapeHtml(value);
  const subjectTerms = [
    ...ALL_SUBJECTS,
    ...Object.keys(SUBJECT_GROUP_ROWS),
    '미적분ⅠⅡ',
    '전 과목'
  ].sort((a, b) => b.length - a.length).map(escapeRegExp);
  const groupPattern = '(?:제2외국어\\/한문|기술[·․.]가정(?:\\/정보)?|국어|영어|수학|사회|과학|체육|예술|정보|교양)(?:\\s*교과(?:\\s*\\(군\\))?)?(?![가-힣])';
  const emphasisPattern = new RegExp(`(${subjectTerms.join('|')}|${groupPattern}|\\d+\\s*과목\\s*이상)`, 'g');
  return safeText.replace(emphasisPattern, '<mark class="additional-note__emphasis">$1</mark>');
}

// Keep the original conditions visible even when the source has a long note.

function selectResult(key, options = {}) {
  const entry = state.searchIndex.find((item) => item.key === key);
  if (!entry) return;

  state.selectedKey = key;
  const coreSubjects = extractSubjects(entry.row.core);
  const recommendedSubjects = extractSubjects(entry.row.recommend);
  const coreGroups = extractSubjectGroups(entry.row.core);
  const recommendedGroups = extractSubjectGroups(entry.row.recommend);

  if (options.updateHighlight !== false) {
    state.transferQuery = elements.majorInput.value;
    state.core = new Set(coreSubjects);
    state.recommended = new Set(recommendedSubjects);
    const track = inferAcademicTrack(entry);
    const statedGroupRows = [...coreGroups, ...recommendedGroups].map((group) => SUBJECT_GROUP_ROWS[group]).filter(Boolean);
    state.statedSubjectGroups = new Set(statedGroupRows);
    const highlightedSubjectSet = new Set([...coreSubjects, ...recommendedSubjects].map((subject) => subject.replace(/\*$/, '')));
    const highlightedSubjectRows = SUBJECT_GROUPS.filter((row) =>
      [...row.common, ...row.general, ...row.career, ...row.convergence]
        .some((subject) => highlightedSubjectSet.has(subject.replace(/\*$/, '')))
    ).map((row) => row.group);
    state.importantGroups = new Set([
      ...(TRACK_GROUPS[track] || []),
      ...inferArtsSubjectGroups(entry),
      ...statedGroupRows,
      ...highlightedSubjectRows
    ]);
  }

  elements.resultUniversity.textContent = `${entry.university} 2028 권장 이수과목`;
  elements.resultMajor.textContent = entry.target;
  elements.resultGroup.textContent = [...new Set([entry.row.scope, entry.row.group, entry.row.area].filter(v => v && v !== entry.target))].join(' · ');
  renderSubjectPanels(entry);
  renderAdditionalNote(entry);
  elements.detailUniversitySelect.value = entry.university;
  syncCustomSelect(elements.detailUniversitySelect);

  if (options.updateHighlight !== false) {
    elements.highlightOnly.disabled = false;
    elements.clearHighlight.hidden = false;
  }

  renderResultList();
  renderCurriculum();
}

function renderResultList() {
  elements.detailCount.textContent = state.detailMatches.length;
  if (!state.detailMatches.length) {
    elements.resultList.innerHTML = '<p class="detail-empty">일치하는 모집단위가 없습니다.</p>';
    return;
  }

  elements.resultList.innerHTML = state.detailMatches.map((entry) => `
    <button type="button" class="${entry.key === state.selectedKey ? 'active' : ''}" data-key="${entry.key}">
      <span>${entry.target}</span>
      <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7 5 5 5-5 5"/></svg>
    </button>`).join('');
}

function scrollBehavior() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
}

function setActiveView(view, options = {}) {
  window.clearTimeout(autoHighlightTimer);
  const isSearch = view === 'search';
  elements.searchView.hidden = !isSearch;
  elements.detailsView.hidden = isSearch;
  elements.searchTab.classList.toggle('active', isSearch);
  elements.detailsTab.classList.toggle('active', !isSearch);
  elements.searchTab.setAttribute('aria-selected', String(isSearch));
  elements.detailsTab.setAttribute('aria-selected', String(!isSearch));
  elements.sidebarViewButtons.forEach((button) => {
    const isActive = button.dataset.sidebarView === view;
    button.classList.toggle('active', isActive);
    if (isActive) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });

  if (!isSearch) {
    const selectedEntry = state.searchIndex.find((entry) => entry.key === state.selectedKey);
    const university = selectedEntry?.university || elements.detailUniversitySelect.value;
    if (selectedEntry && state.transferQuery != null) {
      elements.detailMajorSearch.value = state.transferQuery;
      state.transferQuery = null;
    }
    loadUniversityDetails(university, state.selectedKey);
  }

  if (options.scroll !== false) {
    elements.viewTabs.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
  }
}

function returnToHome() {
  setActiveView('search', { scroll: false });
  window.scrollTo({ top: 0, behavior: scrollBehavior() });
}

function loadUniversityDetails(university, preferredKey) {
  const query = compact(elements.detailMajorSearch.value);
  const matches = matchingPrograms(university, query, false);
  state.detailMatches = matches;
  const noMatch = document.querySelector('#detailNoMatch');
  document.querySelector('#resultCard').hidden = !matches.length;
  noMatch.hidden = Boolean(matches.length);
  if (!matches.length) {
    state.selectedKey = null;
    noMatch.textContent = university + '에서 ‘' + elements.detailMajorSearch.value.trim() + '’에 해당하는 모집단위를 찾지 못했습니다. 학과명 일부나 단과대학명으로 검색해 보세요.';
    renderResultList();
    return;
  }
  noMatch.textContent = '';
  const key = preferredKey && matches.some((entry) => entry.key === preferredKey) ? preferredKey : matches[0].key;
  selectResult(key, { updateHighlight: false });
}

function runSearch(preferredKey) {
  window.clearTimeout(autoHighlightTimer);
  hideSuggestions();
  if (!compact(elements.majorInput.value)) {
    resetHighlights();
    setActiveView('search', { scroll: false });
    elements.majorInput.setCustomValidity('학과 또는 전공을 입력하세요.');
    elements.majorInput.reportValidity();
    elements.majorInput.focus({ preventScroll: true });
    return;
  }

  const matches = findMatches();
  if (!matches.length) {
    resetHighlights();
    elements.majorInput.setCustomValidity('일치하는 대학 또는 모집단위가 없습니다. 더 짧은 검색어를 입력해 주세요.');
    elements.majorInput.reportValidity();
    return;
  }

  elements.majorInput.setCustomValidity('');
  state.matches = matches;
  const selected = preferredKey && matches.some((entry) => entry.key === preferredKey) ? preferredKey : matches[0].key;
  selectResult(selected, { updateHighlight: true });
  applyCommonSummaryHighlights(renderCommonSummary(matches));
  renderCurriculum();
  setActiveView('search', { scroll: false });
  elements.commonSummary.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
}

function resetHighlights() {
  state.transferQuery = null;
  state.selectedKey = null;
  state.matches = [];
  state.core = new Set();
  state.recommended = new Set();
  state.importantGroups = new Set();
  state.statedSubjectGroups = new Set();
  state.highlightOnly = false;
  elements.highlightOnly.checked = false;
  elements.highlightOnly.disabled = true;
  elements.clearHighlight.hidden = true;
  renderCommonSummary();
  renderCurriculum();
}

let autoHighlightTimer;

function scheduleAutoHighlight() {
  window.clearTimeout(autoHighlightTimer);
  const query = compact(elements.majorInput.value);
  if (query.length < AUTO_HIGHLIGHT_MIN_LENGTH) {
    resetHighlights();
    return;
  }

  autoHighlightTimer = window.setTimeout(() => {
    const matches = findMatches();
    if (!matches.length) {
      resetHighlights();
      return;
    }

    state.matches = matches;
    selectResult(matches[0].key, { updateHighlight: true });
    applyCommonSummaryHighlights(renderCommonSummary(matches));
    renderCurriculum();
    setActiveView('search', { scroll: false });
  }, 120);
}

elements.searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  runSearch();
});

elements.searchButton.addEventListener('click', (event) => {
  event.preventDefault();
  runSearch();
});

elements.searchResetButton.addEventListener('click', () => {
  window.clearTimeout(autoHighlightTimer);
  elements.universitySelect.value = '';
  syncCustomSelect(elements.universitySelect);
  elements.majorInput.value = '';
  elements.exactMatchToggle.checked = false;
  state.exactMatch = false;
  elements.majorInput.setCustomValidity('');
  hideSuggestions();
  resetHighlights();
  setActiveView('search', { scroll: false });
  elements.majorInput.focus();
});

elements.majorInput.addEventListener('input', () => {
  elements.majorInput.setCustomValidity('');
  renderSuggestions();
  scheduleAutoHighlight();
});

elements.majorInput.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' || event.isComposing) return;
  event.preventDefault();
  runSearch();
});

elements.majorInput.addEventListener('focus', renderSuggestions);

elements.universitySelect.addEventListener('change', () => {
  elements.majorInput.setCustomValidity('');
  renderSuggestions();
  scheduleAutoHighlight();
});

elements.exactMatchToggle.addEventListener('change', () => {
  state.exactMatch = elements.exactMatchToggle.checked;
  elements.majorInput.setCustomValidity('');
  renderSuggestions();
  scheduleAutoHighlight();
});

elements.suggestions.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-key]');
  if (!button) return;
  const entry = state.searchIndex.find((item) => item.key === button.dataset.key);
  if (!entry) return;
  elements.universitySelect.value = entry.university;
  syncCustomSelect(elements.universitySelect);
  elements.majorInput.value = entry.target;
  runSearch(entry.key);
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.field--major')) hideSuggestions();
});

elements.resultList.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-key]');
  if (button) selectResult(button.dataset.key, { updateHighlight: false });
});

elements.detailUniversitySelect.addEventListener('change', () => {
  elements.detailMajorSearch.value = '';
  loadUniversityDetails(elements.detailUniversitySelect.value);
});

elements.detailMajorSearch.addEventListener('input', () => {
  loadUniversityDetails(elements.detailUniversitySelect.value);
});

elements.viewTabs.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-view]');
  if (button) setActiveView(button.dataset.view);
});

elements.sidebarViewButtons.forEach((button) => {
  button.addEventListener('click', () => setActiveView(button.dataset.sidebarView));
});

[elements.homeLink, elements.sidebarHomeLink].filter(Boolean).forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    returnToHome();
  });
});

if (elements.sidebar) {
  const openSidebar = () => elements.sidebar.classList.remove('is-content-hovered');
  const closeSidebar = () => elements.sidebar.classList.add('is-content-hovered');
  elements.sidebar.addEventListener('pointerenter', openSidebar);
  elements.sidebar.addEventListener('focusin', openSidebar);
  document.querySelectorAll('.hero, main, footer').forEach((region) => {
    region.addEventListener('pointerenter', closeSidebar);
  });
}

elements.highlightOnly.addEventListener('change', () => {
  state.highlightOnly = elements.highlightOnly.checked;
  renderCurriculum();
});

elements.clearHighlight.addEventListener('click', resetHighlights);

function refreshSchoolCourseFilter() {
  renderCurriculum();
  if (state.selectedKey) selectResult(state.selectedKey, { updateHighlight: false });
}

elements.schoolOnlyToggle.addEventListener('change', () => {
  state.schoolOnly = elements.schoolOnlyToggle.checked;
  refreshSchoolCourseFilter();
});

elements.schoolCohortInputs.forEach((input) => {
  input.addEventListener('change', () => {
    if (!input.checked) return;
    state.schoolCohort = input.value;
    refreshSchoolCourseFilter();
  });
});

elements.schoolCourseListButton.addEventListener('click', () => {
  renderSchoolCourseDialog();
  if (typeof elements.schoolCourseDialog.showModal === 'function') {
    elements.schoolCourseDialog.showModal();
  } else {
    elements.schoolCourseDialog.setAttribute('open', '');
  }
});

elements.schoolCourseDialogClose.addEventListener('click', () => elements.schoolCourseDialog.close());
elements.schoolCourseDialog.addEventListener('click', (event) => {
  if (event.target === elements.schoolCourseDialog) elements.schoolCourseDialog.close();
});

elements.curriculumBody.addEventListener('click', (event) => {
  const course = event.target.closest('button.course[data-subject]');
  if (course) openSubjectGuide(course.dataset.subject, course);
});

elements.subjectGuideDialogClose.addEventListener('click', () => elements.subjectGuideDialog.close());
elements.subjectGuideDialog.addEventListener('click', (event) => {
  if (event.target === elements.subjectGuideDialog) elements.subjectGuideDialog.close();
});
elements.subjectGuideDialog.addEventListener('close', () => {
  if (subjectGuideReturnFocus?.isConnected) subjectGuideReturnFocus.focus();
  subjectGuideReturnFocus = null;
});

function updateScrollTopButton() {
  elements.scrollTopButton.classList.toggle('visible', window.scrollY > 520);
}

elements.scrollTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: scrollBehavior() });
});
window.addEventListener('scroll', updateScrollTopButton, { passive: true });
updateScrollTopButton();

buildIndex();
initializeCustomSelects();
renderCurriculum();

function welcomeShouldOpen() {
  try {
    const hiddenUntil = Number(window.localStorage.getItem(WELCOME_HIDE_UNTIL_KEY));
    if (Number.isFinite(hiddenUntil) && hiddenUntil > Date.now()) return false;
    window.localStorage.removeItem(WELCOME_HIDE_UNTIL_KEY);
  } catch (error) {
    /* Storage can be unavailable in restricted local-file environments. */
  }
  return true;
}

elements.welcomeDialog.addEventListener('cancel', (event) => event.preventDefault());
elements.welcomeConfirm.addEventListener('click', () => {
  if (elements.welcomeHideDay.checked) {
    try {
      window.localStorage.setItem(WELCOME_HIDE_UNTIL_KEY, String(Date.now() + ONE_DAY_MS));
    } catch (error) {
      /* The dialog still closes even when storage is unavailable. */
    }
  }
  elements.welcomeDialog.close();
});

if (welcomeShouldOpen()) {
  if (typeof elements.welcomeDialog.showModal === 'function') {
    elements.welcomeDialog.showModal();
  } else {
    elements.welcomeDialog.setAttribute('open', '');
  }
}
