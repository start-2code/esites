---
name: Protected site editing
description: Access and persistence requirements for the website content editor.
---

Keep public pages viewable without signing in; website content changes require a verified, authorized administrator. Only the original owner may approve or reject access requests; approved admins can edit but cannot grant access.

**Why:** The user chose a shared protected editor and specified that the original admin controls who else can edit.

**How to apply:** Enforce editor and owner-only review permissions on the server, as well as hiding controls in the UI. Public reads should continue to show the shared site content.
