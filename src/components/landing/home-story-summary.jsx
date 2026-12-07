import { memo } from 'react';
import { keyframes } from '@emotion/react';
import Box from '@mui/material/Box';

/** 섹션당 보여줄 최대 줄 수 */
const SUMMARY_LINES = 3;

/** 내용이 바뀔 때 부드럽게 나타나는 효과 */
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: none; }
`;

/**
 * HomeStorySummary 컴포넌트 (홈 탭에 표시할 콘텐츠 섹션을 제목 + 3줄 요약으로 보여준다)
 * memo 로 감싸져 있어서 sections 참조가 같으면(예: 스킬 숙련도만 바뀐 경우) 다시 그려지지 않는다.
 * 표시할 섹션이 없으면 안내 문구를 보여준다.
 *
 * Props:
 * @param {Array<{id: string, title: string, content: string}>} sections - 보여줄 콘텐츠 섹션 목록 [Required]
 *
 * Example usage:
 * <HomeStorySummary sections={ homeSections } />
 */
function HomeStorySummary({ sections }) {
  if (sections.length === 0) {
    return (
      <Box sx={ { fontSize: '1rem', lineHeight: 1.6, color: 'var(--color-text-muted)' } }>
        아직 홈에 보여줄 이야기가 없어요. About Me 탭에서 이야기를 채워주세요.
      </Box>
    );
  }

  return (
    <Box sx={ { display: 'flex', flexDirection: 'column', gap: 2.5 } }>
      { sections.map(({ id, title, content }) => (
        <Box
          key={ `${ id }-${ content }` }
          sx={ {
            animation: `${ fadeIn } 0.4s ease-out both`,
            '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
          } }
        >
          <Box
            component="h3"
            sx={ { m: 0, mb: 0.75, fontSize: { xs: '1.05rem', md: '1.2rem' }, fontWeight: 700 } }
          >
            { title }
          </Box>
          <Box
            sx={ {
              display: '-webkit-box',
              WebkitLineClamp: SUMMARY_LINES,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              fontSize: { xs: '1rem', md: '1.05rem' },
              lineHeight: 1.6,
              color: 'var(--color-text-secondary)',
              wordBreak: 'keep-all',
            } }
          >
            { content }
          </Box>
        </Box>
      )) }
    </Box>
  );
}

export default memo(HomeStorySummary);
