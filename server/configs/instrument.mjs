import * as Sentry from "@sentry/node";

Sentry.init({
    dsn: "https://2d63f788ed9fd4c397602cc5f953c9f9@o4511194327482369.ingest.de.sentry.io/4511194340393040",
    sendDefaultPii: true,
});
