import { useCallback, useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import { useLocation, useSearchParams } from 'react-router-dom';
import usePortfolio from '../hooks/use-portfolio.js';
import AboutBasicInfo from '../components/landing/about-basic-info.jsx';
import AboutClosing from '../components/landing/about-closing.jsx';
import {
  ABOUT_CLOSING,
  ABOUT_COMMUNICATION_CASE,
  ABOUT_EXPERIENCES,
  ABOUT_PRINCIPLES,
  ABOUT_PROCESS,
  ABOUT_TOOLS,
} from '../components/landing/about-content.js';
import AboutExperience from '../components/landing/about-experience.jsx';
import AboutPrinciples from '../components/landing/about-principles.jsx';
import AboutProcess from '../components/landing/about-process.jsx';
import AboutSections from '../components/landing/about-sections.jsx';
import AboutSkills from '../components/landing/about-skills.jsx';
import SaveToast from '../components/ui/save-toast.jsx';

/**
 * About Me 페이지
 * 기본 정보 카드 → 콘텐츠 섹션(아코디언) → 소통 방식 → 작업 원칙 → 스킬 → 경험과 도구 → 마무리 순서로 구성한다.
 * 데이터는 PortfolioProvider(Context)에서 가져오며, 여기서 수정하면 홈 탭에도 바로 반영된다.
 *
 * - 주소 뒤에 ?edit 를 붙이면(/about?edit) 콘텐츠 내용과 스킬 숙련도를 수정할 수 있다.
 * - 주소 뒤에 #skills 를 붙이면 스킬 영역으로 바로 이동한다.
 * - 수정한 내용은 브라우저 메모리에만 있어서 새로고침하면 처음 데이터로 돌아간다.
 *
 * Example usage:
 * <Route path="/about" element={ <AboutMe /> } />
 */
function AboutMe() {
  const { aboutMeData, updatePhoto, updateSectionContent, updateSkillLevel } = usePortfolio();
  const { hash } = useLocation();
  const [ searchParams ] = useSearchParams();
  const isEditable = searchParams.has('edit');
  const [ toastMessage, setToastMessage ] = useState('');

  /** 바꾼 직후 알림을 띄우는 핸들러들 (참조를 유지해서 memo 된 하위 컴포넌트가 다시 그려지지 않게 한다) */
  const handleChangePhoto = useCallback((photo) => {
    updatePhoto(photo);
    setToastMessage('프로필 사진을 바꿨어요. 홈 탭에도 반영돼요.');
  }, [ updatePhoto ]);

  const handleChangeContent = useCallback((id, content) => {
    updateSectionContent(id, content);
    setToastMessage('저장했어요. 홈 탭에도 반영돼요.');
  }, [ updateSectionContent ]);

  const handleChangeLevel = useCallback((id, level) => {
    updateSkillLevel(id, level);
    setToastMessage('숙련도를 바꿨어요. 홈 탭의 주요 스킬에 반영돼요.');
  }, [ updateSkillLevel ]);

  const handleCloseToast = useCallback(() => setToastMessage(''), []);

  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;

    if (target) {
      target.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [ hash ]);

  return (
    <Box
      sx={ {
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        py: { xs: 2, md: 4 },
        bgcolor: 'var(--color-bg-primary)',
      } }
    >
      <Container maxWidth="md" sx={ { py: 4, px: { xs: 2, md: 3 } } }>
        <Box sx={ { display: 'flex', flexDirection: 'column', gap: { xs: 6, md: 10 } } }>
          <AboutBasicInfo basicInfo={ aboutMeData.basicInfo } onChangePhoto={ handleChangePhoto } />
          <AboutSections
            sections={ aboutMeData.sections }
            isEditable={ isEditable }
            onChangeContent={ handleChangeContent }
          />
          <AboutProcess steps={ ABOUT_PROCESS } communicationCase={ ABOUT_COMMUNICATION_CASE } />
          <AboutPrinciples principles={ ABOUT_PRINCIPLES } />
          <AboutSkills
            skills={ aboutMeData.skills }
            isEditable={ isEditable }
            onChangeLevel={ handleChangeLevel }
          />
          <AboutExperience experiences={ ABOUT_EXPERIENCES } tools={ ABOUT_TOOLS } />
          <AboutClosing
            message={ ABOUT_CLOSING.message }
            buttonLabel={ ABOUT_CLOSING.buttonLabel }
            buttonTo={ ABOUT_CLOSING.buttonTo }
          />
        </Box>
      </Container>
      <SaveToast message={ toastMessage } onClose={ handleCloseToast } />
    </Box>
  );
}

export default AboutMe;
