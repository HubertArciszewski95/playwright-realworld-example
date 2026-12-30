import { faker } from "@faker-js/faker";
import { expect, test } from "@playwright/test";
import { NavBarComponent } from "../page-object/components/nav-bar-component";
import { RegisterPage } from "../page-object/register-page";
import { recordRequests } from "../support/helpers/record-requests";
import * as user1 from "../support/test-data/users/user1.json";

test.describe("Register", () => {
    let registerPage: RegisterPage;
    let navBar: NavBarComponent;

    test.beforeEach(async ({ page }) => {
        registerPage = new RegisterPage(page);
        navBar = new NavBarComponent(page);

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
        const email = `${username}${faker.number.int(1000)}@example.com`;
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

        // TODO: Additionally need to assert if GET /api/users returns 200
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

    test("should block signup when the email format is invalid", async ({ page }) => {
        const signupRequest = recordRequests(page, { method: "POST", pathname: "/api/users" });

        await registerPage.fillForm({
            username: "JonSnow",
            email: "JonSnow@example", // Missing top level domain (.com/.net/.org/etc)
            password: "testPassword",
        });

        await registerPage.clickSignUp();

        await test.step("Display email format validation error", async () => {
            await expect(registerPage.elements.validationMessage("email")).toBeVisible();
            await expect(registerPage.elements.validationMessage("email")).toHaveText("Incorrect email format");
        });

        await test.step("Signup request was not sent", () => {
            expect(signupRequest).toHaveLength(0);
        });
    });

    test("should block signup when the password is too short", async ({ page }) => {
        const signupRequest = recordRequests(page, { method: "POST", pathname: "/api/users" });

        await registerPage.fillForm({
            username: "JonSnow",
            email: "JonSnow@example.com",
            password: "abc",
        });

        await registerPage.clickSignUp();

        await test.step("Display password length validation error", async () => {
            await expect(registerPage.elements.validationMessage("password")).toBeVisible();
            await expect(registerPage.elements.validationMessage("password")).toHaveText(
                "Password must have a minimum 4 characters",
            );
        });

        await test.step("Signup request was not sent", () => {
            expect(signupRequest).toHaveLength(0);
        });
    });

    test("should display error for taken username", async ({ page }) => {
        const takenUsername = user1.username;

        await registerPage.fillForm({
            username: takenUsername,
            email: `notExist${faker.number.int(1000)}@example.com`,
            password: "testPassword",
        });

        await registerPage.clickSignUp();

        await test.step("Registration is rejected because the username is taken", async () => {
            await expect(registerPage.elements.errorMessage()).toBeVisible();
            await expect(registerPage.elements.errorMessage()).toHaveText("Username has already been taken");

            await expect(page).toHaveURL("/#/register");
        });
    });

    test("should display error for taken email", async ({ page }) => {
        const takenEmail = user1.email;

        await registerPage.fillForm({
            username: `notExist${faker.number.int(1000)}`,
            email: takenEmail,
            password: "testPassword",
        });

        await registerPage.clickSignUp();

        await test.step("Registration is rejected because the email is taken", async () => {
            await expect(registerPage.elements.errorMessage()).toBeVisible();
            await expect(registerPage.elements.errorMessage()).toHaveText("Email has already been taken");

            await expect(page).toHaveURL("/#/register");
        });
    });
});
