import React from 'react'
import { DocsThemeConfig } from 'nextra-theme-docs'

const config: DocsThemeConfig = {
    logo: <span style={{ fontWeight: 800 }}>TalentCurate</span>,
    project: {
        link: 'https://github.com/dhawalhost/talentcurate',
    },
    chat: {
        link: 'https://talentcurate.com',
    },
    docsRepositoryBase: 'https://github.com/dhawalhost/talentcurate-docs',
    footer: {
        text: `© ${new Date().getFullYear()} TalentCurate`,
    },
    useNextSeoProps() {
        return {
            titleTemplate: '%s – TalentCurate',
        }
    },
    head: (
        <>
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <meta property="og:title" content="TalentCurate Documentation" />
            <meta property="og:description" content="Official documentation for TalentCurate - The intelligent interview platform." />
        </>
    ),
    sidebar: {
        defaultMenuCollapseLevel: 1,
        toggleButton: true,
    },
}

export default config
