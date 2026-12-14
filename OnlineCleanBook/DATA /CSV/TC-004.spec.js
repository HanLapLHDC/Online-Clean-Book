
const { test, expect } = require('@playwright/test');
const fs = require('fs');

test('TC-004 - Guest checkout', async ({ page }) => {


    await page.goto(
        'http://localhost/CleanBook/CODE/index.php'
    );


    await page.locator('.role-pill').click();

    await page.locator(
        '[data-action="choose-role"][data-id="guest"]'
    ).click();


    const books = await page.evaluate(() => {
        return window.__MOCBOOKS_FALLBACK__.books;
    });

    const book = books.find(b => b.stock_quantity > 0);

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

    await expect(page.locator('.summary-total b'))
        .toHaveText(money(book.price));

    await page.screenshot({
        path: 'evidence/TC-004-cart.png',
        fullPage: true
    });


    await page.locator(
        '[data-action="go-checkout"]'
    ).click();

    await expect(page.locator('#checkout-form'))
        .toBeVisible();

  
    await page.locator(
        '#checkout-form button[type="submit"]'
    ).click();

    await expect(page.locator('#guest-name'))
        .toBeFocused();

    expect(await page.locator('#checkout-form')
        .evaluate(form => form.checkValidity()))
        .toBe(false);

    await page.screenshot({
        path: 'evidence/TC-004-validation.png',
        fullPage: true
    });


    await page.locator('#guest-name')
        .fill('Test Customer');

    await page.locator('#guest-phone')
        .fill('0900000000');

    await page.locator('#guest-email')
        .fill('tester@example.com');

    await page.locator('#guest-address')
        .fill('Test Address, Ho Chi Minh City');

    await expect(page.locator('.summary-total b'))
        .toHaveText(money(book.price));

    await page.screenshot({
        path: 'evidence/TC-004-checkout.png',
        fullPage: true
    });


    await page.locator(
        '#checkout-form button[type="submit"]'
    ).click();

    // Step 9: Verify order confirmation
    await expect(page.locator('.success-screen h1'))
        .toHaveText('Đã ghi nhận đơn hàng');

    await expect(page.locator('.receipt'))
        .toContainText('Khách vãng lai');

    await expect(page.locator('.receipt'))
        .toContainText('pending');

    await expect(page.locator('.receipt .summary-total b'))
        .toHaveText(money(book.price));

    const orderCode = await page.locator(
        '.receipt .summary-row b'
    ).first().innerText();

    expect(orderCode).toMatch(/^#\d+$/);

    await page.screenshot({
        path: 'evidence/TC-004-success.png',
        fullPage: true
    });

    // Step 10: Verify order data in localStorage
    const savedData = await page.evaluate(() => {
        return JSON.parse(localStorage.getItem(
            'mocbooks_storefront_db_v3'
        ));
    });

    const orderId = Number(orderCode.replace('#', ''));

    const order = savedData.orders.find(
        o => o.id === orderId
    );

    expect(order).toBeDefined();
    expect(order.user_id).toBeNull();
    expect(order.guest_name).toBe('Test Customer');
    expect(Number(order.total_amount))
        .toBe(Number(book.price));

    const item = savedData.order_items.find(
        i => i.order_id === orderId &&
             i.book_id === book.id
    );

    expect(item).toBeDefined();
    expect(item.quantity).toBe(1);
    expect(Number(item.unit_price))
        .toBe(Number(book.price));

    console.log('Book: ' + book.title);
    console.log('Order ID: ' + orderCode);
    console.log('Total: ' + money(book.price));
    console.log('Required field validation: PASS');
    console.log('Guest checkout: PASS');
    console.log('Local order data: PASS');
    console.log('Coupon: NOT VERIFIED');
    console.log('MySQL order persistence: NOT VERIFIED');
});
