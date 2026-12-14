
const { test, expect } = require('@playwright/test');

test('TC03 - Kiem tra tai trang chu Moc Books', async ({ page }) => {

    // 1. Truy cap website
    const response = await page.goto(
        'http://localhost/CleanBook/CODE/index.php'
    );

    // 2. Kiem tra HTTP Status 200
    expect(response.status()).toBe(200);

    // 3. Kiem tra noi dung trang duoc hien thi
    await expect(page.locator('body')).toBeVisible();

    // 4. Luu anh bang chung
    await page.screenshot({
        path: 'evidence/TC03-homepage.png',
        fullPage: true
    });

});
