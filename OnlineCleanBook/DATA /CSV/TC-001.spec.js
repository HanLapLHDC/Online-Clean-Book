
const { test, expect } = require('@playwright/test');
const fs = require('fs');

test('TC-001 - Product browsing', async ({ page }) => {

  
    await page.goto(
        'http://localhost/CleanBook/CODE/index.php'
    );

  
    await page.locator('.role-pill').click();
    await page.locator(
        '[data-action="choose-role"][data-id="guest"]'
    ).click();

   
    await page.locator('.nav a[href="#catalog"]').click();


    const books = await page.evaluate(() => {
        return window.__MOCBOOKS_FALLBACK__?.books;
    });

    expect(Array.isArray(books)).toBe(true);
    expect(books.length).toBeGreaterThan(0);

    const cards = page.locator('#catalog-books .book-card');

    await expect(cards).toHaveCount(books.length);


    for (const book of books) {

        const card = cards.filter({
            has: page.locator(
                `h3 a[href="#detail/${book.id}"]`
            )
        });

        const price =
            Number(book.price).toLocaleString('vi-VN') + 'đ';

        const stock = Number(book.stock_quantity) === 0
            ? 'Hết hàng'
            : `Còn ${book.stock_quantity} cuốn`;

        await expect.soft(card.locator('h3'))
            .toHaveText(book.title);

        await expect.soft(card.locator('.price-strong'))
            .toHaveText(price);

        await expect.soft(card.locator('.stock-label'))
            .toHaveText(stock);

        console.log(`${book.title} | ${price} | ${stock}`);
    }

    
    fs.mkdirSync('evidence', { recursive: true });

    await page.screenshot({
        path: 'evidence/TC-001.png',
        fullPage: true
    });

   
    await cards.first().locator('h3 a').click();

    await expect(page.locator('.detail-content h1'))
        .toHaveText(books[0].title);

    await page.screenshot({
        path: 'evidence/TC-001-detail.png',
        fullPage: true
    });
});
