const { Builder, By, Key, until } = require('selenium-webdriver');

async function basicSearch() {
    let driver = await new Builder().forBrowser('chrome').build();
    try {
        // Open w3schools HTML form example
        await driver.get('https://www.w3schools.com/html/html_forms.asp');

        // Find first name field, clear previous input and type first name
        let firstNameField = await driver.findElement(By.name('fname'));
        firstNameField.clear();
        firstNameField.sendKeys('Toomas');

        // Find last name field, clear previous input and type last name, then press enter to submit
        let lastNameField = await driver.findElement(By.name('lname'));
        lastNameField.clear();
        lastNameField.sendKeys('Elmet', Key.ENTER);

        // Print that form has been submitted
        console.log("Vorm on esitatud");
    } finally {
        // Close the browser
        await driver.quit();
    }
}

basicSearch();

