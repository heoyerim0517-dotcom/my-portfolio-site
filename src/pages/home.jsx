import Box from '@mui/material/Box';
import HomeAboutSection from '../components/landing/home-about-section.jsx';
import HomeSection from '../components/landing/home-section.jsx';
import HomeSkillsSection from '../components/landing/home-skills-section.jsx';

/**
 * Hero 섹션 데이터 (아직 개발 전, 안내 카드로 표시)
 */
const HERO_SECTION = {
  id: 'hero',
  role: 'Section 01 · 메인 소개',
  title: 'Hero',
  description: '여기는 Hero 섹션입니다. 메인 비주얼, 이름, 간단 소개가 들어갈 예정입니다.',
  background: 'var(--color-bg-primary)',
  isDark: true,
};

/**
 * About Me, Skill Tree 아래에 이어지는 섹션 데이터 (아직 개발 전, 안내 카드로 표시)
 */
const TAIL_SECTIONS = [
  {
    id: 'projects',
    role: 'Section 04 · 대표 작품',
    title: 'Projects',
    description: "여기는 Projects 섹션입니다. 대표작 썸네일 3-4개와 '더 보기' 버튼이 들어갈 예정입니다.",
    background: 'var(--color-accent)',
    isDark: false,
  },
  {
    id: 'contact',
    role: 'Section 05 · 연락처',
    title: 'Contact',
    description: '여기는 Contact 섹션입니다. 연락처, SNS, 간단한 메시지 폼이 들어갈 예정입니다.',
    background: 'var(--color-bg-primary)',
    isDark: true,
  },
];

/**
 * Home 페이지 (5개 섹션을 세로로 나열)
 * About Me, Skill Tree 섹션은 About Me 탭과 같은 Context 데이터를 보여준다.
 *
 * Example usage:
 * <Route path="/" element={ <Home /> } />
 */
function Home() {
  return (
    <Box sx={ { width: '100%' } }>
      <HomeSection { ...HERO_SECTION } />
      <HomeAboutSection />
      <HomeSkillsSection />
      { TAIL_SECTIONS.map((section) => (
        <HomeSection key={ section.id } { ...section } />
      )) }
    </Box>
  );
}

export default Home;
