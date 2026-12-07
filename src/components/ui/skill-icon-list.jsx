import { memo } from 'react';
import { keyframes } from '@emotion/react';
import Box from '@mui/material/Box';
import SkillIcon from './skill-icon.jsx';

/** 스킬이 바뀔 때 부드럽게 나타나는 효과 */
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: none; }
`;

/**
 * SkillIconList 컴포넌트 (스킬을 아이콘 + 이름으로 간단히 나열)
 * 화면 너비와 상관없이 한 줄에 4열로 배치해서, 4개가 3개 + 1개로 갈라지지 않는다.
 * memo 로 감싸져 있어서 skills 참조가 같으면 다시 그려지지 않는다.
 *
 * Props:
 * @param {Array<{id: string, name: string, iconKey: string}>} skills - 보여줄 스킬 목록 [Required]
 * @param {boolean} isDark - 어두운 배경 위에서 쓸지 여부 [Optional, 기본값: false]
 *
 * Example usage:
 * <SkillIconList skills={ topSkills } isDark />
 */
function SkillIconList({ skills, isDark = false }) {
  return (
    <Box
      component="ul"
      aria-label="주요 스킬"
      sx={ {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
        gap: { xs: 1, md: 3 },
        maxWidth: 420,
        m: 0,
        p: 0,
        listStyle: 'none',
      } }
    >
      { skills.map(({ id, name, iconKey }, index) => (
        <Box
          component="li"
          key={ `${ id }-${ index }` }
          sx={ {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 1,
            minWidth: 0,
            animation: `${ fadeIn } 0.4s ease-out both`,
            '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
          } }
        >
          <Box
            sx={ {
              width: { xs: 48, md: 56 },
              height: { xs: 48, md: 56 },
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: '50%',
              border: '1px solid',
              borderColor: isDark ? 'var(--color-text-muted)' : 'var(--color-accent)',
              bgcolor: isDark ? 'var(--color-primary-light)' : 'var(--color-bg-badge)',
              color: isDark ? 'var(--color-text-inverse)' : 'var(--color-text-primary)',
            } }
          >
            <SkillIcon iconKey={ iconKey } sx={ { fontSize: { xs: 24, md: 28 } } } />
          </Box>
          <Box
            sx={ {
              maxWidth: '100%',
              fontSize: { xs: '0.8rem', md: '0.85rem' },
              lineHeight: 1.3,
              textAlign: 'center',
              wordBreak: 'keep-all',
              overflowWrap: 'anywhere',
              color: isDark ? 'var(--color-accent)' : 'var(--color-text-secondary)',
            } }
          >
            { name }
          </Box>
        </Box>
      )) }
    </Box>
  );
}

export default memo(SkillIconList);
