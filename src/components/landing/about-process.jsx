import { memo } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Reveal from '../ui/reveal.jsx';
import SectionHeading from '../ui/section-heading.jsx';

/**
 * AboutProcess 컴포넌트 (소통 방식 4단계 + 구체적인 소통 사례)
 *
 * Props:
 * @param {Array<{step: string, title: string, description: string}>} steps - 소통 단계 목록 [Required]
 * @param {{label: string, text: string}} communicationCase - 소통 사례 [Required]
 *
 * Example usage:
 * <AboutProcess steps={ steps } communicationCase={ { label: '소통 사례', text: '내용' } } />
 */
function AboutProcess({ steps, communicationCase }) {
  return (
    <Box component="section" sx={ { width: '100%' } }>
      <Reveal>
        <SectionHeading label="03 · Process" title="내가 소통하며 일하는 방식" />
      </Reveal>

      <Grid container spacing={ { xs: 2, md: 3 } } sx={ { mb: { xs: 2, md: 3 } } }>
        { steps.map(({ step, title, description }, index) => (
          <Grid key={ step } size={ { xs: 12, sm: 6, md: 3 } }>
            <Reveal delay={ index * 120 }>
              <Box
                sx={ {
                  height: '100%',
                  borderRadius: 2,
                  border: '1px solid var(--color-accent)',
                  bgcolor: 'var(--color-bg-secondary)',
                  p: 3,
                  transition: 'background-color 0.3s ease-out, border-color 0.3s ease-out',
                  '&:hover': {
                    bgcolor: 'var(--color-bg-badge)',
                    borderColor: 'var(--color-text-muted)',
                  },
                } }
              >
                <Box
                  sx={ {
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    mb: 1,
                    color: 'var(--color-text-muted)',
                  } }
                >
                  { step }
                </Box>
                <Box
                  component="h3"
                  sx={ { m: 0, mb: 1, fontSize: { xs: '1.1rem', md: '1.25rem' }, fontWeight: 700 } }
                >
                  { title }
                </Box>
                <Box
                  sx={ {
                    fontSize: '0.95rem',
                    lineHeight: 1.6,
                    color: 'var(--color-text-secondary)',
                    wordBreak: 'keep-all',
                  } }
                >
                  { description }
                </Box>
              </Box>
            </Reveal>
          </Grid>
        )) }
      </Grid>

      <Reveal>
        <Box
          sx={ {
            borderRadius: 2,
            borderLeft: '4px solid var(--color-primary)',
            bgcolor: 'var(--color-bg-badge)',
            p: { xs: 3, md: 4 },
          } }
        >
          <Box
            sx={ {
              fontSize: '0.85rem',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              mb: 1,
              color: 'var(--color-text-muted)',
            } }
          >
            { communicationCase.label }
          </Box>
          <Box
            sx={ {
              fontSize: { xs: '1rem', md: '1.1rem' },
              lineHeight: 1.6,
              wordBreak: 'keep-all',
            } }
          >
            { communicationCase.text }
          </Box>
        </Box>
      </Reveal>
    </Box>
  );
}

export default memo(AboutProcess);
