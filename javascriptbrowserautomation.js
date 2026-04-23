const puppeteer = require("puppeteer");

async function autoFillForms(url, formData) {
  const browser = await puppeteer.launch({ headless: false });
  const page = await browser.newPage();
  
  await page.goto(url, { waitUntil: "networkidle2" });

  // Fill form fields automatically
  for (const [selector, value] of Object.entries(formData)) {
    await page.waitForSelector(selector);
    await page.type(selector, value, { delay: 50 });
  }

  // Take screenshot as proof of completion
  await page.screenshot({ path: "completed_form.png" });
  await browser.close();
  
  console.log("✅ Form filled and screenshot saved!");
}

// Example usage
autoFillForms("https://example.com/form", {
  "#name": "John Doe",
  "#email": "john@email.com",
  "#message": "Hello World"
});