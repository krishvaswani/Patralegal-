import React from 'react';

export const WhatsAppButton: React.FC = () => {
  return (
    <a
      href="https://wa.me/918700432355"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="
        fixed bottom-5 right-5 z-[60]
        flex items-center justify-center
        h-14 w-14 rounded-full
        bg-[#25D366]
        shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)]
        transition-all duration-300
        hover:scale-110 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.7)]
        focus:outline-none focus-visible:ring-2 focus-visible:ring-white
      "
    >
      {/* Official WhatsApp SVG */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        fill="white"
        className="h-7 w-7"
      >
        <path d="M19.11 17.71c-.28-.14-1.64-.81-1.9-.9-.25-.09-.44-.14-.62.14-.18.28-.71.9-.87 1.09-.16.18-.32.21-.6.07-.28-.14-1.18-.44-2.24-1.4-.83-.74-1.39-1.65-1.55-1.93-.16-.28-.02-.43.12-.57.12-.12.28-.32.41-.48.14-.16.18-.28.28-.46.09-.18.05-.35-.02-.48-.07-.14-.62-1.49-.85-2.04-.22-.53-.45-.46-.62-.46-.16 0-.35-.02-.53-.02-.18 0-.48.07-.73.35-.25.28-.96.93-.96 2.26 0 1.33.99 2.61 1.13 2.79.14.18 1.95 2.98 4.72 4.18.66.28 1.18.45 1.58.57.66.21 1.27.18 1.74.11.53-.07 1.64-.67 1.87-1.32.23-.65.23-1.21.16-1.32-.07-.12-.25-.18-.53-.32zM16 3C9.37 3 4 8.37 4 15c0 2.39.7 4.61 1.9 6.48L4 29l7.74-1.85A11.93 11.93 0 0 0 16 27c6.63 0 12-5.37 12-12S22.63 3 16 3zm0 21.82c-2.02 0-3.91-.6-5.49-1.63l-.39-.24-4.59 1.1 1.12-4.47-.26-.41A9.82 9.82 0 0 1 6.18 15c0-5.42 4.4-9.82 9.82-9.82 5.42 0 9.82 4.4 9.82 9.82 0 5.42-4.4 9.82-9.82 9.82z"/>
      </svg>
    </a>
  );
};
