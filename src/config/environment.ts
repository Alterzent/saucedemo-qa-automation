import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

export interface EnvironmentConfig {
  baseUrl: string;
  headless: boolean;
  slowMo: number;
  timeout: number;
  retries: number;
  viewport: {
    width: number;
    height: number;
  };
  screenshots: {
    onFailure: boolean;
    path: string;
  };
  videos: {
    enabled: boolean;
    path: string;
  };
  jira: {
    baseUrl: string;
    email: string;
    apiToken: string;
    projectKey: string;
  };
}

export const config: EnvironmentConfig = {
  baseUrl: process.env.BASE_URL || 'https://www.saucedemo.com',
  headless: process.env.HEADLESS !== 'false',
  slowMo: parseInt(process.env.SLOW_MO || '0'),
  timeout: parseInt(process.env.TIMEOUT || '30000'),
  retries: parseInt(process.env.RETRIES || '1'),
  viewport: {
    width: parseInt(process.env.VIEWPORT_WIDTH || '1280'),
    height: parseInt(process.env.VIEWPORT_HEIGHT || '720')
  },
  screenshots: {
    onFailure: process.env.SCREENSHOTS_ON_FAILURE !== 'false',
    path: process.env.SCREENSHOTS_PATH || 'reports/screenshots'
  },
  videos: {
    enabled: process.env.RECORD_VIDEO === 'true',
    path: process.env.VIDEOS_PATH || 'reports/videos'
  },
  jira: {
    baseUrl: process.env.JIRA_BASE_URL || '',
    email: process.env.JIRA_EMAIL || '',
    apiToken: process.env.JIRA_API_TOKEN || '',
    projectKey: process.env.JIRA_PROJECT_KEY || 'SDQA'
  }
};

export const testUsers = {
  standard: {
    username: 'standard_user',
    password: 'secret_sauce',
    description: 'Standard user with full access'
  },
  locked: {
    username: 'locked_out_user',
    password: 'secret_sauce',
    description: 'Locked out user - cannot login'
  },
  problem: {
    username: 'problem_user',
    password: 'secret_sauce',
    description: 'User with UI glitches and issues'
  },
  performance: {
    username: 'performance_glitch_user',
    password: 'secret_sauce',
    description: 'User with slow performance'
  },
  error: {
    username: 'error_user',
    password: 'secret_sauce',
    description: 'User that triggers errors'
  },
  visual: {
    username: 'visual_user',
    password: 'secret_sauce',
    description: 'User with visual differences'
  }
};

export const products = {
  backpack: {
    name: 'Sauce Labs Backpack',
    price: 29.99,
    id: 'sauce-labs-backpack'
  },
  bikeLight: {
    name: 'Sauce Labs Bike Light',
    price: 9.99,
    id: 'sauce-labs-bike-light'
  },
  boltTshirt: {
    name: 'Sauce Labs Bolt T-Shirt',
    price: 15.99,
    id: 'sauce-labs-bolt-t-shirt'
  },
  fleeceJacket: {
    name: 'Sauce Labs Fleece Jacket',
    price: 49.99,
    id: 'sauce-labs-fleece-jacket'
  },
  onesie: {
    name: 'Sauce Labs Onesie',
    price: 7.99,
    id: 'sauce-labs-onesie'
  },
  redTshirt: {
    name: 'Test.allTheThings() T-Shirt (Red)',
    price: 15.99,
    id: 'test.allthethings()-t-shirt-(red)'
  }
};

export const routes = {
  login: '/',
  inventory: '/inventory.html',
  cart: '/cart.html',
  checkoutStepOne: '/checkout-step-one.html',
  checkoutStepTwo: '/checkout-step-two.html',
  checkoutComplete: '/checkout-complete.html',
  inventoryItem: (id: number) => `/inventory-item.html?id=${id}`
};
