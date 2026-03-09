// @ts-check
import defineConfig from '@playwright/test';
import devices from '@playwright/test';
import { trace } from 'console';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({

  testDir: './tests',
  timeout: 100000,
  expect: {
    timeout: 30000
  },
  reporter: 'html',
  //globalSetup: require.resolve('./tests/GlobalSetup.spec.js'),

  use: {

    browserName: 'chromium',
    headless: process.env.CI ? true : false,  // headless only in CI
    screenshots: 'only-on-failure',
    trace: 'on',
    //storageState: 'storageState.json',
  
    },

  //  projects: [
  //    {
  //      name: 'User 1',
  //       use: { storageState: 'storageState-user1.json',
  //       browserName: 'chromium',
  //       headless: false, 
  //       screenshots: 'only-on-failure',
  //       trace: 'on',
  //       },
  //    },
    
  //    {
  //      name: 'User 2',
  //      use: { storageState: 'storageState-user2.json',
  //      browserName: 'chromium',
  //      headless: false, 
  //      screenshots: 'only-on-failure',
  //      trace: 'on',
  //      },
  //    },
  //    //Add more users as needed
  //  ]  
  });
  
  module.exports = config;