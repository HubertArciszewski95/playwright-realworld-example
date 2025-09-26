import { test, expect } from "@playwright/test"
import { faker } from '@faker-js/faker';
import { RegisterPage } from "../page-object/register-page";

test.describe('Authentication', () => {
    let registerPage: RegisterPage;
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

    test.beforeEach(async ({ page }) => {
        registerPage = new RegisterPage(page);
    });

    test('should redirect unauthenticated user to home page', async ({ page }) => {
        // TODO: Extract it to one place (Navigate method + enums?)
        await page.goto("#/settings");

        // TODO: Extract URL value one place (Navigate method + enums?)
        await expect(page).toHaveURL(`#/`);
    });

    test.describe('Register', () => {

        test.beforeEach(async () => {
            await registerPage.visit();

            // TODO: What navigation approach to use?
            // await registerPage.visit();
            // await visit(PageEnum.Register);
        });

        test('should display correct link to login page', async ({ page }) => {
            // TODO: Extract URL value to one place
            await expect(page.getByRole('link', { name: 'Sign in to your account' })).toHaveAttribute('href', '#/login');
        });

        test('should redirect to home page after registering, as logged in', async ({ page }) => {
            // const registerPage = new RegisterPage(page);

            const username = faker.internet.userName();
            const email = `${username}@example.com`;
            const password = "testPassword";

            await registerPage.typeUsername(username);
            await expect(registerPage.elements.usernameInput()).toHaveValue(username);
            // registerPage.typeEmail(email);
            // registerPage.typePassword(password);
            // registerPage.clickSignUp();

            test.step("Redirected to Home page", async () => {
                // await expect(page).toHaveURL(`#/`);
            });

            test.step("User was logged in", async () => {
                // header.elements.navItems().filter(":visible").should("contain", username);
            });

        });

        test('should display register form validation errors', async ({ page }) => {
            // registerPage.typeUsername("Jon Snow");
            // registerPage.clearInput("username");
            // registerPage.blurInput("username");

            // cy.step("Should display validation error");
            // registerPage.elements.validationMessage("username").should("be.visible").and("have.text", "Username is required");

            // registerPage.typeEmail("JonSnow@example.com");
            // registerPage.clearInput("email");
            // registerPage.blurInput("email");

            // cy.step("Should display validation error");
            // registerPage.elements.validationMessage("email").should("be.visible").and("have.text", "Email is required");

            // registerPage.typePassword("s3cret");
            // registerPage.clearInput("password");
            // registerPage.blurInput("password");

            // cy.step("Should display validation error");
            // registerPage.elements.validationMessage("password").should("be.visible").and("have.text", "Password is required");

            // registerPage.typePassword('abc');

            // cy.step("Should display validation error");
            // registerPage.elements.validationMessage("password").should("be.visible").and("have.text", "Password must have a minimum 4 characters");

            // wrongEmailFormat.forEach((email) => {
            //     registerPage.clearInput("email");
            //     registerPage.typeEmail(email);

            //     cy.step("Should display validation error");
            //     registerPage.elements.validationMessage("email").should("be.visible").and("have.text", "Incorrect email format");
            // });
        });

        test('should display error for taken username', async ({ page }) => {
            // registerPage.typeUsername(user.username);
            // registerPage.typeEmail("notExist@example.com");
            // registerPage.typePassword("s3cret");
            // registerPage.clickSignUp();

            // cy.step("Should display error message");
            // registerPage.elements.errorMessage().should("be.visible").and("have.text", "Username has already been taken");
        });

        test('should display error for taken email', async ({ page }) => {
            // registerPage.typeUsername("notExist");
            // registerPage.typeEmail(user.email);
            // registerPage.typePassword("s3cret");
            // registerPage.clickSignUp();

            // cy.step("Should display error message");
            // registerPage.elements.errorMessage().should("be.visible").and("have.text", "Email has already been taken");
        });
    });

    test.describe('Login', () => {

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
});