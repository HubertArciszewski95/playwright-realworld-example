import { faker } from "@faker-js/faker";
import { expect, test } from "@playwright/test";
import { recordRequests } from "../helpers/record-requests";
import { NavBar } from "../page-object/components/nav-bar";
import { RegisterPage } from "../page-object/register-page";

test.describe("Register", () => {
    let registerPage: RegisterPage;
    let navBar: NavBar;

    const wrongEmailFormat = [
        "plainaddress", // Missing @ sign and domain
        "@domain.com", // Missing username
        "email.domain.com", // Missing @
        "email@domain", // Missing top level domain (.com/.net/.org/etc)
    ];

    test.beforeEach(async ({ page }) => {
        registerPage = new RegisterPage(page);
        navBar = new NavBar(page);

        await registerPage.visit();

        // TODO: What navigation approach to use?
        // await registerPage.visit();
        // await visit(PageEnum.Register);
    });

    test("should navigate to the login page when clicking the sign-in link", async ({ page }) => {
        await registerPage.clickSignInLink();

        await test.step("Redirected to the login page", async () => {
            // TODO: Move links to one place
            await expect(page).toHaveURL("/#/login");
        });
    });

    test("should register a new user", async ({ page }) => {
        const username = faker.internet.userName();
        const email = `${username}@example.com`;
        const password = "testPassword";

        await registerPage.fillForm({ username, email, password });
        await registerPage.clickSignUp();

        // TODO: Implement the same approach to logs as I have in Cypress?
        await test.step("✔️ Redirected to Home page", async () => {
            await expect(page).toHaveURL(`/#/`);
        });

        const signedInUsername = navBar.elements.usernameItem(username);

        await test.step("✔️ User was logged in", async () => {
            await expect(signedInUsername).toBeVisible();
        });

        await page.reload();

        await test.step("✔️ Stays signed in after reload", async () => {
            await expect(signedInUsername).toBeVisible();
        });
    });

    test("should display required field errors when submitting an empty form", async ({ page }) => {
        // TODO: Learn more about fixtures and revisit implementation
        const signupRequest = recordRequests(page, { method: "POST", pathname: "/api/users" });

        await registerPage.clickSignUp();

        await test.step("Display required validation errors", async () => {
            await expect(registerPage.elements.validationMessage("username")).toBeVisible();
            await expect(registerPage.elements.validationMessage("username")).toHaveText("Username is required");

            await expect(registerPage.elements.validationMessage("email")).toBeVisible();
            await expect(registerPage.elements.validationMessage("email")).toHaveText("Email is required");

            await expect(registerPage.elements.validationMessage("password")).toBeVisible();
            await expect(registerPage.elements.validationMessage("password")).toHaveText("Password is required");
        });

        await test.step("Signup request was not sent", () => {
            expect(signupRequest).toHaveLength(0);
        });
    });

    test("should display register form validation errors", async () => {
        await registerPage.typeUsername("Jon Snow");
        await registerPage.clearInput("username");
        await registerPage.blurInput("username");

        await test.step("Display username required validation error", async () => {
            await expect(registerPage.elements.validationMessage("username")).toBeVisible();
            await expect(registerPage.elements.validationMessage("username")).toHaveText("Username is required");
        });

        await registerPage.typeEmail("JonSnow@example.com");
        await registerPage.clearInput("email");
        await registerPage.blurInput("email");

        await test.step("Display email required validation error", async () => {
            await expect(registerPage.elements.validationMessage("email")).toBeVisible();
            await expect(registerPage.elements.validationMessage("email")).toHaveText("Email is required");
        });

        await registerPage.typePassword("s3cret");
        await registerPage.clearInput("password");
        await registerPage.blurInput("password");

        await test.step("Display password required validation error", async () => {
            await expect(registerPage.elements.validationMessage("password")).toBeVisible();
            await expect(registerPage.elements.validationMessage("password")).toHaveText("Password is required");
        });

        await registerPage.typePassword("abc");

        await test.step("Display password length validation error", async () => {
            await expect(registerPage.elements.validationMessage("password")).toBeVisible();
            await expect(registerPage.elements.validationMessage("password")).toHaveText(
                "Password must have a minimum 4 characters",
            );
        });

        for (const email of wrongEmailFormat) {
            await registerPage.clearInput("email");
            await registerPage.typeEmail(email);

            await test.step(`Display email format validation error for "${email}"`, async () => {
                await expect(registerPage.elements.validationMessage("email")).toBeVisible();
                await expect(registerPage.elements.validationMessage("email")).toHaveText("Incorrect email format");
            });
        }
    });

    test.fixme("should display error for taken username", async ({ page }) => {
        // registerPage.typeUsername(user.username);
        // registerPage.typeEmail("notExist@example.com");
        // registerPage.typePassword("s3cret");
        // registerPage.clickSignUp();
        // cy.step("Should display error message");
        // registerPage.elements.errorMessage().should("be.visible").and("have.text", "Username has already been taken");
    });

    test.fixme("should display error for taken email", async ({ page }) => {
        // registerPage.typeUsername("notExist");
        // registerPage.typeEmail(user.email);
        // registerPage.typePassword("s3cret");
        // registerPage.clickSignUp();
        // cy.step("Should display error message");
        // registerPage.elements.errorMessage().should("be.visible").and("have.text", "Email has already been taken");
    });
});
