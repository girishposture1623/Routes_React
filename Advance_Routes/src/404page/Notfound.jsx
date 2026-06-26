import React, { useEffect, useRef } from "react";

const Notfound = () => {
  const overlayRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      const pos = `${x}px ${y}px`;

      if (overlayRef.current) {
        overlayRef.current.style.maskImage = `
          radial-gradient(circle 120px at ${pos},
          transparent 0%,
          black 150px)
        `;

        overlayRef.current.style.webkitMaskImage =
          overlayRef.current.style.maskImage;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="relative w-screen h-screen bg-gray-900 text-white overflow-hidden">
      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
        <h1 className="text-6xl font-bold mb-4">404</h1>
        <p className="text-xl">
          Sorry, we couldn’t find the page you’re looking for.
        </p>
      </div>

      {/* Spotlight Overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-black z-20 pointer-events-none"
      />
    </div>
  );
};

export default Notfound;