# ONLINE CLEAN BOOK

## SOFTWARE TESTING REPORT

-   **Test scope:** TV-01 to TV-06
-   **Project:** Online Clean Book (Moc Books)
-   **Testing environment:** Windows / XAMPP (Apache + MySQL) / PHP /
    phpMyAdmin
-   **Database:** `bookstore_dev`
-   **Test date:** 25 November 2026
-   **Test scope:** Product browsing, guest cart and checkout, member
    pricing, and admin operations

## Report purpose

This report records the functional checks performed on the local Clean
Book prototype. It distinguishes visible browser behavior from
operations that have been confirmed to persist in MySQL. A successful
message or a change on the page is not, by itself, proof that data was
saved to the database.

**Overall assessment:** The storefront and several user-interface
interactions were exercised. However, database-backed checkout, real
authentication, and persistent administrative CRUD are not established
by the available test evidence. These areas are therefore reported as
**PARTIAL** rather than **PASS**.

------------------------------------------------------------------------

## 1. Project and Test Environment

The application was run locally through XAMPP. The project source was
placed under the XAMPP web root at `C:\xampp\htdocs\CleanBook\`, and the
website was opened at <http://localhost/CleanBook/>. The directory page
may appear first; selecting `index.php` opens the application.

The MySQL service conflict encountered during setup was related to the
Windows service `MySQL80` using the MySQL port. Stopping that service
allowed the XAMPP MySQL service to start. The development database
`bookstore_dev` was created in phpMyAdmin, and the project SQL files
`schema.sql` and `seed.sql` were imported.

Initial database verification showed six book records:

    No. Book title                    Author / note
  ----- ----------------------------- ---------------
      1 Nha Gia Kim (The Alchemist)   Paulo Coelho
      2 De Men Phieu Luu Ky           Seed data
      3 Tu Duy Nhanh Va Cham          Seed data
      4 Cha Giau Cha Ngheo            Seed data
      5 Nhap Mon Co So Du Lieu        Seed data
      6 Clean Code                    Seed data

**Note:** The database seed records confirm that the catalog data exists
in MySQL. The application also displayed the books and their cover
images in the browser.

## 2. Executive Summary

  -----------------------------------------------------------------------------
  Test ID           Feature area      Result            Summary
  ----------------- ----------------- ----------------- -----------------------
  TV-01             Product browsing  **PASS**\*        Catalog and book covers
                                                        displayed from the
                                                        local application.

  TV-02             Guest cart and    **PARTIAL**       Cart interactions and
                    checkout                            checkout screen worked;
                                                        MySQL order persistence
                                                        was not conclusively
                                                        verified.

  TV-03             Login and member  **PARTIAL**       Demo role/member-price
                    pricing                             behavior only; real
                                                        login and server-side
                                                        authorization are not
                                                        implemented.

  TV-04             Admin operations  **PARTIAL**       Admin
                                                        interface/client-side
                                                        changes can be
                                                        exercised; persistent
                                                        database CRUD and
                                                        authorization are not
                                                        verified.
  -----------------------------------------------------------------------------

\* **PASS** applies only to the catalog display and image-loading
behavior that was observed. Search, category filtering, and detailed
book-page behavior should be marked separately if they were not
individually exercised.

## 3. Detailed Test Results

### TV-01 --- Product Browsing

**Objective:** Verify that a visitor can open the storefront and view
the available book catalog.

**Actions performed:** - Opened the local website through XAMPP. -
Opened `index.php`. - Checked that the catalog showed six books and that
cover images appeared.

**Observed result:** The storefront loaded and displayed the seeded book
records with their covers.

**Assessment:** **PASS** for initial catalog display. This result does
not automatically confirm search, category filters, or every book-detail
interaction unless those actions were also tested independently.

### TV-02 --- Guest Cart and Checkout

**Objective:** Verify the guest shopping flow, including cart quantity
changes, item removal, total calculation, and checkout.

**Actions performed:** - Added books to the cart. - Increased and
decreased quantities. - Removed items. - Checked the displayed total. -
Proceeded through the checkout interface.

**Observed result:** The cart controls and checkout interface responded
as expected in the browser.

**Important limitation:** The project documentation describes cart and
order-preview state as browser `localStorage` data. A checkout success
message does not prove that a new record was inserted into the MySQL
`orders` and `order_items` tables. The SQL check was part of the test
process, but the final database result is not present in the evidence
available for this report.

**Assessment:** **PARTIAL.** Browser-side cart/checkout behavior was
exercised; persistent order creation in MySQL remains unconfirmed.

### TV-03 --- Login and Member Pricing

**Objective:** Check whether a customer can sign in and whether member
pricing is applied correctly.

**Actions / project behavior reviewed:** The application provides a demo
user/role selection and displays member-price information. The group has
not completed real login and registration functionality.

**Observed limitation:** Selecting a demo role is not equivalent to
authenticating a user. The project documentation identifies PHP session
authentication and server-side role enforcement as unfinished
integration work. A browser-side price change alone does not demonstrate
secure member-price enforcement.

**Assessment:** **PARTIAL.** Demo/member-price presentation can be
shown, but real authentication, session handling, and server-side
authorization are not verified as implemented.

### TV-04 --- Admin Operations

**Objective:** Check the administrative interface for catalog and order
management operations.

**Actions / project behavior reviewed:** The admin/demo interface was
available for interaction. The project documentation states that
administrative edits are currently reflected in browser-side state
rather than persisted through complete server-side database CRUD
operations.

**Observed limitation:** A visible change in the admin page does not
prove that a book, category, or order was permanently updated in MySQL.
Server-side authorization and database-persistent administrative
operations remain integration tasks.

**Assessment:** **PARTIAL.** The interface can be demonstrated, but
persistent database changes and secure admin authorization are not
confirmed.

## 4. Database Verification Reference

Use phpMyAdmin to select the `bookstore_dev` database, open the SQL tab,
execute the following statements, and inspect the returned rows. Run the
order queries after placing a fresh test order, and compare the newest
record with the test order just submitted.

### Check latest orders

``` sql
SELECT * FROM orders ORDER BY id DESC;
```

### Check order items

``` sql
SELECT * FROM order_items ORDER BY id DESC;
```

### Check catalog records

``` sql
SELECT * FROM books;
```

**Interpretation:** If no new order appears after checkout, or no
matching order-item rows are created, record the database-persistence
portion of TV-02 as **NOT PASSED / NOT IMPLEMENTED** and keep the
overall TV-02 result as **PARTIAL**. Existing seeded or older rows must
not be mistaken for the newly placed test order.

## 5. Known Project Limitations

Based on the project documentation and source behavior reviewed during
testing:

-   Cart, checkout previews, selected demo user, and some admin edits
    use browser `localStorage`.
-   Real customer authentication using PHP sessions is unfinished.
-   Server-side role authorization is unfinished.
-   Database-persistent order creation and stock transactions are
    unfinished integration tasks.
-   Admin CRUD persistence to MySQL is unfinished.
-   The QR payment panel is informational; it does not verify a bank
    transfer or automatically mark an order as paid.
-   The asynchronous event logging endpoint is a separate feature and
    does not mean that orders or catalog changes are being saved.

## 6. Conclusion and Recommended Next Steps

The local Clean Book prototype can be launched through XAMPP, reads the
seeded catalog data, and provides a working browser-side shopping
interface for the actions exercised. The testing results also identify
important differences between a user-interface prototype and a fully
integrated e-commerce system.

**Final test status:** TV-01 --- **PASS** for initial catalog display;
TV-02 --- **PARTIAL**; TV-03 --- **PARTIAL**; TV-04 --- **PARTIAL**.

Recommended follow-up work for the development team:

1.  Complete server-side checkout so a new order and its order items are
    inserted into MySQL in a single validated transaction.
2.  Implement real registration/login with PHP sessions and enforce
    customer/admin permissions on the server.
3.  Implement admin create, read, update, and delete operations through
    protected PHP endpoints and persist changes to MySQL.
4.  Add test evidence for search, category filtering, book details,
    responsive layouts, and successful/failed checkout cases.
5.  Retest each feature against the database and attach screenshots or
    query results to the repository.

## 7. Evidence and Reporting Notes

This document is a written test summary based on the actions and project
information available in the conversation. No screenshots or exported
phpMyAdmin result files were supplied for embedding. Therefore, it does
not claim that screenshot evidence is attached, and it does not certify
database persistence where a matching database result was not available.

**Suggested repository location:** `OnlineCleanBook/DATA /SAMPLE_DATA/`
(the repository folder name includes a space after `DATA`). Upload this
Markdown file together with any screenshots or SQL result captures
required by the group leader or lecturer.

------------------------------------------------------------------------

## Appendix A --- Testing Evidence

### Evidence 1. Database structure in phpMyAdmin

The screenshot shows the `bookstore_dev` database and its six tables:
`async_events`, `books`, `categories`, `orders`, `order_items`, and
`users`. The `books` table contains 6 rows; the screenshot also shows
row counts for the other tables.

**Source:** Screenshot supplied by the user. This is original project
evidence.

### Evidence 2. Website request observed in browser DevTools

The screenshot shows the Moc Books website with the browser Network
panel filtered to Fetch/XHR. A request named `async_api.php` returned
HTTP status `200`, indicating that this request received a successful
HTTP response during the captured session. This alone does not prove
that every application feature or database operation works correctly.

**Source:** Screenshot supplied by the user. This is original project
evidence.

------------------------------------------------------------------------

**End of Report**
