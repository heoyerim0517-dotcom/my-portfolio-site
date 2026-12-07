import { useMemo } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Container from '@mui/material/Container';
import { Link as RouterLink } from 'react-router-dom';
import usePortfolio from '../../hooks/use-portfolio.js';
import SkillIconList from '../ui/skill-icon-list.jsx';

/**
 * HomeSkillsSection 컴포넌트 (홈 탭의 Skill Tree 섹션)
 * About Me 탭에서 설정한 숙련도가 높은 상위 4개 스킬을 아이콘 + 이름으로 보여주고,
 * '전체 스킬 보기' 버튼으로 About Me 탭의 스킬 영역으로 이동한다.
 *
 * Example usage:
 * <HomeSkillsSection />
 */
function HomeSkillsSection() {
  const { getHomeData } = usePortfolio();
  const { skills: topSkills } = useMemo(() => getHomeData(), [ getHomeData ]);

  return (
    <Box
      component="section"
      id="skills"
      sx={ {
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        py: { xs: 4, md: 8 },
        bgcolor: 'var(--color-bg-secondary)',
      } }
    >
      <Container maxWidth="md" sx={ { px: { xs: 2, md: 3 } } }>
        <Card
          elevation={ 0 }
          sx={ {
            borderRadius: 2,
            border: '1px solid var(--color-primary-light)',
            bgcolor: 'var(--color-bg-dark)',
            color: 'var(--color-text-inverse)',
          } }
        >
          <CardContent sx={ { p: { xs: 3, md: 6 } } }>
            <Box
              sx={ {
                fontSize: { xs: '0.8rem', md: '0.9rem' },
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                lineHeight: 1.6,
                mb: 1,
                color: 'var(--color-accent)',
              } }
            >
              Section 03 · 기술 스택
            </Box>
            <Box
              component="h2"
              sx={ { m: 0, mb: 1.5, fontSize: { xs: '2rem', md: '3rem' }, fontWeight: 700, lineHeight: 1.2 } }
            >
              Skill Tree
            </Box>
            <Box
              sx={ {
                mb: 4,
                fontSize: { xs: '1rem', md: '1.1rem' },
                lineHeight: 1.6,
                color: 'var(--color-accent)',
                wordBreak: 'keep-all',
              } }
            >
              숙련도가 높은 순서대로 4개를 보여드려요.
            </Box>

            <Box sx={ { mb: 4 } }>
              <SkillIconList skills={ topSkills } isDark />
            </Box>

            <Button
              component={ RouterLink }
              to="/about#skills"
              variant="outlined"
              sx={ {
                px: 4,
                py: 1.25,
                color: 'var(--color-text-inverse)',
                borderColor: 'var(--color-accent)',
                '&:hover': { borderColor: 'var(--color-text-inverse)', bgcolor: 'var(--color-primary-light)' },
              } }
            >
              전체 스킬 보기
            </Button>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}

export default HomeSkillsSection;
