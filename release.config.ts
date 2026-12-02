import type { Options } from 'semantic-release';

export default {
    branches: ['main'],
    plugins: [
        [
            '@semantic-release/commit-analyzer',
            { preset: 'conventionalcommits' },
        ],
        [
            '@semantic-release/release-notes-generator',
            { preset: 'conventionalcommits' },
        ],
        '@semantic-release/npm',
        [
            '@semantic-release/exec',
            {
                prepareCmd:
                    /* biome-ignore lint/suspicious/noTemplateCurlyInString: semantic-release expands this template. */
                    'node scripts/setJsrVersion.ts ${nextRelease.version}',
                publishCmd: 'npx --yes jsr@0.14.3 publish --allow-dirty',
            },
        ],
        [
            '@semantic-release/git',
            {
                assets: ['package.json', 'package-lock.json', 'jsr.json'],
                message:
                    /* biome-ignore lint/suspicious/noTemplateCurlyInString: semantic-release expands this template. */
                    'chore(release): ${nextRelease.version} [skip ci]',
            },
        ],
        [
            '@semantic-release/github',
            {
                failComment: false,
                releasedLabels: false,
                successCommentCondition: false,
            },
        ],
    ],
} satisfies Options;
