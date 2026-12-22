---
title: "Release Notes"
description: "A reconstructed sample of release notes for the modules of a treasury management platform, with links to the related guides."
source: https://thenameisdmitry.github.io/KBDZ/docs/portfolio/releasenotes
section: "Documentation"
---

# Release Notes

This page documents product updates, new features, improvements, and bug fixes across releases. Where relevant, items are linked to the corresponding documentation guides.

> **NOTE.**
>
> This page is a reconstructed sample. It is based on the modules of the Hazeltree platform, and its version numbers and dates are given as an example.

---

v2.4.0June 2026

Algorithmic Security Recon

NEW

**Not Mapped Securities screen.** Introduces a dedicated screen providing visibility into Securities extracted from incoming feed files that fell outside all Position search spaces during Algorithmic Reconciliation. Reprocessing can be initiated directly from the screen. See [Algorithmic Recon Guide →](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-1-Algo-Recon#not-mapped-securities)

FIX

**Unmap Security confirmation.** The Unmap Security action now requires explicit confirmation before execution, preventing accidental unmapping of reconciled Securities.

Approver

FEATURE

**Access Code length and Login attempts.** Two new Company Preference settings - Mobile Device Pin Length and Mobile Device Login Attempts - allow administrators to define Access Code length and maximum login attempt limits for mobile users. See [Approver App Guide →](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-2-Approver-App#access-code-length-and-login-attempts)

GL Manager

NEW

**User Defined Fields (UDFs) support.** The GL Manager now supports UDFs, allowing users to add and remove custom fields within GL entries to accommodate organization-specific data requirements. See [GL Manager Guide →](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-3-GL-Manager#gl-user-defined-fields)

---

v2.3.0March 2026

GL Manager

NEW

**Export and Import Allocation Rules.** Allocation Rules can now be exported and imported in JSON format, enabling consistent rule configuration across environments without manual re-entry. See [GL Manager Guide →](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-3-GL-Manager#gl-allocation-rules)

Optimizer

NEW

**Expression Map in Algo Editor.** The Algo Editor now includes an Expression Map - a miniature interactive overview of the Expression field that enables rapid navigation through large code sheets without scrolling. See [Optimizer Guide →](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-4-Optimizer#editor)

FEATURE

**Blotter run notification.** The Blotter screen now displays a color-coded Notification Plate upon Solution run completion. A green plate indicates a successful run; a red plate indicates an interruption. Provides immediate status visibility without requiring manual log review.

---

v2.2.0December 2025

Algorithmic Security Recon

NEW

**Rejected Mappings screen.** Introduces the Rejected Mappings screen, consolidating Security mappings from the Weak certainty group that were rejected on the Security Analysis screen. Provides a dedicated audit trail for mapping decisions. See [Algorithmic Recon Guide →](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-1-Algo-Recon#rejected-mappings)

Approver

FIX

**Mandatory approval note.** A supplementary note is now required before confirming Voucher approval or rejection. This change aligns with compliance requirements of financial institutions executing Transaction orders.
