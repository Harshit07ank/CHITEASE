const puppeteer = require('puppeteer');

(async () => {
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    
    page.on('console', msg => console.log('CONSOLE:', msg.text()));
    page.on('pageerror', err => console.error('PAGE ERROR:', err.toString()));
    
    try {
        await page.goto('http://localhost:5177/member/dashboard', { waitUntil: 'networkidle0' });
        await page.screenshot({ path: 'H:/CHT/member_dashboard_test.png' });
        console.log("Screenshot taken.");
    } catch (e) {
        console.error("Navigation Error:", e.toString());
    } finally {
        await browser.close();
    }
})();
