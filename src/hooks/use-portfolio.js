import { useContext } from 'react';
import { PortfolioContext } from './portfolio-context.js';

/**
 * 포트폴리오 공용 데이터에 접근하는 커스텀 훅
 * PortfolioProvider 바깥에서 쓰면 오류를 던진다.
 *
 * @returns {{
 *   aboutMeData: object,
 *   setAboutMeData: function,
 *   getHomeData: function,
 *   updatePhoto: function,
 *   updateSectionContent: function,
 *   updateSkillLevel: function
 * }} Context 값
 *
 * Example usage:
 * const { aboutMeData, getHomeData } = usePortfolio();
 * const { content, skills, basicInfo } = getHomeData();
 */
function usePortfolio() {
  const context = useContext(PortfolioContext);

  if (!context) {
    throw new Error('usePortfolio 는 PortfolioProvider 안에서만 사용할 수 있어요.');
  }

  return context;
}

export default usePortfolio;
