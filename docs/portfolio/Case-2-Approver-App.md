---
title: "Case 2: Approver Application Guide"
description: "A step-by-step guide to the Approver mobile application: setup, authentication, and the review and approval of Transactions on the go."
source: https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-2-Approver-App
section: "Documentation"
---

# Case 2: Approver Application Guide

- **Format:** Step-by-step instructional guide covering the full setup and operation of the Approver mobile application.
- **Target Readers:** Transaction Manager module users, including treasury operations managers, collateral management officers, fund controllers, and credit operations specialists.
- **Description:** Enables users to review, approve, or reject transactions on the go. Walks users through initial configuration, authentication, and day-to-day operations. Supports a critical routine: time-sensitive Transaction requests are verified without delay.
- **Business Impact:** Closes a critical operational gap in Transaction management: the ability to approve or reject on the go. Essential when managing asset movements under credit or collateral agreements, where delays carry significant financial and contractual risk.

**My decisions**

**Starting point.** No documentation existed for the Approver application. I wrote this guide from scratch, on my own.

1. **The order of the first day.** The setup follows the order in which a new user goes through it: Licensing, Installation, First launch, and Device approval. The Approver cannot connect to the environment until an administrator approves the device.
2. **A screenshot for each step.** The app is used on a phone, often away from the desk, so each step shows the screen that the user must see.
3. **A section for each action.** Approve, Reject for Edit, and Lock Voucher have financial consequences, so each action is described in its own section.

## Introduction

The **Approver Mobile Application** (**Approver**) lets users review and manage Vouchers on the go. Approver runs on smartphones and tablets and is available for iOS™ and Android™ devices. It can be installed from the App Store™ and Google Play™.

> **NOTE.**
>
> To add an extra layer of security and prevent unauthorized access, Approver cannot connect to the environment without administrator approval. To connect your device to the system, complete the following steps: _License_ & _Device Approval_.

## Device Enrollment

**Device Enrollment** is the process of connecting your personal handheld device to the platform. To enroll your device and start using it, complete the following steps:

