// import { Inter } from 'next/font/google';
// export const inter = Inter({ subsets: ['latin'], display: 'swap', adjustFontFallback: false});
// // export const lusitana = Lusitana({ subsets: ['latin'], weight: ['400', '700'], display: 'swap', adjustFontFallback: false});

import localFont from 'next/font/local';

export const inter = localFont({
  src: '../../public/fonts/inter-v20-latin-regular.woff2',
  variable: '--font-custom',
});

export const lusitana = localFont({
  src: '../../public/fonts/lusitana-v14-latin-regular.woff2',
  variable: '--font-custom',
});