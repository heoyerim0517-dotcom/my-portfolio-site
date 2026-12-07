import { memo } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import ProfilePhotoUpload from '../ui/profile-photo-upload.jsx';
import Reveal from '../ui/reveal.jsx';

/**
 * 기본 정보 항목 (표시 라벨과 basicInfo 의 키)
 */
const INFO_ROWS = [
  { label: '학력', key: 'education' },
  { label: '전공', key: 'major' },
  { label: '경력', key: 'experience' },
];

/**
 * AboutBasicInfo 컴포넌트 (프로필 사진 + 이름, 학력, 전공, 경력 카드)
 *
 * Props:
 * @param {{name: string, education: string, major: string, experience: string, photo: string}} basicInfo - 기본 정보 [Required]
 * @param {function} onChangePhoto - 프로필 사진이 바뀔 때 새 사진 주소를 전달받는 함수 [Required]
 *
 * Example usage:
 * <AboutBasicInfo basicInfo={ aboutMe.basicInfo } onChangePhoto={ handleChangePhoto } />
 */
function AboutBasicInfo({ basicInfo, onChangePhoto }) {
  const { name, photo } = basicInfo;

  return (
    <Box component="section" sx={ { width: '100%' } }>
      <Reveal>
        <Card
          elevation={ 0 }
          sx={ {
            borderRadius: 2,
            border: '1px solid var(--color-primary-light)',
            bgcolor: 'var(--color-bg-secondary)',
          } }
        >
          <CardContent sx={ { p: { xs: 3, md: 5 } } }>
            <Grid container spacing={ { xs: 3, md: 5 } } sx={ { alignItems: 'center' } }>
              <Grid size={ { xs: 12, sm: 4 } }>
                <ProfilePhotoUpload photo={ photo } name={ name } onChangePhoto={ onChangePhoto } />
              </Grid>

              <Grid size={ { xs: 12, sm: 8 } }>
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
                  01 · Basic Info
                </Box>
                <Box
                  component="h1"
                  sx={ {
                    m: 0,
                    mb: { xs: 2, md: 3 },
                    fontSize: { xs: '2rem', md: '3rem' },
                    fontWeight: 700,
                    lineHeight: 1.2,
                  } }
                >
                  { name }
                </Box>

                <Box component="dl" sx={ { m: 0 } }>
                  { INFO_ROWS.map(({ label, key }) => (
                    <Box
                      key={ key }
                      sx={ {
                        display: 'flex',
                        flexDirection: { xs: 'column', md: 'row' },
                        gap: { xs: 0.25, md: 3 },
                        py: 1.5,
                        borderTop: '1px solid var(--color-accent)',
                      } }
                    >
                      <Box
                        component="dt"
                        sx={ {
                          minWidth: { md: 72 },
                          fontSize: { xs: '0.85rem', md: '1rem' },
                          fontWeight: 700,
                          color: 'var(--color-text-muted)',
                        } }
                      >
                        { label }
                      </Box>
                      <Box
                        component="dd"
                        sx={ {
                          m: 0,
                          fontSize: { xs: '1rem', md: '1.1rem' },
                          lineHeight: 1.5,
                          wordBreak: 'keep-all',
                        } }
                      >
                        { basicInfo[key] }
                      </Box>
                    </Box>
                  )) }
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Reveal>
    </Box>
  );
}

export default memo(AboutBasicInfo);