- [**Licensing**](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-2-Approver-App#licensing)
- [**Installation**](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-2-Approver-App#installation) & · [**First launch**](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-2-Approver-App#first-launch)
- [**Device Approval**](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-2-Approver-App#device-approval)

### Licensing

The Approver Mobile App license is a paid item, and licensing requires an update to your contract. Contact your sales manager to discuss the available options.

### Installation

Download and install the Approver Mobile App from the App Store™ or Google Play™. The app supports the current versions of iOS™ and Android™.

![approver-img001](https://thenameisdmitry.github.io/KBDZ/assets/images/image003-76be9ff97bb851df51414c5da9c9fb9c.png)

> **IMPORTANT:.**
>
> The Mobile App will not work on rooted (jailbroken) devices.

### First launch

When you open Approver for the first time, you must configure the connection to your environment. Only then will your device appear on the Device Approval screen.

During the initial launch, you will be prompted to allow push notifications on your device:

- **If accepted**: notifications will be sent directly to your device. Notifications may also include confirmation codes required for voucher approval.
- **If declined**: notifications will not be displayed. Confirmation codes will be delivered via email.

When you open the **Approver** for the first time, specify the following parameters to connect to your environment:

![approver-img004](https://thenameisdmitry.github.io/KBDZ/assets/images/image004-948fa5d44b299bbc0c21902c583767e6.png)

1. **Access Code**: a unique identifier for your tenant (company). **INFORMATION:** Contact your representative to obtain the Access Code for your company’s users. This code is confidential and should be shared only with authorized users.
2. **Login and Password**: enter the credentials for your user profile.
3. **About**: tap to view information about the Approver application.

\*The Approver application does not support single sign-on (SSO); therefore, the password you use to log in must be your system password.

After you authorize with the Access Code and your credentials, the device registration process begins. An administrator must approve your handheld device to complete the process.

### Device approval

Your mobile device must be approved before the Approver can connect to the environment. When your credentials are accepted during the initial launch, your device appears on the **Device Approval** screen (_System Administration module > User Administration folder > Device Approval screen_).

The **Device Approval** screen is an administrative console used to manage mobile device enrollment. It is available only to administrators:

![approver-img005](https://thenameisdmitry.github.io/KBDZ/assets/images/image005-9edd4340e3c5b9b33a2b660ae423a477.png)

1. **Upper toolbar**: contains _Approve_, _Reject_, and _Set notification options_.
2. **Device Code**: a unique code assigned to each device associated with the application.
3. **Approval State**: the approval status. Only _Approved_ devices can read data in **Approver**.
4. **Push/Email Notifications**: shows how the device receives notifications (including confirmation codes).

> **INFORMATION.**
>
> If you need to disconnect the device from the system, select the device on the grid and click the _Reject_ button. The device will be automatically disconnected from the system, and the user will be forcefully logged out of the Approver. Any repeated login attempt will be unsuccessful.

To change the notification delivery method, click the upper toolbar button _Set notification options_. The _Device Notification Options_ screen opens with two checkboxes (as shown below). Select the preferred method and click _Save_. The change will apply to the mobile device.

![approver-img006](data:image/png;base64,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)

Once the device is successfully approved on the server side, the application displays a _Confirmation screen_ prompting you to enter the confirmation code sent to you either as a push notification or to your registered email address. Enter the code in the _Confirmation Code_ field, then click the _Next_ button. You will then be taken to the _Access Code_ screen, where you must set up a short PIN code for Approver login:

![approver-img008](https://thenameisdmitry.github.io/KBDZ/assets/images/image008-3770c1c4aa712ef95e340164435e4f5c.png)

### Access Code length and Login attempts

You can configure the length of the Access Code used for Approver login and the number of login attempts allowed for the application user. Use the following Company Preferences to set up these parameters:

![approver-img009](https://thenameisdmitry.github.io/KBDZ/assets/images/image009-366fe3875ab16d14faf31cb163df728d.png)

- **Mobile Device Pin Length**: specify a 4-, 6-, or 8-digit PIN as a User Preference Value. If the PIN length is set to 8 digits, users must create an 8-digit PIN.
- **Mobile Device Login Attempts**: the number of login attempts is configurable. A value of 3 means users have three attempts to enter the PIN code. After three unsuccessful attempts, the user will be logged out of the application and will have to enter the _Access Code, Username_ and _Password_.

The Approver login screen shows a countdown indicating how many login attempts remain:

![approver-img010](https://thenameisdmitry.github.io/KBDZ/assets/images/image010-c629293da4c47eb096767be9e54b9444.png)

> **TIP.**
>
> You can also log in using your fingerprint or Face ID if your device supports it. The corresponding prompt will appear on the Approver login page when you set up the PIN code.

---

> **NETWORK OR SERVER ISSUES.**
>
> If the Approver displays an error when you attempt to log in, perform the following troubleshooting steps:
>
> - Verify that your username and password are correct.
> - Check the internet connectivity on your handheld device.
> - Enable Airplane Mode, wait 30 seconds, then disable it.
> - If no issues are detected on your side, contact the Support Team for immediate assistance.
>
> The Approver always warns customers about maintenance work performed on the servers.

---

## Approver Navigation

The primary purpose of the Approver application is to allow users to review and approve or decline Vouchers remotely. The My Approvals screen displays a list of all Vouchers in the system that are ready for an approval or rejection decision. Vouchers are automatically sorted by Voucher ID, with the most recent Voucher at the top. The Approver user interface contains the following items:

![approver-img013](https://thenameisdmitry.github.io/KBDZ/assets/images/image013-3a66696728c93bf6bb362b0fe78bd642.png)

1. **Left menu:** provides options to review Vouchers in different states. Here you can also change the application theme (_Dark_ & _Light_), select custom statuses, and switch your tenant.
2. **Search**: an advanced search engine that allows you to filter Vouchers by date range, date type (e.g., Settlement Date), sort by (e.g., Voucher Id desc), and status. The results are displayed on the _All Vouchers_ screen.
3. **Voucher details**: a short recap of the Voucher details (total amount size, total number of Transactions that constitute the Voucher, State, Attachments, etc.)

![approver-img015](https://thenameisdmitry.github.io/KBDZ/assets/images/image015-0f76ddc93ddf06a09e85ce9f7cfdc638.png)

![approver-img016](https://thenameisdmitry.github.io/KBDZ/assets/images/image016-b373ead841332a88562034a0b7d551ab.png)

![approver-img014](https://thenameisdmitry.github.io/KBDZ/assets/images/image014-450bb29749d6577d6694d4d64688327c.png)

### Tenant selection

Approver allows users in the parent tenant (Company) to switch tenants in a multi-tenant environment and then review and manage Vouchers for child tenants. To change tenants, open the left menu and tap the Company name. A list of available tenants appears. Tap the tenant you want to switch to.

![approver-img017](https://thenameisdmitry.github.io/KBDZ/assets/images/image017-b31d7f592a9aad81b71eabae2776b726.png)

> **NOTE.**
>
> You must have access to the parent tenant to switch to a child tenant. When you are logged in to a child tenant, you will not be able to see any other tenants except your own.

### Advanced Search

The Approver application includes an advanced search engine that lets you filter Vouchers by Voucher ID, date range, date type, and status, and sort results in the desired order. After you set the search parameters, results are displayed on the _All Vouchers_ screen.

- **Simple search example**: a user needs to find a specific Voucher by _Voucher ID_. They enter the Voucher ID in the _Search data_ field and adjust the _date range_.

![approver-img019](https://thenameisdmitry.github.io/KBDZ/assets/images/image019-3b974a4538f87e1288d4226cc5ce3d3d.png)

- **Advanced search example**: a user needs to review all Vouchers with the _Awaiting Approval_ status, starting with those with the largest amounts. They specify the _date range_, _Voucher status_, and _Sort_ order.

![approver-img021](https://thenameisdmitry.github.io/KBDZ/assets/images/image021-9ccdcffb152795fe0940e99636058b40.png)

### Voucher Details

**Vouchers** are listed on the _My Approvals_ screen, which opens as the default start page. To review a Voucher’s contents and details, tap a Voucher to open the _Voucher Details_ screen:

![approver-img022](https://thenameisdmitry.github.io/KBDZ/assets/images/image022-caefde8e7a74a134ea532bb358589eee.png)

1. **Voucher recap**: shows the Voucher’s State, Currency, Amount, and Settlement Date.
2. **Notes**: tap to open the _Notes_ screen with Internal and External Notes of the Voucher.
3. **Outputs**: tap to open the _Outputs_ screen, where you can download the generated Voucher’s output messages.
4. **Advanced**: tap to open the screen with _Audit_ data and _Attachments_.
5. **Wires**: list of the Wires that constitute the Voucher. Tap on the Wire to open the Wire’s Details screen.
6. **Approve/Reject**: buttons you use to approve or reject the Voucher.

> **INFORMATION.**
>
> You can control whether users can download output messages and attached files using the _Mobile Device File Download Option_ (no spaces) Company Preference:
>
> ![approver-img023](https://thenameisdmitry.github.io/KBDZ/assets/images/image023-ad90c254681301bab3e8b91f23006b91.png)

This preference supports four values:

- **None**: attachments and output messages are unavailable for download on the handheld device.
- **Attachments**: users can download only attachments clipped to the Vouchers.
- **Outputs**: users can download only the Vouchers’ output messages.
- **AttachmentsAndOutputs**: users can download both Attachments and Outputs.

#### Notes

**The Notes section** contains internal notes (for users) and external notes (for external users). It is displayed only if internal or external notes were added during Voucher submission.

![approver-img024](https://thenameisdmitry.github.io/KBDZ/assets/images/image024-5a0df4d32e659710059dd1882e63312c.png)

You can select Notes text by tapping and holding your finger on the screen.

#### Outputs

The **Outputs** section contains output messages in XML format (UTF-8 encoding). You can download them and review transfer details before the transfer is sent to the receiving party. **NOTE:** If no outputs are generated for a Voucher, this section is not displayed.

![approver-img025](https://thenameisdmitry.github.io/KBDZ/assets/images/image025-83927be94f1b747597101fbc22faa008.png)

#### Advanced

The **Advanced section** contains additional Voucher information: _Audit_ (logs that show all actions applied to the Voucher and its contents) and _Attachments_ (files such as confirmation letters, agreements, and invoices that are attached to the Voucher and can be downloaded to your device).

![approver-img026](https://thenameisdmitry.github.io/KBDZ/assets/images/image026-1ac34ddc68b9abd59a66036c2ddc1933.png)

> **TIP.**
>
> For security reasons, follow general safety policies and remove any downloaded attachments from your handheld device after approving or declining the Voucher.

#### Wires

**Vouchers** consist of one or more Wires. To review a Wire, tap it to open a detailed recap:

![approver-img029](https://thenameisdmitry.github.io/KBDZ/assets/images/image029-8c08c08edf1097c8ac3f5f00fc4af9e5.png)

1. **General section**: contains _Settlement Date_, _Currency_, and _Type_.
2. **From/To**: shows the sender’s and receiver’s _Portfolio_, _Account_, and the _Amount_ of transferred money.
3. **Notes**: contains _Internal_ and _External_ notes created for this Wire.
4. **Advanced**: contains _Audit_, _Attachments_, and _SSI/DI_.
5. **Cancel**: tap to cancel this Wire. **NOTE:** This action must be approved. Refer to [Approval confirmation](https://thenameisdmitry.github.io/KBDZ/docs/portfolio/Case-2-Approver-App#approval-confirmation).

## Approve/Reject/Lock Voucher

**Approval** or **Rejection** of a Voucher is a mandatory step in the Voucher Workflow. Depending on the workflow configuration, a Voucher may require multiple approvals before it is delivered to the operational institute. Users with delegated approval permissions can approve or reject a Voucher in the Approver application.

Approver offers three ways to approve or reject a Voucher:

- **Directly from the Voucher**: open the _Voucher Details_ screen and tap one of the buttons at the bottom of the screen.

![approver-img030](https://thenameisdmitry.github.io/KBDZ/assets/images/image030-0efe0446fa5e87885dc2dccc0a7730ff.png)

- **Bulk Approval/Rejection**: select multiple Vouchers on the _All Vouchers_ screen (tap and hold any Voucher to activate the _Select All_ checkbox), then approve or reject your selection using the buttons at the bottom of the screen. The number of selected Vouchers is not limited.

![approver-img031](https://thenameisdmitry.github.io/KBDZ/assets/images/image031-831a70702f6381250ed4e829c53a9e01.png)

- **Swiping Right/Left**: on the _All Vouchers_ screen, place your finger on a Voucher and swipe (right to approve or left to reject). After swiping, tap _Approve_ or _Reject_ to complete the action.

![approver-img033](https://thenameisdmitry.github.io/KBDZ/assets/images/image033-892a3cd143dcd38db0067e5002879289.png)

### Approval confirmation

**Approval confirmation** is mandatory for approve, reject, or cancel actions. The confirmation code is delivered to your device based on the selected notification delivery method (_push_ or _email_). The action is completed only after you enter the confirmation code in the corresponding field.

![approver-img034](https://thenameisdmitry.github.io/KBDZ/assets/images/image034-1574d683a07bbe23a5521980af3a192b.png)

You must enter a supplementary note before you can confirm the Voucher for approval or rejection.

### Reject for Edit

**Reject for Edit** is an option available within the Reject action. It assigns the Voucher the _Rejected for Edit_ status, allowing you to update the Voucher details and resubmit it. To reject for edit, tap _Reject_ on the Voucher screen to open the _Confirmation_ screen. Then select the _Reject for Edit_ checkbox, add a comment, and tap _Submit reject_:

![approver-img035](https://thenameisdmitry.github.io/KBDZ/assets/images/image035-8beac8d77858ff91bf7d8d82cf746cfb.png)

### Lock Voucher

You can lock a Voucher to prevent other users from editing it. To lock the Voucher, tap the unlocked lock icon in the top-right corner of the Voucher interface.

![approver-img036](https://thenameisdmitry.github.io/KBDZ/assets/images/image036-c31774968e64794facf6d2cb9805352a.png)

A locked Voucher can be unlocked only by the user who locked it or by users with permission to unlock Vouchers. To unlock the Voucher, tap the locked lock icon:

![approver-img037](https://thenameisdmitry.github.io/KBDZ/assets/images/image037-1ea9b8a06ee4202204032498a7cbc7f6.png)

Vouchers with a _Failed_ or _Rejected_ status cannot be locked.

To complete the lock/unlock action, you must confirm it with the code delivered to your device based on the selected notification delivery method (_push_ or _email_):

![approver-img038](https://thenameisdmitry.github.io/KBDZ/assets/images/image038-7cc84cb96eeed0aa319b60bf09670c27.png)
