import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';

/**
 * SaveToast 컴포넌트 (저장, 변경 직후 잠깐 보이는 알림)
 * 스크린 리더가 읽을 수 있도록 role="status" 로 표시된다.
 *
 * Props:
 * @param {string} message - 보여줄 문구 (빈 문자열이면 숨김) [Required]
 * @param {function} onClose - 알림이 닫힐 때 호출되는 함수 [Required]
 *
 * Example usage:
 * <SaveToast message={ toastMessage } onClose={ () => setToastMessage('') } />
 */
function SaveToast({ message, onClose }) {
  const handleClose = (_event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    onClose();
  };

  return (
    <Snackbar
      open={ Boolean(message) }
      autoHideDuration={ 2800 }
      onClose={ handleClose }
      anchorOrigin={ { vertical: 'bottom', horizontal: 'center' } }
    >
      <Alert
        severity="success"
        variant="filled"
        role="status"
        onClose={ onClose }
        sx={ {
          width: '100%',
          bgcolor: 'var(--color-bg-dark)',
          color: 'var(--color-text-inverse)',
          '& .MuiAlert-icon': { color: 'var(--color-text-inverse)' },
        } }
      >
        { message }
      </Alert>
    </Snackbar>
  );
}

export default SaveToast;
