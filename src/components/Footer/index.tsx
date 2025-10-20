import React from 'react';

interface FooterProps {
  copyrightText?: string; 
}

const Footer: React.FC<FooterProps> = ({ copyrightText }) => {
  const defaultText = '© 2025 Armário do Mestre. Todos os direitos de sistemas pertencem aos seus respectivos proprietários.';
  const textToShow = copyrightText || defaultText;

  return (
    <footer 
      className="w-full bg-black py-4" 
      role="contentinfo"
    >
      <div className="flex justify-center text-lg items-center text-center text-white px-4">
        {textToShow}
      </div>
    </footer>
  );
};

export default Footer;