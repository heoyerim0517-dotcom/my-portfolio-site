import { memo, useState } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import TextField from '@mui/material/TextField';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Reveal from '../ui/reveal.jsx';
import SectionHeading from '../ui/section-heading.jsx';

/**
 * AboutSections 컴포넌트 (콘텐츠 섹션을 아코디언으로 보여준다)
 * 한 번에 하나의 섹션만 펼쳐지며, 처음에는 첫 번째 섹션이 열려 있다.
 * showInHome 이 true 인 섹션에는 '홈 표시' 라벨이 붙는다.
 * 편집 모드에서는 내용을 직접 수정할 수 있고, 저장하면 홈 탭에도 바로 반영된다.
 *
 * Props:
 * @param {Array<{id: string, title: string, content: string, showInHome: boolean}>} sections - 콘텐츠 섹션 목록 [Required]
 * @param {boolean} isEditable - 내용 수정 가능 여부 [Optional, 기본값: false]
 * @param {function} onChangeContent - 저장 시 (id, content) 를 전달받는 함수 [Optional]
 *
 * Example usage:
 * <AboutSections sections={ sections } isEditable onChangeContent={ updateSectionContent } />
 */
function AboutSections({ sections, isEditable = false, onChangeContent }) {
  const [ expandedId, setExpandedId ] = useState(sections[0]?.id ?? '');
  const [ editingId, setEditingId ] = useState('');
  const [ draft, setDraft ] = useState('');

  const handleChange = (id) => (_event, isExpanded) => {
    setExpandedId(isExpanded ? id : '');
  };

  const handleStartEdit = (id, content) => {
    setEditingId(id);
    setDraft(content);
  };

  const handleCancel = () => {
    setEditingId('');
  };

  const handleSave = () => {
    onChangeContent?.(editingId, draft.trim());
    setEditingId('');
  };

  return (
    <Box component="section" sx={ { width: '100%' } }>
      <Reveal>
        <SectionHeading label="02 · Stories" title="나를 소개하는 이야기" />
      </Reveal>

      <Box sx={ { display: 'flex', flexDirection: 'column', gap: 1.5 } }>
        { sections.map(({ id, title, content, showInHome }, index) => (
          <Reveal key={ id } delay={ index * 120 }>
            <Accordion
              expanded={ expandedId === id }
              onChange={ handleChange(id) }
              disableGutters
              elevation={ 0 }
              square
              sx={ {
                borderRadius: 2,
                border: '1px solid var(--color-accent)',
                bgcolor: 'var(--color-bg-secondary)',
                color: 'var(--color-text-primary)',
                overflow: 'hidden',
                '&::before': { display: 'none' },
              } }
            >
              <AccordionSummary
                expandIcon={ <ExpandMoreIcon sx={ { color: 'var(--color-text-primary)' } } /> }
                aria-controls={ `${ id }-content` }
                id={ `${ id }-header` }
                sx={ { px: { xs: 2, md: 3 }, py: 0.5 } }
              >
                <Box sx={ { display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1.5 } }>
                  <Box
                    component="h3"
                    sx={ { m: 0, fontSize: { xs: '1.05rem', md: '1.25rem' }, fontWeight: 700 } }
                  >
                    { title }
                  </Box>
                  { showInHome && (
                    <Chip
                      label="홈 표시"
                      size="small"
                      sx={ { bgcolor: 'var(--color-bg-badge)', color: 'var(--color-text-secondary)' } }
                    />
                  ) }
                </Box>
              </AccordionSummary>
              <AccordionDetails sx={ { px: { xs: 2, md: 3 }, pb: { xs: 3, md: 4 }, pt: 0 } }>
                { editingId === id ? (
                  <Box>
                    <TextField
                      value={ draft }
                      onChange={ (event) => setDraft(event.target.value) }
                      multiline
                      minRows={ 4 }
                      fullWidth
                      autoFocus
                      slotProps={ { htmlInput: { 'aria-label': `${ title } 내용 수정` } } }
                    />
                    <Box sx={ { display: 'flex', gap: 1, mt: 1.5 } }>
                      <Button
                        variant="contained"
                        disableElevation
                        disabled={ !draft.trim() }
                        onClick={ handleSave }
                        sx={ {
                          bgcolor: 'var(--color-button-primary)',
                          color: 'var(--color-text-inverse)',
                          '&:hover': { bgcolor: 'var(--color-button-hover)' },
                        } }
                      >
                        저장
                      </Button>
                      <Button onClick={ handleCancel } sx={ { color: 'var(--color-text-secondary)' } }>
                        취소
                      </Button>
                    </Box>
                  </Box>
                ) : (
                  <>
                    <Box
                      sx={ {
                        fontSize: { xs: '1rem', md: '1.1rem' },
                        lineHeight: 1.7,
                        color: 'var(--color-text-secondary)',
                        whiteSpace: 'pre-line',
                        wordBreak: 'keep-all',
                      } }
                    >
                      { content }
                    </Box>
                    { isEditable && (
                      <Button
                        size="small"
                        onClick={ () => handleStartEdit(id, content) }
                        sx={ { mt: 1.5, color: 'var(--color-text-primary)' } }
                      >
                        수정
                      </Button>
                    ) }
                  </>
                ) }
              </AccordionDetails>
            </Accordion>
          </Reveal>
        )) }
      </Box>
    </Box>
  );
}

export default memo(AboutSections);
