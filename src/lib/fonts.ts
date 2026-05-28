import localFont from 'next/font/local';

export const customFont = localFont({
  src: [
    {
      path: '../../public/fonts/Open-Dyslexic.woff2',
      weight: '400',
      style: 'normal',
    },
  ],
  variable: '--font-custom', 
  display: 'swap',
});