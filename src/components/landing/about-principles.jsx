import { memo } from 'react';
import Box from '@mui/material/Box';
import Reveal from '../ui/reveal.jsx';
import SectionHeading from '../ui/section-heading.jsx';

/**
 * AboutPrinciples 컴포넌트 (작업 원칙 문구 목록)
 *
 * Props:
 * @param {string[]} principles - 작업 원칙 문구 목록 [Required]
 *
 * Example usage:
 * <AboutPrinciples principles={ [ '듣고 나서 그린다' ] } />
 */
function AboutPrinciples({ principles }) {
  return (
    <Box component="section" sx={ { width: '100%' } }>
      <Reveal>
        <SectionHeading label="04 · Principles" title="내가 지키는 작업 원칙" />
      </Reveal>

      <Box component="ul" sx={ { m: 0, p: 0, listStyle: 'none' } }>
        { principles.map((principle, index) => (
          <Box
            component="li"
            key={ principle }
            sx={ {
              borderTop: '1px solid var(--color-accent)',
              '&:last-of-type': { borderBottom: '1px solid var(--color-accent)' },
            } }
          >
            <Reveal delay={ index * 120 }>
              <Box
                sx={ {
                  py: { xs: 2.5, md: 3.5 },
                  fontSize: { xs: '1.25rem', md: '1.75rem' },
                  fontWeight: 700,
                  lineHeight: 1.4,
                  wordBreak: 'keep-all',
                } }
              >
                { principle }
              </Box>
            </Reveal>
          </Box>
        )) }
      </Box>
    </Box>
  );
}

export default memo(AboutPrinciples);
