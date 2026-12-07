---
name: Image replacement cleanup
description: Project rule for removing old image references when site images are replaced.
---

When an image is replaced, update all active references for that card to the new image and remove the superseded reference unless another card still intentionally uses it. Do not delete a shared or default image source that still has live references.

**Why:** the user asked to delete replaced images.

**How to apply:** Keep a card’s preview and full-size image synchronized; only remove an old source once it is no longer used by other site content.
