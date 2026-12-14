
const { test, expect } = require('@playwright/test');
const fs = require('fs');

test('TC-003 - Shopping cart', async ({ page }) => {

  
    await page.goto(
        'http://localhost/CleanBook/CODE/index.php'
    );

    await page.locator('.role-pill').click();

    await page.locator(
        '[data-action="choose-role"][data-id="guest"]'
    ).click();

    // Step 3: Get available book
    const books = await page.evaluate(() => {
        return window.__MOCBOOKS_FALLBACK__.books;
    });

    const book = books.find(b => b.stock_quantity >= 2);

    expect(book).toBeDefined();

    const money = value =>
        Number(value).toLocaleString('vi-VN') + 'đ';

    fs.mkdirSync('evidence', { recursive: true });

    
    await page.locator('.nav a[href="#catalog"]').click();

    await page.locator(
        `#catalog-books [data-action="add-cart"][data-id="${book.id}"]`
    ).click();

    await page.locator(
        '.header-actions [data-action="go-cart"]'
    ).click();

    await expect(page.locator('.cart-item'))
        .toHaveCount(1);

    await expect(page.locator('.cart-item h3'))
        .toHaveText(book.title);

    await expect(page.locator('.stepper span'))
        .toHaveText('1');

    await expect(page.locator('.summary-total b'))
        .toHaveText(money(book.price));

    await page.screenshot({
        path: 'evidence/TC-003-add.png',
        fullPage: true
    });

  
    await page.locator('[data-action="cart-plus"]').click();

    await expect(page.locator('.stepper span'))
        .toHaveText('2');

    await expect(page.locator('.summary-total b'))
        .toHaveText(money(book.price * 2));

    await page.screenshot({
        path: 'evidence/TC-003-increase.png',
        fullPage: true
    });

    
    await page.locator('[data-action="cart-minus"]').click();

    await expect(page.locator('.stepper span'))
        .toHaveText('1');

    await expect(page.locator('.summary-total b'))
        .toHaveText(money(book.price));

    await page.screenshot({
        path: 'evidence/TC-003-decrease.png',
        fullPage: true
    });


    await page.locator('.cart-item h3 a').click();

    await page.locator('#detail-qty')
        .fill(String(book.stock_quantity));

    await page.locator('[data-action="add-detail"]').click();

    await expect(page.locator('#toast'))
        .toContainText('Số lượng vượt quá tồn kho');

    await page.screenshot({
        path: 'evidence/TC-003-stock.png',
        fullPage: true
    });

    await page.locator(
        '.header-actions [data-action="go-cart"]'
    ).click();

    await expect(page.locator('.stepper span'))
        .toHaveText('1');

    await expect(page.locator('.summary-total b'))
        .toHaveText(money(book.price));


    await page.locator('[data-action="cart-remove"]').click();

    await expect(page.locator('.cart-item'))
        .toHaveCount(0);

    await expect(page.locator('.empty-state'))
        .toContainText('Giỏ hàng đang trống');

    await page.screenshot({
        path: 'evidence/TC-003-remove.png',
        fullPage: true
    });

    console.log('Book: ' + book.title);
    console.log('Unit price: ' + money(book.price));
    console.log('Quantity increase: PASS');
    console.log('Quantity decrease: PASS');
    console.log('Stock validation: PASS');
    console.log('Remove product: PASS');
});
