import { defineConfig } from 'vite-plus';

export default defineConfig({
    lint: {
        ignorePatterns: ['dist/**', '**/dist/**', '**/node_modules/**'],
        categories: {
            correctness: 'error',
            suspicious: 'error',
        },
    },
    fmt: {
        ignorePatterns: [
            'dist/**',
            '**/dist/**',
            '**/node_modules/**',
            '**/*.md',
            '**/*.mdx',
            '**/*.yaml',
            '**/*.yml',
            '**/package-lock.json',
            '**/*.lock',
            '**/.beads/**',
        ],
        tabWidth: 4,
        singleQuote: true,
        semi: true,
        sortPackageJson: false,
    },
});
