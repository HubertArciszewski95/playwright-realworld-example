import { Page } from "@playwright/test";

// prettier-ignore
type NavItemName =
    | "Home"
    | "Sign in"
    | "Sign up"
    | "New Article"
    | "Profile"
    | "Settings"
    | "Logout"

export class NavBarComponent {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    elements = {
        navItems: () => this.page.getByTestId("nav-item"),
        navItem: (navItemName: NavItemName) => this.elements.navItems().getByText(navItemName, { exact: true }),
        usernameItem: (username: string) => this.elements.navItems().getByText(username, { exact: true }),
        // dropdownMenuItems: () => commonElements.dropdownMenuItems(),
        // dropdownMenuItem: (menuItem: NavItemName) => commonElements.dropdownMenuItem(menuItem),
    };

    // clickNavItem(navItem: NavItemName) {
    //     const navItemUnderDropdown: Array<NavItemName> = ["Profile", 'Settings', "Logout"];

    //     cy.step(`Click "${navItem}" nav item`);
    //     if (navItemUnderDropdown.includes(navItem)) {
    //         cy.selectDropdownValue(this.elements.navItems().last(), navItem);
    //     } else {
    //         this.elements.navItem(navItem).click();
    //     }
    // }
}
