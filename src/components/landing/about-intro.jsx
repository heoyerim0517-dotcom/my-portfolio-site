import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Reveal from '../ui/reveal.jsx';

/**
 * AboutIntro 컴포넌트 (이름, 정체성 태그, 한 줄 소개를 보여주는 어두운 인트로)
 *
 * Props:
 * @param {string} name - 이름 [Required]
 * @param {string[]} tags - 정체성 키워드 목록 [Required]
 * @param {string} summary - 한 줄 소개 문장 [Required]
 *
 * Example usage:
 * <AboutIntro name="허예림" tags={ [ '소통', '브랜딩' ] } summary="소개 문장" />
 */
function AboutIntro({ name, tags, summary }) {
  return (
    <Box
      component="section"
      sx={ {
        width: '100%',
        borderRadius: 2,
        border: '1px solid var(--color-primary-light)',
        bgcolor: 'var(--color-bg-dark)',
        color: 'var(--color-text-inverse)',
        p: { xs: 3, md: 6 },
      } }
    >
      <Reveal>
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
          01 · About Me
        </Box>
        <Box
          component="h1"
          sx={ {
            m: 0,
            mb: 3,
            fontSize: { xs: '2rem', md: '3rem' },
            fontWeight: 700,
            lineHeight: 1.2,
          } }
        >
          { name }
        </Box>
      </Reveal>

      <Reveal delay={ 150 }>
        <Box sx={ { display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 } }>
          { tags.map((tag) => (
            <Chip
              key={ tag }
              label={ tag }
              variant="outlined"
              sx={ {
                color: 'var(--color-text-inverse)',
                borderColor: 'var(--color-accent)',
                fontSize: { xs: '0.85rem', md: '0.95rem' },
              } }
            />
          )) }
        </Box>
      </Reveal>

      <Reveal delay={ 300 }>
        <Box
          sx={ {
            fontSize: { xs: '1.1rem', md: '1.4rem' },
            lineHeight: 1.6,
            color: 'var(--color-accent)',
            wordBreak: 'keep-all',
          } }
        >
          { summary }
        </Box>
      </Reveal>
    </Box>
  );
}

export default AboutIntro;
