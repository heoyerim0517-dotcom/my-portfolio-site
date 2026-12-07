import { memo } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { Link as RouterLink } from 'react-router-dom';
import Reveal from '../ui/reveal.jsx';

/**
 * AboutClosing 컴포넌트 (마무리 문구와 다음 페이지로 이동하는 버튼)
 *
 * Props:
 * @param {string} message - 마무리 문구 [Required]
 * @param {string} buttonLabel - 버튼에 표시할 텍스트 [Required]
 * @param {string} buttonTo - 버튼 클릭 시 이동할 경로 [Required]
 *
 * Example usage:
 * <AboutClosing message="이야기를 들려주세요." buttonLabel="프로젝트 보기" buttonTo="/projects" />
 */
function AboutClosing({ message, buttonLabel, buttonTo }) {
  return (
    <Box
      component="section"
      sx={ {
        width: '100%',
        borderRadius: 2,
        bgcolor: 'var(--color-bg-secondary)',
        border: '1px solid var(--color-accent)',
        p: { xs: 3, md: 6 },
        textAlign: 'center',
      } }
    >
      <Reveal>
        <Box
          sx={ {
            fontSize: { xs: '1.25rem', md: '1.75rem' },
            fontWeight: 700,
            lineHeight: 1.4,
            mb: 3,
            wordBreak: 'keep-all',
          } }
        >
          { message }
        </Box>
        <Button
          component={ RouterLink }
          to={ buttonTo }
          variant="contained"
          disableElevation
          sx={ {
            px: 4,
            py: 1.25,
            fontSize: { xs: '0.95rem', md: '1rem' },
            bgcolor: 'var(--color-button-primary)',
            color: 'var(--color-text-inverse)',
            '&:hover': { bgcolor: 'var(--color-button-hover)' },
          } }
        >
          { buttonLabel }
        </Button>
      </Reveal>
    </Box>
  );
}

export default memo(AboutClosing);
