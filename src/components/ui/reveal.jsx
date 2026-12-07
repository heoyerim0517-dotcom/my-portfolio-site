import Box from '@mui/material/Box';
import useMediaQuery from '@mui/material/useMediaQuery';
import useInView from '../../hooks/use-in-view.js';

/**
 * Reveal 컴포넌트 (스크롤 시 천천히 나타나는 애니메이션 래퍼)
 * 시스템에서 '동작 줄이기'를 켠 경우 애니메이션 없이 바로 보여준다.
 *
 * Props:
 * @param {node} children - 나타낼 내용 [Required]
 * @param {number} delay - 시작 지연 시간(ms) [Optional, 기본값: 0]
 *
 * Example usage:
 * <Reveal delay={ 100 }><Typography>내용</Typography></Reveal>
 */
function Reveal({ children, delay = 0 }) {
  const [ ref, isInView ] = useInView();
  const isReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const isShown = isInView || isReducedMotion;

  return (
    <Box
      ref={ ref }
      sx={ {
        width: '100%',
        opacity: isShown ? 1 : 0,
        transform: isShown ? 'none' : 'translateY(16px)',
        transition: isReducedMotion
          ? 'none'
          : `opacity 0.8s ease-out ${ delay }ms, transform 0.8s ease-out ${ delay }ms`,
      } }
    >
      { children }
    </Box>
  );
}

export default Reveal;
