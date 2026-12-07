import { Component } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

/**
 * ErrorBoundary 컴포넌트 (화면 그리는 중 오류가 나도 빈 화면 대신 안내 문구를 보여준다)
 *
 * Props:
 * @param {node} children - 보호할 화면 [Required]
 *
 * Example usage:
 * <ErrorBoundary><Routes>...</Routes></ErrorBoundary>
 */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error('화면을 그리는 중 오류가 발생했어요.', error);
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <Box
        role="alert"
        sx={ {
          width: '100%',
          minHeight: '60vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 2,
          px: 2,
          textAlign: 'center',
        } }
      >
        <Box sx={ { fontSize: { xs: '1.25rem', md: '1.5rem' }, fontWeight: 700 } }>
          문제가 생겨서 화면을 불러오지 못했어요.
        </Box>
        <Box sx={ { fontSize: '1rem', color: 'var(--color-text-secondary)' } }>
          페이지를 새로고침하면 다시 볼 수 있어요.
        </Box>
        <Button
          variant="contained"
          disableElevation
          onClick={ () => window.location.reload() }
          sx={ {
            bgcolor: 'var(--color-button-primary)',
            color: 'var(--color-text-inverse)',
            '&:hover': { bgcolor: 'var(--color-button-hover)' },
          } }
        >
          새로고침
        </Button>
      </Box>
    );
  }
}

export default ErrorBoundary;
