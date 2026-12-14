
const { test, expect } = require('@playwright/test');
const fs = require('fs');

test('TC-002 - Member pricing', async ({ page }) => {


    await page.goto(
        'http://localhost/CleanBook/CODE/index.php'
    );


    const data = await page.evaluate(() => {
        return window.__MOCBOOKS_FALLBACK__;
    });

    const book = data.books.find(b =>
        b.stock_quantity > 0 && b.member_price < b.price
    );

    const member = data.users.find(u =>
        u.role === 'customer' && u.is_member === true
    );

    expect(book).toBeDefined();
    expect(member).toBeDefined();

    const regularPrice =
        Number(book.price).toLocaleString('vi-VN') + 'đ';

    const memberPrice =
        Number(book.member_price).toLocaleString('vi-VN') + 'đ';

    fs.mkdirSync('evidence', { recursive: true });

   
    await page.locator('.role-pill').click();

    await page.locator(
        '[data-action="choose-role"][data-id="guest"]'
    ).click();

    await page.locator('.nav a[href="#catalog"]').click();

    await page.locator(
        `#catalog-books h3 a[href="#detail/${book.id}"]`
    ).click();

    await expect(page.locator('.detail-price'))
        .toHaveText(regularPrice);

    await page.screenshot({
        path: 'evidence/TC-002-guest.png',
        fullPage: true
    });

    
    await page.locator('.role-pill').click();

    await page.locator(
        `[data-action="choose-role"][data-id="${member.id}"]`
    ).click();

    await expect(page.locator('.role-text'))
        .toHaveText('Thành viên');

   
    await page.locator('.nav a[href="#catalog"]').click();

    await page.locator(
        `#catalog-books h3 a[href="#detail/${book.id}"]`
    ).click();

    await expect(page.locator('.detail-price'))
        .toHaveText(`${memberPrice} ${regularPrice}`);

    await expect(page.locator('.member-banner'))
        .toContainText('Bạn đang hưởng giá thành viên');

    await page.screenshot({
        path: 'evidence/TC-002-member.png',
        fullPage: true
    });

  
    await page.locator('#detail-qty').fill('1');

    await page.locator('[data-action="add-detail"]').click();

    await page.locator(
        '.header-actions [data-action="go-cart"]'
    ).click();


    await expect(page.locator('.cart-item-price'))
        .toHaveText(memberPrice);

    await expect(page.locator('.summary-total b'))
        .toHaveText(memberPrice);

    await page.screenshot({
        path: 'evidence/TC-002-cart.png',
        fullPage: true
    });

    console.log('Book: ' + book.title);
    console.log('Regular price: ' + regularPrice);
    console.log('Member price: ' + memberPrice);
    console.log('Discount: ' + (book.price - book.member_price) + ' VND');
});
