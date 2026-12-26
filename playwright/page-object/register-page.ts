import { test, type Page } from "@playwright/test";

type InputName = "username" | "email" | "password";

interface RegistrationFormData {
    username: string;
    email: string;
    password: string;
}

export class RegisterPage {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    elements = {
        signInLink: () => this.page.getByRole("link", { name: "Sign in to your account", exact: true }),
        usernameInput: () => this.page.getByTestId("username-input"),
        emailInput: () => this.page.getByTestId("email-input"),
        passwordInput: () => this.page.getByTestId("password-input"),
        signUpButton: () => this.page.getByTestId("signup-btn"),
        validationMessage: (inputName: InputName) => this.page.getByTestId(`${inputName}-validation-msg`),
        // errorMessage: () => commonElements.errorMessage(),
    };

    async visit() {
        await test.step("Visit 'Register' page", async () => {
            await this.page.goto("#/register");
        });
    }

    async clickSignInLink() {
        await test.step('Click "Sign in to your account"', async () => {
            await this.elements.signInLink().click();
        });
    }

    async fillForm({ username, email, password }: RegistrationFormData) {
        await test.step("Fill registration form", async () => {
            await this.typeUsername(username);
            await this.typeEmail(email);
            await this.typePassword(password);
        });
    }

    async typeUsername(username: string) {
        await test.step(`Type username - ${username}`, async () => {
            await this.elements.usernameInput().fill(username);
        });
    }

    async typeEmail(email: string) {
        await test.step(`Type email - ${email}`, async () => {
            await this.elements.emailInput().fill(email);
        });
    }

    async typePassword(password: string) {
        await test.step("Type password", async () => {
            await this.elements.passwordInput().fill(password);
        });
    }

    async clickSignUp() {
        // cy.intercept("POST", `${Cypress.env("API_URL")}/users`).as("signup");

        await test.step("Click Sign Up button", async () => {
            await this.elements.signUpButton().click();
            // cy.wait("@signup");
        });
    }

    async clearInput(inputName: InputName) {
        const input = this.getInput(inputName);

        await test.step(`Clear "${inputName}" input`, async () => {
            await input.clear();
        });
    }

    async blurInput(inputName: InputName) {
        const input = this.getInput(inputName);

        await test.step(`Blur "${inputName}" input`, async () => {
            await input.blur();
        });
    }

    private getInput(inputName: InputName) {
        return {
            username: this.elements.usernameInput,
            email: this.elements.emailInput,
            password: this.elements.passwordInput,
        }[inputName]();
    }
}
