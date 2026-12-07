import { createContext } from 'react';

/**
 * 포트폴리오 공용 데이터 Context (About Me 탭과 홈 탭이 같은 데이터를 공유한다)
 * Provider 는 components/common/portfolio-provider.jsx, 사용은 hooks/use-portfolio.js 를 통해 한다.
 */
export const PortfolioContext = createContext(null);
