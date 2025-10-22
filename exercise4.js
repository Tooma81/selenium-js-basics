const { Builder, By, Key, until } = require('selenium-webdriver');
const fs = require('fs');

async function searchScreenshot() {
    let driver = await new Builder().forBrowser('chrome').build();
    try {
        // Open DuckDuckGo
        await driver.get('https://www.duckduckgo.com');

        // Type 'WebDriver' into the search box and press Enter
        await driver.findElement(By.name('q')).sendKeys('Selenium WebDriver', Key.ENTER);

        // Get all result and print the titles of the first 3
        let results = await driver.wait(
            until.elementsLocated(By.css('h2 a')), 
            10000
        );
        for (let i = 0; i < 3; i++) {
            console.log(await results[i].getText())
        }
        
        const screenshot = await driver.takeScreenshot();

        // Save it as a PNG file
        fs.writeFileSync('screenshot.png', screenshot, 'base64');
        console.log('Screenshot saved as screenshot.png');
    } finally {
        // Close the browser
        await driver.quit();
    }
}

searchScreenshot();
