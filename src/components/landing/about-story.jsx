import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Reveal from '../ui/reveal.jsx';
import SectionHeading from '../ui/section-heading.jsx';

/**
 * AboutStory 컴포넌트 (계기 → 배운 것 → 지금, 3단계 이야기)
 *
 * Props:
 * @param {Array<{step: string, label: string, text: string}>} stories - 단계별 이야기 목록 [Required]
 *
 * Example usage:
 * <AboutStory stories={ [ { step: '01', label: '계기', text: '내용' } ] } />
 */
function AboutStory({ stories }) {
  return (
    <Box component="section" sx={ { width: '100%' } }>
      <Reveal>
        <SectionHeading label="02 · Story" title="브랜딩을 좋아하게 된 이야기" />
      </Reveal>

      <Grid container spacing={ { xs: 2, md: 3 } }>
        { stories.map(({ step, label, text }, index) => (
          <Grid key={ step } size={ { xs: 12, md: 4 } }>
            <Reveal delay={ index * 150 }>
              <Box
                sx={ {
                  height: '100%',
                  borderRadius: 2,
                  border: '1px solid var(--color-accent)',
                  bgcolor: 'var(--color-bg-secondary)',
                  p: { xs: 3, md: 4 },
                } }
              >
                <Box
                  sx={ {
                    fontSize: { xs: '1.5rem', md: '2rem' },
                    fontWeight: 700,
                    lineHeight: 1.2,
                    mb: 1,
                    color: 'var(--color-text-muted)',
                  } }
                >
                  { step }
                </Box>
                <Box
                  component="h3"
                  sx={ { m: 0, mb: 1.5, fontSize: { xs: '1.1rem', md: '1.25rem' }, fontWeight: 700 } }
                >
                  { label }
                </Box>
                <Box
                  sx={ {
                    fontSize: { xs: '1rem', md: '1.05rem' },
                    lineHeight: 1.6,
                    color: 'var(--color-text-secondary)',
                    wordBreak: 'keep-all',
                  } }
                >
                  { text }
                </Box>
              </Box>
            </Reveal>
          </Grid>
        )) }
      </Grid>
    </Box>
  );
}

export default AboutStory;
