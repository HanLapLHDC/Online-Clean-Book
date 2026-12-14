
const { test, expect } = require('@playwright/test');
const fs = require('fs');

test('TC-005 - Administrator', async ({ page }) => {


    await page.goto(
        'http://localhost/CleanBook/CODE/index.php'
    );

  
    const data = await page.evaluate(() => {
        return window.__MOCBOOKS_FALLBACK__;
    });

    const admin = data.users.find(u => u.role === 'admin');

    const order = data.orders.find(
        o => o.status === 'pending'
    );

    expect(admin).toBeDefined();
    expect(order).toBeDefined();

    fs.mkdirSync('evidence', { recursive: true });

   
    await page.locator('.role-pill').click();

    await page.locator(
        `[data-action="choose-role"][data-id="${admin.id}"]`
    ).click();

    await expect(page.locator('.role-text'))
    .toHaveText('Quản trị viên');

    
    await page.locator(
        '.nav [data-action="go-admin"]'
    ).click();

    await expect(page.locator('.admin-main'))
        .toBeVisible();

    await page.screenshot({
        path: 'evidence/TC-005-admin.png',
        fullPage: true
    });


    await page.locator(
    '.admin-tabs [data-action="admin-tab"][data-tab="orders"]'
    ).click();

    await expect(page.locator('.admin-title h1'))
    .toHaveText('Quản lý đơn hàng');

    const orderButton = page.locator(
        `[data-action="order-detail"][data-id="${order.id}"]`
    );

    await orderButton.click();

    await expect(page.locator('#order-status'))
        .toHaveValue('pending');

    await page.screenshot({
        path: 'evidence/TC-005-before.png',
        fullPage: true
    });

   
    await page.locator('#order-status')
        .selectOption('completed');

    await expect(page.locator('#order-status'))
        .toHaveValue('completed');

    await page.screenshot({
        path: 'evidence/TC-005-update.png',
        fullPage: true
    });

  
    await page.locator(
        '.modal button.btn[data-action="close-modal"]'
    ).click();

    const orderRow = page.locator('tr').filter({
        has: orderButton
    });

    await expect(orderRow.locator('.tag'))
    .toHaveText('Hoàn tất');

   
    await page.reload();

    await page.locator(
        '.admin-tabs [data-action="admin-tab"][data-tab="orders"]'
    ).click();

    await expect(orderRow.locator('.tag'))
    .toHaveText('Hoàn tất');

    await page.screenshot({
        path: 'evidence/TC-005-reload.png',
        fullPage: true
    });

  
    const savedData = await page.evaluate(() => {
        return JSON.parse(localStorage.getItem(
            'mocbooks_storefront_db_v3'
        ));
    });

    const updatedOrder = savedData.orders.find(
        o => o.id === order.id
    );

    expect(updatedOrder.status).toBe('completed');

    console.log('Order ID: #' + order.id);
    console.log('Previous status: pending');
    console.log('Updated status: completed');
    console.log('Admin status update: PASS');
    console.log('Reload verification: PASS');
    console.log('LocalStorage persistence: PASS');
    console.log('Customer order view: NOT VERIFIED');
    console.log('MySQL persistence: NOT VERIFIED');
    console.log('Secure authentication: NOT VERIFIED');
});

