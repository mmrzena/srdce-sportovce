import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 301 redirects for SEO migration from old WordPress URLs
  async redirects() {
    return [
      // Old examination pages → Services page
      {
        source: '/vysetreni',
        destination: '/sluzby',
        permanent: true,
      },
      {
        source: '/vysetreni/',
        destination: '/sluzby',
        permanent: true,
      },
      // Old FAQ → Services page (FAQ is included there)
      {
        source: '/vysetreni/faq',
        destination: '/sluzby',
        permanent: true,
      },
      {
        source: '/vysetreni/faq/',
        destination: '/sluzby',
        permanent: true,
      },
      // Old prevention page → For athletes page
      {
        source: '/prevence-a-vysetreni',
        destination: '/pro-sportovce',
        permanent: true,
      },
      {
        source: '/prevence-a-vysetreni/',
        destination: '/pro-sportovce',
        permanent: true,
      },
      // Ensure trailing slash consistency for contact
      {
        source: '/kontakt/',
        destination: '/kontakt',
        permanent: true,
      },
      // WordPress admin and blog redirects (if blog doesn't exist, redirect to home)
      {
        source: '/blog',
        destination: '/',
        permanent: true,
      },
      {
        source: '/blog/',
        destination: '/',
        permanent: true,
      },
      {
        source: '/blog/:path*',
        destination: '/',
        permanent: true,
      },
      // WordPress specific paths
      {
        source: '/wp-admin/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/wp-login.php',
        destination: '/',
        permanent: true,
      },
      {
        source: '/register',
        destination: '/kontakt',
        permanent: true,
      },
      {
        source: '/register/',
        destination: '/kontakt',
        permanent: true,
      },
      // Old PDF questionnaire URL redirect
      {
        source: '/wp-content/uploads/2019/05/Dotaznik_Srdce-Sportovce2.pdf',
        destination: '/Dotaznik_Srdce-Sportovce.pdf',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
