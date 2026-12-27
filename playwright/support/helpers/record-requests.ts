import type { Page } from "@playwright/test";

export function recordRequests(
    page: Page,
    { method, pathname }: { method: string; pathname: string },
): readonly string[] {
    const requests: string[] = [];

    page.on("request", (request) => {
        const url = request.url();

        if (request.method() === method && new URL(url).pathname === pathname) {
            requests.push(url);
        }
    });

    return requests;
}
