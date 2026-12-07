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
};
