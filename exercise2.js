const { Builder, By, Key, until } = require('selenium-webdriver');

async function basicSearch() {
    let driver = await new Builder().forBrowser('chrome').build();
    try {
        // Open Wikipedia page for Selenium
        await driver.get('https://en.wikipedia.org/wiki/Selenium_%28software%29');

        // Get page title and print it in the console
        console.log(await driver.getTitle());
    } finally {
        // Close the browser
        await driver.quit();
    }
}

basicSearch();
