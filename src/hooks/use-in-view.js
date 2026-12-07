import { useEffect, useRef, useState } from 'react';

/**
 * 요소가 화면에 보이는지 감지하는 커스텀 훅 (한 번 보이면 true 유지)
 *
 * @returns {[object, boolean]} [감지할 요소에 연결할 ref, 화면에 보였는지 여부]
 *
 * Example usage:
 * const [ ref, isInView ] = useInView();
 */
function useInView() {
  const ref = useRef(null);
  const [ isInView, setIsInView ] = useState(false);

  useEffect(() => {
    const node = ref.current;

    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(([ entry ]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        observer.disconnect();
      }
    }, { threshold: 0.15 });

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return [ ref, isInView ];
}

export default useInView;
