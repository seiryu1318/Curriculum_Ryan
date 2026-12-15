/*
 * 대학 입학처와 대입정보포털이 공개한 2028학년도 권장 이수과목 보완 자료
 * 연세대학교, 이화여자대학교 및 교육대학교 공식 공개 안내 기준
 */
(function addSupplementalUniversityData() {
  const data = window.UNIVERSITY_DATA || (window.UNIVERSITY_DATA = {});

  // Sheet1의 F:G 병합은 등급을 나누지 않은 한 묶음이다. 원본 행 번호를 유지한다.
  const merged = [[5,56],[203,210],[258,319],[396,472],[505,506],[508,580],
    [612,632],[634,751],[764,764],[775,910],[1017,1362]];
  const original = Object.values(data).flat();
  original.forEach((row, i) => {
    row.sheetRow = i + 5;
    if (merged.some(([first, last]) => first <= row.sheetRow && row.sheetRow <= last)) {
      row.unified = true;
    }
  });
  // 수직 병합에서만 윗행 값을 복원한다. 일반 빈칸과 '-'는 그대로 둔다.
  for (const [start, fields] of [[370, ['core']], [373, ['core','recommend','note']],
    [377, ['core']], [276, ['note']], [696, ['note']], [1017, ['note']]]) {
    for (const field of fields) {
      const value = original[start - 5][field];
      if (value) original[start - 4][field] = value;
    }
  }

  data['연세대'] = [
    {
      target: '문과대학, 상경대학, 경영대학, 신과대학, 사회과학대학, 음악대학, 생활과학대학, 교육과학대학, 언더우드학부(인문·사회), 아시아학전공, 융합인문사회과학부(HASS), 글로벌인재대학 전 모집단위, 간호대학 전 모집단위, 진리자유학부(인문)',
      recommend: '진로와 적성에 따라 선택',
      note: '특정 전공연계과목을 별도로 지정하지 않음',
      region: '서울',
      area: '서울'
    },
    {
      target: '수학과',
      core: '기하, 미적분Ⅱ',
      recommend: '과학 교과 자유 선택, 과학 진로 선택과목 3과목 이상',
      region: '서울',
      area: '서울'
    },
    {
      target: '물리학과',
      core: '기하, 미적분Ⅱ, 물리학',
      recommend: '과학 진로 선택과목 3과목 이상',
      region: '서울',
      area: '서울'
    },
    {
      target: '화학과',
      core: '기하, 미적분Ⅱ, 화학',
      recommend: '과학 진로 선택과목 3과목 이상',
      region: '서울',
      area: '서울'
    },
    {
      target: '지구시스템과학과, 천문우주학과, 대기과학과',
      core: '기하, 미적분Ⅱ, 지구과학',
      recommend: '과학 진로 선택과목 3과목 이상',
      region: '서울',
      area: '서울'
    },
    {
      target: '화공생명공학부, 신소재공학부',
      core: '기하, 미적분Ⅱ, 화학',
      recommend: '과학 진로 선택과목 3과목 이상',
      region: '서울',
      area: '서울'
    },
    {
      target: '전기전자공학부, 기계공학부, 시스템반도체공학과, 디스플레이융합공학과',
      core: '기하, 미적분Ⅱ, 물리학',
      recommend: '과학 진로 선택과목 3과목 이상',
      region: '서울',
      area: '서울'
    },
    {
      target: '건축공학과, 건축학과, 도시공학과, 사회환경시스템공학부, 산업공학과',
      core: '기하, 미적분Ⅱ',
      recommend: '과학 교과 자유 선택, 과학 진로 선택과목 3과목 이상',
      region: '서울',
      area: '서울'
    },
    {
      target: '생명과학부, 시스템생물학과, 생화학과, 생명공학과',
      core: '기하, 미적분Ⅱ, 생명과학',
      recommend: '과학 진로 선택과목 3과목 이상',
      region: '서울',
      area: '서울'
    },
    {
      target: '컴퓨터과학과, 인공지능학과, 인공지능시스템학과, IT융합공학전공, 지능형반도체전공, 모빌리티시스템전공, 언더우드학부(생명과학공학), 융합과학공학부(ISE), 진리자유학부(자연)',
      core: '기하, 미적분Ⅱ',
      recommend: '과학 교과 자유 선택, 과학 진로 선택과목 3과목 이상',
      region: '서울',
      area: '서울'
    },
    {
      target: '의예과',
      core: '기하, 미적분Ⅱ, 생명과학',
      recommend: '과학 진로 선택과목 3과목 이상',
      region: '서울',
      area: '서울'
    },
    {
      target: '치의예과',
      core: '기하, 미적분Ⅱ',
      recommend: '물리학, 화학, 생명과학 중 1과목, 과학 진로 선택과목 3과목 이상',
      region: '서울',
      area: '서울'
    },
    {
      target: '약학과, 첨단약과학과',
      core: '기하, 미적분Ⅱ',
      recommend: '생명과학 또는 화학, 과학 진로 선택과목 3과목 이상',
      region: '서울',
      area: '서울'
    }
  ];

  data['이화여대'] = [
    {
      target: '수학과, 통계학과, 건축학과, 건축도시시스템공학과, 환경공학과, 기후에너지시스템공학과, 식품영양학과, 융합보건학과, 과학교육과, 수학교육과',
      core: '미적분Ⅱ 또는 기하',
      recommend: '물리학, 화학, 생명과학, 지구과학 중 1과목, 역학과 에너지, 전자기와 양자, 물질과 에너지, 화학 반응의 세계, 세포와 물질대사, 생물의 유전, 지구시스템과학, 행성우주과학 중 2과목',
      region: '서울',
      area: '서울'
    },
    {
      target: '물리학과, 화학·나노과학과, 생명과학과, 전자전기공학전공, 지능형반도체공학전공, 식품생명공학과, 화공신소재공학과, 휴먼기계바이오공학과, 컴퓨터공학과, 사이버보안학과, 인공지능데이터사이언스학부, 간호학부, 뇌·인지과학부',
      core: '미적분Ⅱ 또는 기하',
      recommend: '물리학, 화학, 생명과학 중 1과목, 역학과 에너지, 전자기와 양자, 물질과 에너지, 화학 반응의 세계, 세포와 물질대사, 생물의 유전 중 2과목',
      region: '서울',
      area: '서울'
    },
    {
      target: '의예과, 약학전공',
      core: '미적분Ⅱ 또는 기하, 화학, 생명과학',
      recommend: '물질과 에너지, 화학 반응의 세계, 세포와 물질대사, 생물의 유전 중 2과목',
      region: '서울',
      area: '서울'
    },
    {
      target: '그 외 모집단위',
      note: '2028학년도 공식 권장 이수과목 안내에서 별도 권장 이수과목을 제시하지 않음',
      sourceStatus: 'not-published',
      region: '서울',
      area: '서울'
    }
  ];

  // 경기대 세 계열의 모집단위는 program-index.js에서 2028 시행계획에 맞춰 연결한다.

  const educationUniversities = [
    ['서울교육대', '서울', '초등교육과'],
    ['경인교육대', '경기', '초등교육과'],
    ['공주교육대', '충남', '초등교육과'],
    ['대구교육대', '대구', '초등교육과'],
    ['부산교육대', '부산', '초등교육학부'],
    ['전주교육대', '전북', '초등교육과'],
    ['청주교육대', '충북', '초등교육과'],
    ['춘천교육대', '강원', '초등교육과']
  ];

  educationUniversities.forEach(([university, area, target]) => {
    data[university] = [{
      target,
      note: '확인한 2028학년도 공개 자료에서 초등교육 모집단위에 따로 지정한 이수과목을 찾지 못했습니다. 지원 시 대학의 최신 모집요강을 확인하세요.',
      sourceStatus: 'unverified',
      region: '전국',
      area
    }];
  });

  /* 공식 2022 개정 교육과정 과목명에 맞춰 집계표의 명백한 오자를 표시 단계에서 교정합니다. */
  const jeonjuScienceEducation = data['전주대']?.find((item) => item.target === '과학교육과');
  if (jeonjuScienceEducation?.core?.includes('물리과 에너지')) {
    jeonjuScienceEducation.core = jeonjuScienceEducation.core.replace('물리과 에너지', '물질과 에너지');
  }

  /* 대학 선택창 표기를 'OO대', 캠퍼스는 'OO대(OO)' 형식으로 통일합니다. */
  const universityNameAliases = {
    '경성대학교': '경성대',
    POSTECH: '포항공대'
  };
  Object.entries(universityNameAliases).forEach(([legacyName, displayName]) => {
    if (!data[legacyName] || data[displayName]) return;
    data[displayName] = data[legacyName];
    delete data[legacyName];
  });

  const source = window.UNIVERSITY_DATA_SOURCE || (window.UNIVERSITY_DATA_SOURCE = {});
  source.universities = Object.keys(data).length;
  source.records = Object.values(data).flat().length;
  source.audited = '2026-12-15';
  source.audit = {
    scope: '전체 대학·모집단위, 대표 모집단위 16개, 2025·2026 본교 개설 과목, 2022 개정 교육과정 보통교과 155개 및 과목별 안내',
    authorities: ['대입정보포털 어디가', '한국대학교육협의회 대입상담센터', '대학교 입학처 공식 발표 자료', '교육부·한국교육과정평가원 고교학점제 공식자료', '국가교육위원회·시도교육청 공식 고시·발간자료'],
    baseUniversities: 47,
    baseRecords: 1358,
    representativeMajors: 16,
    representativeUniversityMajorKeys: 235,
    corrections: {
      unifiedSubjectRows: 896,
      restoredSubjectRows: 3,
      restoredNoteRows: 1,
      representativeMixedUniversityRows: 2,
      officialSubjectNameTypos: 1,
      subjectGuideFilenameYearMetadata: 1
    },
    subjectGuide: {
      reportNumber: '연구자료 ORM 2025-12-2',
      publicationYear: 2025,
      pdfPages: 604,
      ordinarySubjects: 155,
      sourceSha256: '0fccdb5ae9533db30d048aa05a5f84005377dad1a5168ee9bc0ff36d6c780d4b',
      excludedFromSite: '제2부 계열별 과목 135개와 장문 주요 내용',
      reason: '현재 보통교과 표의 범위를 유지하고, 원문 내 확인된 장문 내용 오류를 전파하지 않기 위함'
    },
    result: '공식 집계표 전 행 대조. 별도 이수과목을 확인하지 못한 모집단위는 미확인으로 구분.'
  };
  source.urls = [
    ...(source.urls || []),
    'https://admission.konkuk.ac.kr/bbs/admission/6282/1204355/artclView.do',
    'https://rule.konkuk.ac.kr/lmxdata/attach/2025/12/upload_3943972046867174145_p12.pdf',
    'https://www.adiga.kr/uct/ces/archiveView.do?menuId=PCUCTCES1000&prtlBbsId=26634',
    'https://www.adiga.kr/uct/ces/archiveView.do?menuId=PCUCTCES1000&prtlBbsId=26611',
    'https://enter.kyonggi.ac.kr/cms/FR_BBS_CON/BoardView.do?BBS_SEQ=4321&BOARD_SEQ=1&CONTENTS_NO=3&MENU_ID=210&SITE_NO=2',
    'https://www2.yonsei.ac.kr/entrance/plan/2028_guide.pdf',
    'https://admission.ewha.ac.kr/admission/html/ewharo/noticeView.asp?idx=15317',
    'https://www.ice.go.kr/hakjeom/na/ntt/selectNttInfo.do?mi=10631&nttSn=3319686',
    'https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=93459&lev=0',
    'https://www.hscredit.kr/curriculum/subjects',
    'https://www.hscredit.kr/curriculum/subjectInfo',
    'https://www.gne.go.kr/h-creditsystem/user/bbs/BD_selectBbs.do?q_bbsDocNo=20250826110443671&q_bbsSn=1129',
    'https://www.ne.go.kr/user/bbs/BD_selectBbs.do?q_bbsDocNo=20260121102419070&q_bbsSn=1016',
    'https://www.snue.ac.kr/admission/na/ntt/selectNttInfo.do?bbsId=3073&mi=3376&nttSn=11128',
    'https://admission.dnue.ac.kr/ipsi/CMS/Board/Board.do?mCode=MN026',
    'https://webbook.dnue.ac.kr/view/b2a9d8dd-5558-4eb8-813e-7f04c6e0a11e',
    'https://www.jnue.kr/portal/enter/bbs/view.do?boardSeq=15646&menuId=M0007000100000000',
    'https://enter.bnue.ac.kr/',
    'https://www.cnue.ac.kr/enter/communication/plan.do?articleNo=41320&mode=view',
    'https://ipsi.ginue.ac.kr/ipsi/Main.do',
    'https://www.gjue.ac.kr/',
    'https://www.jnue.kr/portal/enter/search/total_search.do?menuId=M0012000500000000',
    'https://www.cje.ac.kr/ipsi/'
  ];
  const educationSources = {
    서울교육대: 'www.snue.ac.kr', 경인교육대: 'ipsi.ginue.ac.kr', 공주교육대: 'www.gjue.ac.kr',
    대구교육대: 'webbook.dnue.ac.kr', 부산교육대: 'enter.bnue.ac.kr', 전주교육대: 'www.jnue.kr/portal/enter/bbs/',
    청주교육대: 'www.cje.ac.kr', 춘천교육대: 'www.cnue.ac.kr'
  };
  for (const [name, host] of Object.entries(educationSources)) {
    data[name][0].url = source.urls.find(url => url.includes(host));
    data[name][0].citation = name + ' 입학 안내';
  }
})();
