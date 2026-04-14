import type { StorybookConfig } from '@storybook/react-vite';
import { join, dirname } from 'path';
import stylexPlugin from '@stylexjs/unplugin';


import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
* This function is used to resolve the absolute path of a package.
* It is needed in projects that use Yarn PnP or are set up within a monorepo.
*/
function getAbsolutePath(value: string) {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)))
}
const config: StorybookConfig = {
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
    "../../../packages/core/src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    getAbsolutePath('@chromatic-com/storybook'),
    getAbsolutePath('@storybook/addon-vitest'),
    getAbsolutePath('@storybook/addon-a11y'),
    getAbsolutePath('@storybook/addon-docs'),
    getAbsolutePath('@storybook/addon-onboarding')
  ],
  framework: getAbsolutePath('@storybook/react-vite'),

  async viteFinal(config) {
    config.server = {
      ...config.server,
      fs: {
        allow: [
          join(__dirname, '../../..'), // Allow the whole monorepo root
        ],
      },
    };

    config.plugins = config.plugins || [];
    config.plugins.push(
      stylexPlugin.vite({ 
        dev: true,
        // Using the most flexible resolution for monorepos
        unstable_moduleResolution: { 
          type: 'haste', 
          rootDir: join(__dirname, '../../..') 
        } as any
      })
    );

    return config;
  },
};
export default config;