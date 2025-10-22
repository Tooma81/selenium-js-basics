const { Builder, By, Key, until } = require('selenium-webdriver');
const fs = require('fs');

async function ECommerce() {
    let driver = await new Builder().forBrowser('chrome').build();
    try {
        // Open DemoBlaze
        await driver.get('https://www.demoblaze.com/');

        // Get first product of starting category
        const oldProduct = await driver.wait(
            until.elementLocated(By.css('.hrefch')),
            10000
        );

        // Find the button for laptop category
        let laptopCategory = await driver.wait(
            until.elementLocated(By.css("a[onclick=\"byCat('notebook')\"]")),
            10000
        );

        // Click and navigate to category
        await laptopCategory.click();
        
        // Make sure the products from the first category have dissappeared before continuing
        await driver.wait(until.stalenessOf(oldProduct), 10000);

        // Wait for new products to appear
        await driver.wait(until.elementLocated(By.css('.hrefch')), 10000);

        // Get all result and print the titles of the first 5
        let results = await driver.wait(
            until.elementsLocated(By.css('.hrefch')), 
            10000
        );

        for (let i = 0; i < 5; i++) {
            console.log(await results[i].getText())
        }

        // take screenshot of products page
        const screenshot = await driver.takeScreenshot();
        
        // Save it as a PNG file
        fs.writeFileSync('screenshot.png', screenshot, 'base64');
        console.log('Screenshot saved as screenshot.png');
    } finally {
        // Close the browser
        await driver.quit();
    }
}

ECommerce();


