import { expect, type Locator, type Page } from "@playwright/test";

export class RegisterPage {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    elements = {
        usernameInput: () => this.page.getByTestId("username-input"),
        emailInput: () => this.page.getByTestId("email-input"),
        passwordInput: () => this.page.getByTestId("password-input"),
        signUpButton: () => this.page.getByTestId("signup-btn"),
        // validationMessage: (inputName: InputName) => cy.getByTestId(`${inputName}-validation-msg`),
        // errorMessage: () => commonElements.errorMessage(),
    }

    async visit() {
        await this.page.goto('#/register');
    }

    async typeUsername(username: string) {
        // cy.step(`Type username - ${username}`);
        await this.elements.usernameInput().fill(username);
    }
}