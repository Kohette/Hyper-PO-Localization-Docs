import { defineConfig } from "vitepress";

const base = process.env.DOCS_BASE ?? "/";

export default defineConfig({
  title: "Hyper PO Localization",
  description: "Gettext workflow docs for Unity (.po/.pot).",
  base,
  cleanUrls: true,
  ignoreDeadLinks: true,
  themeConfig: {
    nav: [
      { text: "Home", link: "/" },
      { text: "Quick Start", link: "/Documentation/QuickStart_EN" },
      { text: "Poedit", link: "/Documentation/PoeditSetup" },
      { text: "FAQ", link: "/Documentation/FAQ" }
    ],
    sidebar: [
      {
        text: "Getting Started",
        items: [
          { text: "Docs Index", link: "/Documentation/README" },
          { text: "Quick Start (EN)", link: "/Documentation/QuickStart_EN" },
          { text: "Quick Start (ES)", link: "/Documentation/QuickStart_ES" },
          { text: "Getting Started", link: "/Documentation/GettingStarted" }
        ]
      },
      {
        text: "Runtime & Workflow",
        items: [
          { text: "Runtime API (EN)", link: "/Documentation/RuntimeAPI" },
          { text: "Runtime API (ES)", link: "/Documentation/RuntimeAPI_ES" },
          { text: "Poedit Setup (EN)", link: "/Documentation/PoeditSetup" },
          { text: "Poedit Setup (ES)", link: "/Documentation/PoeditSetup_ES" }
        ]
      },
      {
        text: "Reference",
        items: [
          { text: "FAQ (EN)", link: "/Documentation/FAQ" },
          { text: "FAQ (ES)", link: "/Documentation/FAQ_ES" },
          { text: "Extraction Attributes (EN)", link: "/Documentation/ExtractionAttributes" },
          { text: "Extraction Attributes (ES)", link: "/Documentation/ExtractionAttributes_ES" },
          { text: "Regex Rules", link: "/Documentation/RegexRules" }
        ]
      }
    ],
    search: {
      provider: "local"
    }
  }
});
