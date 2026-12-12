import { useEffect, useState } from 'react';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);

    // Track mouse movement
    document.addEventListener('mousemove', updateMousePosition);

    // Track hoverable elements
    const hoverElements = document.querySelectorAll('a, button, [role="button"]');
    hoverElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      document.removeEventListener('mousemove', updateMousePosition);
      hoverElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <>
      {/* Cursor dot */}
      <div
        className="cursor-dot"
        style={{
          transform: `translate(${mousePosition.x - 4}px, ${mousePosition.y - 4}px) ${
            isHovering ? 'scale(2)' : 'scale(1)'
          }`,
        }}
      />
      {/* Cursor outline */}
      <div
        className="cursor-outline"
        style={{
          transform: `translate(${mousePosition.x - 16}px, ${mousePosition.y - 16}px) ${
            isHovering ? 'scale(1.5)' : 'scale(1)'
          }`,
        }}
      />
    </>
  );
};

export default CustomCursor;