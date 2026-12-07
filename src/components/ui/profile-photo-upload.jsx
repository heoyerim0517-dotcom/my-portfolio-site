import { useRef, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import PhotoCameraOutlinedIcon from '@mui/icons-material/PhotoCameraOutlined';

const MAX_FILE_SIZE_MB = 5;

/**
 * ProfilePhotoUpload 컴포넌트 (프로필 사진 업로드 영역 + 미리보기)
 * 선택한 사진은 브라우저 메모리에만 보관되며, 새로고침하면 사라진다.
 *
 * Props:
 * @param {string} photo - 현재 사진 주소 (없으면 빈 문자열) [Required]
 * @param {string} name - 사진 대체 텍스트에 쓸 이름 [Required]
 * @param {function} onChangePhoto - 사진이 바뀔 때 새 주소를 전달받는 함수 [Required]
 *
 * Example usage:
 * <ProfilePhotoUpload photo={ photo } name="허예림" onChangePhoto={ handleChangePhoto } />
 */
function ProfilePhotoUpload({ photo, name, onChangePhoto }) {
  const inputRef = useRef(null);
  const [ errorMessage, setErrorMessage ] = useState('');

  const releasePhoto = () => {
    if (photo.startsWith('blob:')) {
      URL.revokeObjectURL(photo);
    }
  };

  const openFileDialog = () => {
    inputRef.current?.click();
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openFileDialog();
    }
  };

  const handleImageError = () => {
    setErrorMessage('사진을 불러오지 못했어요. 다른 사진을 선택해 주세요.');
    releasePhoto();
    onChangePhoto('');
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';

    if (!file) {
      return;
    }
    if (!file.type.startsWith('image/')) {
      setErrorMessage('이미지 파일만 올릴 수 있어요.');
      return;
    }
    if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      setErrorMessage(`${ MAX_FILE_SIZE_MB }MB 이하의 사진을 올려주세요.`);
      return;
    }

    setErrorMessage('');
    releasePhoto();
    onChangePhoto(URL.createObjectURL(file));
  };

  const handleRemove = () => {
    setErrorMessage('');
    releasePhoto();
    onChangePhoto('');
  };

  return (
    <Box sx={ { width: '100%', maxWidth: { xs: 220, sm: '100%' }, mx: { xs: 'auto', sm: 0 } } }>
      <Box
        role="button"
        tabIndex={ 0 }
        aria-label="프로필 사진 업로드"
        onClick={ openFileDialog }
        onKeyDown={ handleKeyDown }
        sx={ {
          width: '100%',
          aspectRatio: '1 / 1',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 1,
          overflow: 'hidden',
          borderRadius: 2,
          border: photo ? '1px solid var(--color-accent)' : '2px dashed var(--color-text-muted)',
          bgcolor: 'var(--color-bg-badge)',
          color: 'var(--color-text-muted)',
          cursor: 'pointer',
          transition: 'background-color 0.3s ease-out, border-color 0.3s ease-out',
          '&:hover': { borderColor: 'var(--color-primary)', color: 'var(--color-primary)' },
        } }
      >
        { photo ? (
          <Box
            component="img"
            src={ photo }
            alt={ `${ name } 프로필 사진` }
            loading="lazy"
            decoding="async"
            onError={ handleImageError }
            sx={ { width: '100%', height: '100%', objectFit: 'cover' } }
          />
        ) : (
          <>
            <PhotoCameraOutlinedIcon sx={ { fontSize: { xs: 32, md: 40 } } } />
            <Box sx={ { fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 700 } }>
              사진 업로드
            </Box>
            <Box sx={ { fontSize: '0.8rem' } }>
              클릭해서 이미지를 선택하세요
            </Box>
          </>
        ) }
      </Box>

      <input
        ref={ inputRef }
        type="file"
        accept="image/*"
        hidden
        onChange={ handleFileChange }
      />

      { photo && (
        <Box sx={ { display: 'flex', justifyContent: 'center', gap: 1, mt: 1.5 } }>
          <Button size="small" onClick={ openFileDialog } sx={ { color: 'var(--color-text-primary)' } }>
            사진 변경
          </Button>
          <Button size="small" onClick={ handleRemove } sx={ { color: 'var(--color-text-muted)' } }>
            삭제
          </Button>
        </Box>
      ) }

      { errorMessage && (
        <Box role="alert" sx={ { mt: 1, fontSize: '0.85rem', color: '#B3261E', textAlign: 'center' } }>
          { errorMessage }
        </Box>
      ) }
    </Box>
  );
}

export default ProfilePhotoUpload;
