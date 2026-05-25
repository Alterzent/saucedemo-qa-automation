import { Before, After, BeforeAll, AfterAll, Status, BeforeStep, AfterStep } from '@cucumber/cucumber';
import { ICustomWorld } from './world';

// Store browser instance for parallel execution
let browserInstance: any = null;

/**
 * Before All - Global setup
 */
BeforeAll(async function() {
  console.log('\n🚀 Starting Test Execution...\n');
});

/**
 * Before Each Scenario - Setup browser and page
 */
Before(async function(this: ICustomWorld) {
  await this.initBrowser();
});

/**
 * Before Scenario with @smoke tag
 */
Before({ tags: '@smoke' }, async function(this: ICustomWorld) {
  console.log('   🔥 Running Smoke Test');
});

/**
 * Before Scenario with @regression tag
 */
Before({ tags: '@regression' }, async function(this: ICustomWorld) {
  console.log('   📋 Running Regression Test');
});

/**
 * Before Scenario with @sprint-1 tag
 */
Before({ tags: '@sprint-1' }, async function(this: ICustomWorld) {
  console.log('   🏃 Running Sprint 1 Test');
});

/**
 * Before Scenario with @wip tag - Skip
 */
Before({ tags: '@wip' }, async function(this: ICustomWorld) {
  console.log('   ⚠️ Work In Progress - Scenario marked as WIP');
  return 'skipped';
});

/**
 * Before Scenario with @skip tag - Skip
 */
Before({ tags: '@skip' }, async function(this: ICustomWorld) {
  return 'skipped';
});

/**
 * Before Each Step - Logging
 */
BeforeStep(async function(this: ICustomWorld, { pickleStep }) {
  // Log step execution (can be disabled in production)
  if (process.env.DEBUG === 'true') {
    console.log(`      ▶ ${pickleStep.text}`);
  }
});

/**
 * After Each Step - Handle step failures
 */
AfterStep(async function(this: ICustomWorld, { result, pickleStep }) {
  if (result.status === Status.FAILED) {
    console.log(`      ✗ Step Failed: ${pickleStep.text}`);
  }
});

/**
 * After Each Scenario - Cleanup and screenshots
 */
After(async function(this: ICustomWorld, scenario) {
  // Take screenshot on failure
  if (scenario.result?.status === Status.FAILED) {
    const screenshot = await this.takeScreenshotOnFailure(scenario.pickle.name);
    if (screenshot) {
      await this.attach(screenshot, 'image/png');
    }
  }

  // Reset test data
  this.resetTestData();

  // Cleanup browser
  await this.cleanup();
});

/**
 * After Scenario with @cart tag - Ensure cart cleanup
 */
After({ tags: '@cart' }, async function(this: ICustomWorld) {
  // Cart cleanup logic if needed
});

/**
 * After Scenario with @checkout tag - Reset state
 */
After({ tags: '@checkout' }, async function(this: ICustomWorld) {
  // Reset app state after checkout tests
});

/**
 * After All - Global teardown
 */
AfterAll(async function() {
  console.log('\n✅ Test Execution Completed\n');
});
