# Acorn & Shine — Mobile installation

Open https://acornandshine.com/mobile-app.html in a supported browser. The guide includes a browser-provided install prompt when available and manual instructions otherwise.

- Android Chrome: menu > Add to Home screen or Install app, if offered.
- iPhone Safari: Share > Add to Home Screen; enable Open as Web App if offered.
- Desktop Chrome or Edge: use the install icon or browser app installation menu if offered.

Installation availability varies by browser and device. A shortcut is not necessarily a standalone installed app. Internet access remains necessary for the application. A separately downloadable, self-contained Maths worksheet pack is available from worksheets.html; device-level offline opening and printing remain to be tested. No offline account or service-worker support is enabled.

The original 1254x1254 branded PNG is linked in the manifest and Apple touch metadata. Produce 192x192, 512x512 and 180x180 variants from that original, and a separate maskable icon with appropriate safe-area padding. Do not reuse legacy SkillUp assets without visual verification. Update manifest sizes only after checking actual dimensions.

HTTPS enforcement, live install testing, icon resizing and service worker review remain pending. Never cache authenticated pages, tokens or learner data in a shared service-worker cache.
