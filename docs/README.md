# WPConstructor Contact (v0.4.0) — Documentation

## 1. Overview

WPConstructor Contact is a lightweight WordPress plugin that provides a simple contact form via shortcode. It supports customizable labels, optional CSS injection, configurable recipient email, and Google reCAPTCHA v3 integration.

---

## 2. Installation

Follow these steps to install the plugin:

1. Download the **v0.4.0 ZIP release** of WPConstructor Contact.
2. In your WordPress admin dashboard, navigate to:

   * **Plugins → Add New**
3. Click **Upload Plugin**
4. Select the downloaded ZIP file and install it
5. Activate the plugin
6. (Optional) Add configuration constants in `wp-config.php` (see Configuration section)
7. Insert the contact form into any page or post using the shortcode:

   ```
   [wpcn_contact]
   ```

---

## 3. Usage

### 3.1 Basic Shortcode

To display the default contact form:

```
[wpcn_contact]
```

This renders a form with the following fields:

* Name
* Email
* Subject
* Message

---

### 3.2 Custom Field Labels

You can customize field labels using shortcode attributes:

```
[wpcn_contact 
 name="Your Name"
 email="Your Email"
 subject="Your Subject"
 message="Your Message"]
```

---

### 3.3 Custom CSS Styling

You can inject custom CSS directly via the shortcode using the `css` attribute:

```
[wpcn_contact css=":root {--wpcn-contact-font-size: 20px;}"]
```

#### Common CSS selectors

You can target specific form elements:

* `.wpcn-contact-form input` → input fields
* `.wpcn-contact-form textarea` → message field
* `.wpcn-contact-form button` → submit button
* `#wpcn-contact-result` → result message container
* `#wpcn-contact-result.wpcn-contact-error` → error state
* `#wpcn-contact-result.wpcn-contact-success` → success state
* `#wpcn-contact-result.wpcn-contact-info` → info state

---

## 4. Configuration (wp-config.php constants)

You can configure plugin behavior using WordPress constants.

---

### 4.1 Recipient Email

By default, emails are sent to the WordPress admin email.

To override this:

```php
define('WPCN_CONTACT_EMAIL_TO', 'your-email@example.com');
```

---

### 4.2 Google reCAPTCHA v3

To enable Google reCAPTCHA v3 protection:

```php
define('WPCN_RECAPTCHA_SITE_KEY', 'YOUR_GOOGLE_SITE_KEY');
define('WPCN_RECAPTCHA_SECRET_KEY', 'YOUR_GOOGLE_SECRET_KEY');
```

Once defined, the plugin will automatically integrate reCAPTCHA verification into form submissions.

---

## 5. Shortcode Reference

| Attribute | Description                       | Example                         |
| --------- | --------------------------------- | ------------------------------- |
| `name`    | Label for Name field              | `name="Your Name"`              |
| `email`   | Label for Email field             | `email="Your Email"`            |
| `subject` | Label for Subject field           | `subject="Topic"`               |
| `message` | Label for Message field           | `message="Your Message"`        |
| `css`     | Custom CSS injected into the form | `css="input {font-size:16px;}"` |

---

## 6. Form Behavior

* Sends form submissions via email
* Uses configured recipient (admin email or `WPCN_CONTACT_EMAIL_TO`)
* Displays success/error messages inside `#wpcn-contact-result`
* Supports optional Google reCAPTCHA v3 validation
* Works via shortcode embedding in posts/pages

---

## 7. Styling Notes

The plugin supports both:

* Direct CSS injection via shortcode
* Theme-based overrides using selectors

For consistent styling, it is recommended to use:

```
.wpcn-contact-form
```

as the base selector for all customization.

---

## 8. Security Features

* Optional Google reCAPTCHA v3 spam protection
* Server-side validation of form inputs
* Email sanitization before sending

---

## 9. Troubleshooting

### Emails are not sent

* Check WordPress mail configuration
* Verify admin email or `WPCN_CONTACT_EMAIL_TO`

### reCAPTCHA not working

* Ensure both keys are correctly defined in `wp-config.php`
* Confirm domain is registered in Google reCAPTCHA admin panel

### Form not displaying

* Ensure shortcode is exactly:

  ```
  [wpcn_contact]
  ```
* Confirm plugin is activated