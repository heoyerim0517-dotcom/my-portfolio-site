import Box from '@mui/material/Box';

/**
 * SectionHeading 컴포넌트 (섹션 번호 라벨 + 제목)
 *
 * Props:
 * @param {string} label - 제목 위의 작은 라벨 (예: 02 · Process) [Required]
 * @param {string} title - 섹션 제목 [Required]
 *
 * Example usage:
 * <SectionHeading label="02 · Process" title="내가 일하는 방식" />
 */
function SectionHeading({ label, title }) {
  return (
    <Box sx={ { mb: { xs: 3, md: 4 } } }>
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
        { label }
      </Box>
      <Box
        component="h2"
        sx={ {
          m: 0,
          fontSize: { xs: '1.5rem', md: '2rem' },
          fontWeight: 700,
          lineHeight: 1.3,
          color: 'var(--color-text-primary)',
        } }
      >
        { title }
      </Box>
    </Box>
  );
}

export default SectionHeading;
