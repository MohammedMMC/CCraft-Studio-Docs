// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import { themes as prismThemes } from "prism-react-renderer";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "CCraft Studio Docs",
  tagline:
    "An easy-to-use studio application that helps you to quickly and easily build systems/apps for CC: Tweaked minecraft mod.",
  favicon: "img/favicon.ico",
  future: {
    v4: true,
  },
  url: "https://docs.ccraft.studio/",
  baseUrl: "/",
  organizationName: "MohammedMMC",
  projectName: "CCraft-Studio-Docs",
  onBrokenLinks: "throw",
  markdown: {
    hooks: {
      // Usage-guide screenshots are placeholders until real images are added to
      // static/img/usage/ — warn instead of failing the build.
      onBrokenMarkdownImages: "warn",
    },
  },
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },
  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: "./sidebars.js",
          editUrl: "https://github.com/MohammedMMC/CCraft-Studio-Docs/tree/main/",
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ["rss", "atom"],
            xslt: true,
          },
          editUrl: "https://github.com/MohammedMMC/CCraft-Studio-Docs/tree/main/",
          onInlineTags: "warn",
          onInlineAuthors: "warn",
          onUntruncatedBlogPosts: "warn",
        },
        theme: {
          customCss: "./src/css/custom.css",
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: "img/icon.png",
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: "CCraft Studio Docs",
        logo: {
          alt: "CCraft Studio Logo",
          src: "img/icon.png",
        },
        items: [
          {
            type: "docSidebar",
            sidebarId: "tutorialSidebar",
            position: "left",
            label: "Documentation",
          },
          { href: "https://ccraft.studio", label: "Website", position: "left" },
          {
            href: "https://github.com/MohammedMMC/CCraft-Studio-Docs",
            label: "GitHub",
            position: "right",
          },
        ],
      },
      footer: {
        links: [
          {
            title: "Docs",
            items: [
              {
                label: "Documentation",
                to: "/docs/get-started",
              },
            ],
          },
          {
            title: "Community",
            items: [
              {
                label: "Projects",
                href: "https://ccraft.studio/",
              },
              {
                label: "Discord",
                href: "https://ccraft.studio/discord",
              },
            ],
          },
          {
            title: "Links",
            items: [
              {
                label: "GitHub",
                href: "https://github.com/MohammedMMC/CCraft-Studio-Docs",
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} All Rights Reserved, <a href="https://ccraft.studio" target="_blank">CCraft Studio</a>`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
