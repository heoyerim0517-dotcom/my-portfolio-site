/**
 * About Me 페이지에 표시되는 모든 문구 데이터
 *
 * TODO: [대괄호] 로 표시된 항목은 직접 채워주세요. 내용만 바꾸면 화면에 바로 반영됩니다.
 */

/** 인트로: 이름, 정체성 태그, 한 줄 소개 */
export const ABOUT_INTRO = {
  name: '허예림',
  tags: [ '소통', '브랜딩', '[나를 나타내는 키워드]' ],
  summary: '저는 클라이언트의 말을 끝까지 듣고, 그 안에서 브랜드를 찾아내는 브랜딩 디자이너입니다.',
};

/** 나의 이야기 (3단계) */
export const ABOUT_STORY = [
  { step: '01', label: '계기', text: '[브랜딩에 관심을 갖게 된 순간을 적어주세요.]' },
  { step: '02', label: '배운 것', text: '[그 경험에서 얻은 생각이나 배움을 적어주세요.]' },
  { step: '03', label: '지금', text: '[지금 집중하고 있는 것과 앞으로의 방향을 적어주세요.]' },
];

/** 소통 방식 (4단계) */
export const ABOUT_PROCESS = [
  { step: '01', title: '듣기', description: '요청의 겉모습보다 그 뒤에 있는 목적과 고민을 먼저 묻고 들어요.' },
  { step: '02', title: '정리하기', description: '들은 이야기를 키워드로 정리해서 서로 같은 곳을 보고 있는지 확인해요.' },
  { step: '03', title: '시각화하기', description: '정리한 키워드를 색, 형태, 문장으로 옮겨 눈에 보이게 만들어요.' },
  { step: '04', title: '함께 다듬기', description: '결과를 공유하고 피드백을 나누며 함께 완성도를 높여요.' },
];

/** 소통 능력을 보여주는 구체적인 사례 (한 가지) */
export const ABOUT_COMMUNICATION_CASE = {
  label: '소통 사례',
  text: '[요구가 바뀌었거나 의견이 달랐던 상황에서 어떻게 조율했는지 구체적인 경험 한 가지를 적어주세요.]',
};

/** 작업 원칙 (철학 문구) */
export const ABOUT_PRINCIPLES = [
  '[작업 원칙 1]',
  '[작업 원칙 2]',
  '[작업 원칙 3]',
];

/** 경험 목록 (공모전, 협업, 수업 프로젝트 등 실제 있는 것만) */
export const ABOUT_EXPERIENCES = [
  { title: '[공모전 / 프로젝트 / 협업 이름 1]', detail: '[한 줄 설명과 내 역할]' },
  { title: '[공모전 / 프로젝트 / 협업 이름 2]', detail: '[한 줄 설명과 내 역할]' },
  { title: '[공모전 / 프로젝트 / 협업 이름 3]', detail: '[한 줄 설명과 내 역할]' },
];

/** 사용 도구 */
export const ABOUT_TOOLS = [ '[도구 1]', '[도구 2]', '[도구 3]' ];

/** 마무리 문구 */
export const ABOUT_CLOSING = {
  message: '좋은 브랜드는 좋은 대화에서 시작돼요. 어떤 이야기든 들려주세요.',
  buttonLabel: '프로젝트 보기',
  buttonTo: '/projects',
};
