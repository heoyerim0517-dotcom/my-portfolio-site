import { useCallback, useMemo, useState } from 'react';
import { PortfolioContext } from '../../hooks/portfolio-context.js';
import { ABOUT_ME_DATA } from '../landing/about-me-data.js';

/** 홈 탭에 보여줄 상위 스킬 개수 */
const HOME_SKILL_COUNT = 4;

/**
 * PortfolioProvider 컴포넌트 (About Me 데이터를 useState 로 보관하고 모든 탭에 공유)
 *
 * 리렌더링 최적화:
 * - 홈 탭용 파생 데이터(homeSections, topSkills)는 원본이 바뀔 때만 다시 계산한다.
 * - 수정 함수는 useCallback, Context 값은 useMemo 로 참조를 유지한다.
 * - 일부만 수정하면 나머지 데이터의 참조가 유지되어, memo 된 하위 컴포넌트는 다시 그려지지 않는다.
 *
 * Props:
 * @param {node} children - Provider 로 감쌀 앱 [Required]
 *
 * Example usage:
 * <PortfolioProvider><App /></PortfolioProvider>
 */
function PortfolioProvider({ children }) {
  const [ aboutMeData, setAboutMeData ] = useState(ABOUT_ME_DATA);

  const homeSections = useMemo(
    () => aboutMeData.sections.filter((section) => section.showInHome),
    [ aboutMeData.sections ],
  );

  const topSkills = useMemo(
    () => [ ...aboutMeData.skills ]
      .sort((a, b) => b.level - a.level)
      .slice(0, HOME_SKILL_COUNT),
    [ aboutMeData.skills ],
  );

  /**
   * 홈 탭에서 쓸 데이터
   * - content: showInHome 이 true 인 콘텐츠 섹션
   * - skills: 숙련도(level) 높은 상위 4개 스킬
   * - basicInfo: 기본 정보
   */
  const getHomeData = useCallback(
    () => ({ content: homeSections, skills: topSkills, basicInfo: aboutMeData.basicInfo }),
    [ aboutMeData.basicInfo, homeSections, topSkills ],
  );

  const updatePhoto = useCallback((photo) => {
    setAboutMeData((prev) => ({ ...prev, basicInfo: { ...prev.basicInfo, photo } }));
  }, []);

  const updateSectionContent = useCallback((id, content) => {
    setAboutMeData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) => (section.id === id ? { ...section, content } : section)),
    }));
  }, []);

  const updateSkillLevel = useCallback((id, level) => {
    setAboutMeData((prev) => ({
      ...prev,
      skills: prev.skills.map((skill) => (skill.id === id ? { ...skill, level } : skill)),
    }));
  }, []);

  const value = useMemo(
    () => ({ aboutMeData, setAboutMeData, getHomeData, updatePhoto, updateSectionContent, updateSkillLevel }),
    [ aboutMeData, getHomeData, updatePhoto, updateSectionContent, updateSkillLevel ],
  );

  return (
    <PortfolioContext.Provider value={ value }>
      { children }
    </PortfolioContext.Provider>
  );
}

export default PortfolioProvider;
