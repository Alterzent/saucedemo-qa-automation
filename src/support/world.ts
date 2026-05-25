import { setWorldConstructor, World, IWorldOptions } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page, chromium, firefox, webkit } from 'playwright';
import { config, testUsers, products } from '../config/environment';
import { LoginPage, InventoryPage, CartPage, CheckoutPage } from '../pages';

/**
 * Custom World for Cucumber Tests
 * Contains shared state and page objects for each scenario
 */
export interface ICustomWorld extends World {
  // Browser instances
  browser?: Browser;
  context?: BrowserContext;
  page?: Page;
  
  // Page Objects
  loginPage?: LoginPage;
  inventoryPage?: InventoryPage;
  cartPage?: CartPage;
  checkoutPage?: CheckoutPage;
  
  // Test data
  testData: {
    currentUser?: typeof testUsers.standard;
    selectedProducts: string[];
    checkoutInfo?: {
      firstName: string;
      lastName: string;
      postalCode: string;
    };
  };
  
  // Configuration
  config: typeof config;
  testUsers: typeof testUsers;
  products: typeof products;

  // Methods
  initBrowser(browserName?: string): Promise<void>;
  takeScreenshotOnFailure(scenarioName: string): Promise<Buffer | null>;
  cleanup(): Promise<void>;
  resetTestData(): void;
}

export class CustomWorld extends World implements ICustomWorld {
  browser?: Browser;
  context?: BrowserContext;
  page?: Page;
  
  loginPage?: LoginPage;
  inventoryPage?: InventoryPage;
  cartPage?: CartPage;
  checkoutPage?: CheckoutPage;
  
  testData: ICustomWorld['testData'] = {
    selectedProducts: []
  };
  
  config = config;
  testUsers = testUsers;
  products = products;

  constructor(options: IWorldOptions) {
    super(options);
  }

  /**
   * Initialize browser and page
   */
  async initBrowser(browserName: string = 'chromium'): Promise<void> {
    const launchOptions = {
      headless: this.config.headless,
      slowMo: this.config.slowMo
    };

    switch (browserName) {
      case 'firefox':
        this.browser = await firefox.launch(launchOptions);
        break;
      case 'webkit':
        this.browser = await webkit.launch(launchOptions);
        break;
      default:
        this.browser = await chromium.launch(launchOptions);
    }

    this.context = await this.browser.newContext({
      viewport: this.config.viewport,
      recordVideo: this.config.videos.enabled 
        ? { dir: this.config.videos.path } 
        : undefined
    });

    this.page = await this.context.newPage();
    this.initPageObjects();
  }

  /**
   * Initialize all page objects
   */
  private initPageObjects(): void {
    if (!this.page) throw new Error('Page not initialized');
    
    this.loginPage = new LoginPage(this.page);
    this.inventoryPage = new InventoryPage(this.page);
    this.cartPage = new CartPage(this.page);
    this.checkoutPage = new CheckoutPage(this.page);
  }

  /**
   * Take screenshot on failure
   */
  async takeScreenshotOnFailure(scenarioName: string): Promise<Buffer | null> {
    if (this.page && this.config.screenshots.onFailure) {
      const sanitizedName = scenarioName.replace(/[^a-zA-Z0-9]/g, '_');
      return await this.page.screenshot({
        path: `${this.config.screenshots.path}/${sanitizedName}_${Date.now()}.png`,
        fullPage: true
      });
    }
    return null;
  }

  /**
   * Clean up browser resources
   */
  async cleanup(): Promise<void> {
    if (this.context) {
      await this.context.close();
    }
    if (this.browser) {
      await this.browser.close();
    }
  }

  /**
   * Reset test data for next scenario
   */
  resetTestData(): void {
    this.testData = {
      selectedProducts: []
    };
  }
}

setWorldConstructor(CustomWorld);
