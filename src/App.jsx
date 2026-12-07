import Box from '@mui/material/Box';
import { Route, Routes } from 'react-router-dom';
import ErrorBoundary from './components/common/error-boundary.jsx';
import Navigation from './components/common/navigation.jsx';
import PortfolioProvider from './components/common/portfolio-provider.jsx';
import AboutMe from './pages/about-me.jsx';
import Home from './pages/home.jsx';
import Projects from './pages/projects.jsx';

function App() {
  return (
    <PortfolioProvider>
      <Box sx={ { width: '100%', minHeight: '100vh' } }>
        <Box
          component="a"
          href="#main-content"
          sx={ {
            position: 'absolute',
            left: -9999,
            top: 8,
            zIndex: 20,
            px: 2,
            py: 1,
            borderRadius: 1,
            bgcolor: 'var(--color-bg-dark)',
            color: 'var(--color-text-inverse)',
            '&:focus': { left: 16 },
          } }
        >
          본문으로 건너뛰기
        </Box>
        <Navigation />
        <Box component="main" id="main-content" tabIndex={ -1 } sx={ { outline: 'none' } }>
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={ <Home /> } />
              <Route path="/about" element={ <AboutMe /> } />
              <Route path="/projects" element={ <Projects /> } />
            </Routes>
          </ErrorBoundary>
        </Box>
      </Box>
    </PortfolioProvider>
  );
}

export default App;
