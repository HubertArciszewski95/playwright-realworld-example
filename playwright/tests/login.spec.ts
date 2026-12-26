import { expect, test } from "@playwright/test";

test('should redirect unauthenticated user to home page', async ({ page }) => {
    // TODO: Extract it to one place (Navigate method + enums?)
    await page.goto("#/settings");

    // TODO: Extract URL value one place (Navigate method + enums?)
    await expect(page).toHaveURL(`#/`);
});

test.describe('Login', () => {
    // let loginPage = new LoginPage();
    // let header = new Header();
    
    const wrongEmailFormat = [
        "plainaddress",      // Missing @ sign and domain
        "@domain.com",       // Missing username
        "email.domain.com",  // Missing @
        "email@domain",      // Missing top level domain (.com/.net/.org/etc)
    ];

    // test.beforeAll(() => {
    // This clean and seed DB.
    // Where I should run this?
    // cy.task("db:seed");
    // });


    test.beforeEach(() => {
        // loginPage.visit();
    });

    test('should display correct link to register page', async ({ page }) => {
        // cy.contains("Need an account?").should("be.visible").and('have.attr', 'href', '#/register');
    });

    test('should be able to login and logout', async ({ page }) => {
        // loginPage.typeEmail(user.email);
        // loginPage.typePassword(user.password);
        // loginPage.clickSignIn();

        // cy.step("Should redirect to Home page");
        // cy.location("hash").should("equal", "#/");

        // cy.step("User should be logged in");
        // header.elements.navItem().should("contain", user.username);

        // header.clickNavItem("Logout");

        // cy.step("User should be logged out");
        // cy.location("hash").should("equal", "#/");
        // header.elements.navItem().should("not.contain", user.username);
    });

    test('should display login form validation errors', async ({ page }) => {
        // loginPage.typeEmail("jonSnow@example.com");
        // loginPage.clearInput("email");
        // loginPage.blurInput("email");

        // cy.step("Should display validation error");
        // loginPage.elements.validationMessage("email").should("be.visible").and("have.text", "Email is required");

        // loginPage.typePassword("s3cret");
        // loginPage.clearInput("password");
        // loginPage.blurInput("password");

        // cy.step("Should display validation error");
        // loginPage.elements.validationMessage("password").should("be.visible").and("have.text", "Password is required");

        // loginPage.typePassword("abc");

        // cy.step("Should display validation error");
        // loginPage.elements.validationMessage("password").should("be.visible").and("have.text", "Password must have a minimum 4 characters");

        // wrongEmailFormat.forEach((email) => {
        //     loginPage.clearInput("email");
        //     loginPage.typeEmail(email);

        //     cy.step("Should display validation error");
        //     loginPage.elements.validationMessage("email").should("be.visible").and("have.text", "Incorrect email format");
        // });
    });

    test('should display error for not existing user', async ({ page }) => {
        // loginPage.typeEmail("notExisting@email.com");
        // loginPage.typePassword("invalidPassword");
        // loginPage.clickSignIn();

        // cy.step("Should display error message");
        // loginPage.elements.errorMessage().should("be.visible").and("have.text", "Email or password is invalid");
    });

    test('should display error for existing user when invalid password', async ({ page }) => {
        // loginPage.typeEmail(user.email);
        // loginPage.typePassword("invalidPassword");
        // loginPage.clickSignIn();

        // cy.step("Should display error message");
        // loginPage.elements.errorMessage().should("be.visible").and("have.text", "Email or password is invalid");
    });
});
