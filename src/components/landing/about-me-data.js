/**
 * About Me 페이지의 기본 정보와 콘텐츠 섹션 초기 데이터
 *
 * - basicInfo.photo: 프로필 사진 주소 (비어 있으면 업로드 영역을 보여준다)
 * - sections[].showInHome: 홈 탭에 표시할 섹션인지 여부
 *
 * TODO: 섹션의 content 는 직접 작성해주세요. 제목(title)도 이 파일에서 바꿀 수 있습니다.
 */
export const ABOUT_ME_DATA = {
  basicInfo: {
    name: '허예림',
    education: '동아대학교 산업디자인학과',
    major: '시각미디어디자인전공',
    experience: '대학교 4학년',
    photo: '',
  },
  sections: [
    {
      id: 'dev-story',
      title: '나의 개발 스토리',
      content: '[개발을 시작하게 된 계기나 경험을 작성해주세요]',
      showInHome: true,
    },
    {
      id: 'philosophy',
      title: '개발 철학',
      content: '[개발할 때 중요하게 생각하는 가치나 원칙을 작성해주세요]',
      showInHome: true,
    },
    {
      id: 'personal',
      title: '개인적인 이야기',
      content: '[취미, 관심사 등 개인적인 내용을 작성해주세요]',
      showInHome: false,
    },
  ],
  /**
   * 주력 스킬 (level: 1~3, 숙련도 기준은 SKILL_LEVELS 참고)
   * TODO: name 과 level 은 임시값입니다. 실제 사용하는 도구와 숙련도로 바꿔주세요.
   * iconKey: design | brush | palette | web | layers
   */
  skills: [
    { id: 'skill-1', name: '[기술 1]', iconKey: 'design', level: 2 },
    { id: 'skill-2', name: '[기술 2]', iconKey: 'brush', level: 2 },
    { id: 'skill-3', name: '[기술 3]', iconKey: 'palette', level: 2 },
    { id: 'skill-4', name: '[기술 4]', iconKey: 'web', level: 2 },
    { id: 'skill-5', name: '[기술 5]', iconKey: 'layers', level: 2 },
  ],
};

/**
 * 스킬 숙련도 기준 (3단계)
 * TODO: 임시 기준입니다. 본인의 평가 기준에 맞게 바꿔주세요.
 */
export const SKILL_LEVELS = [
  { value: 1, label: '기초', description: '수업이나 연습에서 사용해 봤어요' },
  { value: 2, label: '실무형', description: '프로젝트에서 직접 사용했어요' },
  { value: 3, label: '능숙', description: '스스로 설계하고 응용할 수 있어요' },
];
