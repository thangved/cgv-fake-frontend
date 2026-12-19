import { defineConfig } from 'eslint/config';
import next from 'eslint-config-next';

export default defineConfig([
	...next.map((config) => {
		if (
			config.languageOptions?.parser?.meta?.name !==
			'eslint-config-next/parser'
		) {
			return config;
		}

		const languageOptions = { ...config.languageOptions };
		delete languageOptions.parser;
		delete languageOptions.parserOptions;

		return {
			...config,
			languageOptions: {
				...languageOptions,
				parserOptions: {
					sourceType: 'module',
					ecmaFeatures: { jsx: true },
				},
			},
		};
	}),
	{
		rules: {
			'no-unused-vars': 'error',
			'no-undef': 'error',
		},
	},
]);
