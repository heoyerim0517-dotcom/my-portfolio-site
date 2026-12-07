import { memo } from 'react';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Reveal from '../ui/reveal.jsx';
import SectionHeading from '../ui/section-heading.jsx';

/**
 * AboutExperience 컴포넌트 (경험 목록과 사용 도구)
 *
 * Props:
 * @param {Array<{title: string, detail: string}>} experiences - 경험 목록 [Required]
 * @param {string[]} tools - 사용 도구 목록 [Required]
 *
 * Example usage:
 * <AboutExperience experiences={ [ { title: '공모전', detail: '설명' } ] } tools={ [ 'Figma' ] } />
 */
function AboutExperience({ experiences, tools }) {
  return (
    <Box component="section" sx={ { width: '100%' } }>
      <Reveal>
        <SectionHeading label="06 · Experience" title="경험과 도구" />
      </Reveal>

      <Grid container spacing={ { xs: 3, md: 4 } }>
        <Grid size={ { xs: 12, md: 7 } }>
          <Reveal>
            <Box component="ul" sx={ { m: 0, p: 0, listStyle: 'none' } }>
              { experiences.map(({ title, detail }) => (
                <Box
                  component="li"
                  key={ title }
                  sx={ { py: 2, borderTop: '1px solid var(--color-accent)' } }
                >
                  <Box sx={ { fontSize: { xs: '1.05rem', md: '1.2rem' }, fontWeight: 700, mb: 0.5 } }>
                    { title }
                  </Box>
                  <Box sx={ { fontSize: '0.95rem', lineHeight: 1.6, color: 'var(--color-text-secondary)' } }>
                    { detail }
                  </Box>
                </Box>
              )) }
            </Box>
          </Reveal>
        </Grid>

        <Grid size={ { xs: 12, md: 5 } }>
          <Reveal delay={ 150 }>
            <Box
              sx={ {
                borderRadius: 2,
                border: '1px solid var(--color-accent)',
                bgcolor: 'var(--color-bg-secondary)',
                p: 3,
              } }
            >
              <Box
                component="h3"
                sx={ { m: 0, mb: 2, fontSize: { xs: '1.1rem', md: '1.25rem' }, fontWeight: 700 } }
              >
                사용하는 도구
              </Box>
              <Box sx={ { display: 'flex', flexWrap: 'wrap', gap: 1 } }>
                { tools.map((tool) => (
                  <Chip
                    key={ tool }
                    label={ tool }
                    sx={ { bgcolor: 'var(--color-bg-badge)', color: 'var(--color-text-primary)' } }
                  />
                )) }
              </Box>
            </Box>
          </Reveal>
        </Grid>
      </Grid>
    </Box>
  );
}

export default memo(AboutExperience);
