import { useMemo } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import { Link as RouterLink } from 'react-router-dom';
import usePortfolio from '../../hooks/use-portfolio.js';
import SkillIconList from '../ui/skill-icon-list.jsx';
import HomeProfileCard from './home-profile-card.jsx';
import HomeStorySummary from './home-story-summary.jsx';

/**
 * HomeAboutSection 컴포넌트 (홈 탭의 About Me 섹션)
 * About Me 탭과 같은 Context 데이터를 읽는다.
 * - 메인: showInHome 이 true 인 콘텐츠 섹션 요약 (각 2~3줄)
 * - 사이드: 프로필 사진 + 기본 정보 카드
 * - 하단: 주요 스킬 4개, '더 알아보기' 버튼 (About Me 탭으로 이동)
 *
 * Example usage:
 * <HomeAboutSection />
 */
function HomeAboutSection() {
  const { getHomeData } = usePortfolio();
  const { basicInfo, content: homeSections, skills: topSkills } = useMemo(() => getHomeData(), [ getHomeData ]);

  return (
    <Box
      component="section"
      id="about"
      sx={ {
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        py: { xs: 4, md: 8 },
        bgcolor: 'var(--color-bg-dark)',
      } }
    >
      <Container maxWidth="md" sx={ { px: { xs: 2, md: 3 } } }>
        <Card
          elevation={ 0 }
          sx={ {
            borderRadius: 2,
            border: '1px solid var(--color-accent)',
            bgcolor: 'var(--color-bg-secondary)',
            color: 'var(--color-text-primary)',
          } }
        >
          <CardContent sx={ { p: { xs: 3, md: 6 } } }>
            <Grid container spacing={ { xs: 3, md: 5 } }>
              <Grid size={ { xs: 12, md: 8 } } sx={ { order: { xs: 2, md: 1 } } }>
                <Box
                  sx={ {
                    fontSize: { xs: '0.8rem', md: '0.9rem' },
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    lineHeight: 1.6,
                    mb: 1,
                    color: 'var(--color-text-muted)',
                  } }
                >
                  Section 02 · 자기소개
                </Box>
                <Box
                  component="h2"
                  sx={ { m: 0, mb: 3, fontSize: { xs: '2rem', md: '3rem' }, fontWeight: 700, lineHeight: 1.2 } }
                >
                  About Me
                </Box>

                <Box sx={ { mb: 4 } }>
                  <HomeStorySummary sections={ homeSections } />
                </Box>

                <Box
                  sx={ {
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    mb: 1.5,
                    color: 'var(--color-text-muted)',
                  } }
                >
                  주요 스킬
                </Box>
                <Box sx={ { mb: 4 } }>
                  <SkillIconList skills={ topSkills } />
                </Box>

                <Button
                  component={ RouterLink }
                  to="/about"
                  variant="contained"
                  disableElevation
                  sx={ {
                    px: 4,
                    py: 1.25,
                    bgcolor: 'var(--color-button-primary)',
                    color: 'var(--color-text-inverse)',
                    '&:hover': { bgcolor: 'var(--color-button-hover)' },
                  } }
                >
                  더 알아보기
                </Button>
              </Grid>

              <Grid size={ { xs: 12, md: 4 } } sx={ { order: { xs: 1, md: 2 } } }>
                <HomeProfileCard basicInfo={ basicInfo } />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}

export default HomeAboutSection;
