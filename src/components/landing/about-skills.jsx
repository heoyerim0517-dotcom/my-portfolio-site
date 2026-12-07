import { memo } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Rating from '@mui/material/Rating';
import Reveal from '../ui/reveal.jsx';
import SectionHeading from '../ui/section-heading.jsx';
import SkillIcon from '../ui/skill-icon.jsx';
import { SKILL_LEVELS } from './about-me-data.js';

/**
 * AboutSkills 컴포넌트 (주력 스킬 카드 + 숙련도 기준 안내)
 * 편집 모드에서는 별을 눌러 숙련도를 바꿀 수 있고, 바뀐 값은 홈 탭에 바로 반영된다.
 *
 * Props:
 * @param {Array<{id: string, name: string, iconKey: string, level: number}>} skills - 스킬 목록 [Required]
 * @param {boolean} isEditable - 숙련도 수정 가능 여부 [Optional, 기본값: false]
 * @param {function} onChangeLevel - 숙련도가 바뀔 때 (id, level) 을 전달받는 함수 [Optional]
 *
 * Example usage:
 * <AboutSkills skills={ skills } isEditable onChangeLevel={ updateSkillLevel } />
 */
function AboutSkills({ skills, isEditable = false, onChangeLevel }) {
  return (
    <Box component="section" id="skills" sx={ { width: '100%', scrollMarginTop: '88px' } }>
      <Reveal>
        <SectionHeading label="05 · Skills" title="주력 스킬과 숙련도" />
      </Reveal>

      <Reveal>
        <Box component="ul" sx={ { display: 'flex', flexWrap: 'wrap', gap: 1.5, m: 0, mb: 3, p: 0, listStyle: 'none' } }>
          { SKILL_LEVELS.map(({ value, label, description }) => (
            <Box
              component="li"
              key={ value }
              sx={ {
                px: 1.5,
                py: 0.75,
                borderRadius: 1,
                bgcolor: 'var(--color-bg-badge)',
                fontSize: '0.85rem',
                color: 'var(--color-text-secondary)',
              } }
            >
              <Box component="span" sx={ { fontWeight: 700, color: 'var(--color-text-primary)' } }>
                { '★'.repeat(value) } { label }
              </Box>
              { ` · ${ description }` }
            </Box>
          )) }
        </Box>
      </Reveal>

      <Grid container spacing={ { xs: 2, md: 3 } }>
        { skills.map(({ id, name, iconKey, level }, index) => (
          <Grid key={ id } size={ { xs: 12, sm: 6, md: 4 } }>
            <Reveal delay={ index * 100 }>
              <Box
                sx={ {
                  height: '100%',
                  borderRadius: 2,
                  border: '1px solid var(--color-accent)',
                  bgcolor: 'var(--color-bg-secondary)',
                  p: 3,
                } }
              >
                <Box sx={ { display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 } }>
                  <Box
                    sx={ {
                      width: 44,
                      height: 44,
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      borderRadius: '50%',
                      bgcolor: 'var(--color-bg-badge)',
                    } }
                  >
                    <SkillIcon iconKey={ iconKey } sx={ { fontSize: 24 } } />
                  </Box>
                  <Box component="h3" sx={ { m: 0, fontSize: { xs: '1.05rem', md: '1.15rem' }, fontWeight: 700 } }>
                    { name }
                  </Box>
                </Box>

                <Rating
                  value={ level }
                  max={ SKILL_LEVELS.length }
                  readOnly={ !isEditable }
                  getLabelText={ (value) => `${ name } ${ SKILL_LEVELS[value - 1].label }` }
                  onChange={ (_event, nextLevel) => {
                    if (nextLevel !== null) {
                      onChangeLevel?.(id, nextLevel);
                    }
                  } }
                  sx={ { color: 'var(--color-primary)', mb: 0.5 } }
                />
                <Box sx={ { fontSize: '0.9rem', color: 'var(--color-text-muted)' } }>
                  { SKILL_LEVELS[level - 1]?.label }
                </Box>
              </Box>
            </Reveal>
          </Grid>
        )) }
      </Grid>
    </Box>
  );
}

export default memo(AboutSkills);
