import { useState } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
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
import { ABOUT_ME_DATA } from '../components/landing/about-me-data.js';
import AboutPrinciples from '../components/landing/about-principles.jsx';
import AboutProcess from '../components/landing/about-process.jsx';
import AboutSections from '../components/landing/about-sections.jsx';

/**
 * About Me 페이지
 * 기본 정보 카드 → 콘텐츠 섹션(아코디언) → 소통 방식 → 작업 원칙 → 경험과 도구 → 마무리 순서로 구성한다.
 * 기본 정보와 콘텐츠 섹션 데이터는 useState 로 관리하며, 초기값은 components/landing/about-me-data.js 에서 수정한다.
 *
 * Example usage:
 * <Route path="/about" element={ <AboutMe /> } />
 */
function AboutMe() {
  const [ aboutMe, setAboutMe ] = useState(ABOUT_ME_DATA);

  const handleChangePhoto = (photo) => {
    setAboutMe((prev) => ({ ...prev, basicInfo: { ...prev.basicInfo, photo } }));
  };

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
          <AboutBasicInfo basicInfo={ aboutMe.basicInfo } onChangePhoto={ handleChangePhoto } />
          <AboutSections sections={ aboutMe.sections } />
          <AboutProcess steps={ ABOUT_PROCESS } communicationCase={ ABOUT_COMMUNICATION_CASE } />
          <AboutPrinciples principles={ ABOUT_PRINCIPLES } />
          <AboutExperience experiences={ ABOUT_EXPERIENCES } tools={ ABOUT_TOOLS } />
          <AboutClosing
            message={ ABOUT_CLOSING.message }
            buttonLabel={ ABOUT_CLOSING.buttonLabel }
            buttonTo={ ABOUT_CLOSING.buttonTo }
          />
        </Box>
      </Container>
    </Box>
  );
}

export default AboutMe;
