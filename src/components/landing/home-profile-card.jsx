import { memo, useState } from 'react';
import Box from '@mui/material/Box';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';

/**
 * 프로필 카드에 표시할 기본 정보 항목 (표시 라벨과 basicInfo 의 키)
 */
const INFO_ROWS = [
  { label: '학력', key: 'education' },
  { label: '전공', key: 'major' },
  { label: '경력', key: 'experience' },
];

/**
 * HomeProfileCard 컴포넌트 (홈 탭 About Me 섹션의 프로필 사진 + 기본 정보 카드)
 * memo 로 감싸져 있어서 basicInfo 참조가 같으면 다시 그려지지 않는다.
 *
 * Props:
 * @param {{name: string, education: string, major: string, experience: string, photo: string}} basicInfo - 기본 정보 [Required]
 *
 * Example usage:
 * <HomeProfileCard basicInfo={ basicInfo } />
 */
function HomeProfileCard({ basicInfo }) {
  const { name, photo } = basicInfo;
  const [ failedPhoto, setFailedPhoto ] = useState('');
  const hasPhoto = Boolean(photo) && failedPhoto !== photo;

  return (
    <Box
      sx={ {
        height: '100%',
        borderRadius: 2,
        border: '1px solid var(--color-accent)',
        bgcolor: 'var(--color-bg-badge)',
        p: 3,
        textAlign: 'center',
      } }
    >
      <Box
        sx={ {
          width: { xs: 140, md: 160 },
          aspectRatio: '1 / 1',
          mx: 'auto',
          mb: 2,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          overflow: 'hidden',
          borderRadius: '50%',
          border: '1px solid var(--color-accent)',
          bgcolor: 'var(--color-bg-secondary)',
          color: 'var(--color-text-muted)',
        } }
      >
        { hasPhoto ? (
          <Box
            component="img"
            src={ photo }
            alt={ `${ name } 프로필 사진` }
            loading="lazy"
            decoding="async"
            onError={ () => setFailedPhoto(photo) }
            sx={ { width: '100%', height: '100%', objectFit: 'cover' } }
          />
        ) : (
          <PersonOutlinedIcon aria-hidden="true" sx={ { fontSize: 64 } } />
        ) }
      </Box>

      <Box sx={ { fontSize: { xs: '1.25rem', md: '1.5rem' }, fontWeight: 700, mb: 2 } }>
        { name }
      </Box>

      <Box component="dl" sx={ { m: 0, textAlign: 'left' } }>
        { INFO_ROWS.map(({ label, key }) => (
          <Box key={ key } sx={ { py: 1, borderTop: '1px solid var(--color-accent)' } }>
            <Box component="dt" sx={ { fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)' } }>
              { label }
            </Box>
            <Box component="dd" sx={ { m: 0, fontSize: '0.95rem', lineHeight: 1.5, wordBreak: 'keep-all' } }>
              { basicInfo[key] }
            </Box>
          </Box>
        )) }
      </Box>
    </Box>
  );
}

export default memo(HomeProfileCard);
