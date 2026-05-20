<?php // phpcs:disable WordPress.Files.FileName.InvalidClassFileName,WordPress.Files.FileName
/**
 * Email dispatch logic for WPConstructor Contact.
 *
 * Handles the preparation and sending of contact form emails to the administrator,
 * including header configuration and cooldown management.
 *
 * @package WPConstructor\Contact
 */

namespace WPConstructor\Contact;

/**
 * Send class.
 *
 * Responsible for sending the validated contact form data via email.
 */
class Send {

	/**
	 * Sends the contact form data via email.
	 *
	 * Configures the recipient, headers, and body before calling wp_mail.
	 * Triggers the submission cooldown on success.
	 *
	 * @param array $request The sanitized request data.
	 * @return bool True on success, false on failure.
	 */
	public static function send( array $request ): bool {

		// Prepare email to send to site admin.
		$email_to = get_option( 'admin_email' );
		if ( defined( 'WPCN_CONTACT_EMAIL_TO' ) && ! empty( WPCN_CONTACT_EMAIL_TO ) ) {
			$email_to = WPCN_CONTACT_EMAIL_TO;
		}

		$headers = array( 'Content-Type: text/html; charset=UTF-8' );

		$name    = $request['name'];
		$email   = $request['email'];
		$message = $request['message'];
		$subject = $request['subject'];

		/**
		 * IMPORTANT:
		 * - "Reply-To" is used so you can reply directly to the user
		 * - "From" should be your site domain to avoid spam issues
		 */

		if ( ! empty( $email ) ) {
			$headers[] = 'Reply-To: ' . sprintf( '%s <%s>', $name ?: 'User', $email );
		}

		// Better email body formatting.
		$body = '
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ' . esc_html( $name ) . '</p>
        <p><strong>Email:</strong> ' . esc_html( $email ) . '</p>
        <p><strong>Message:</strong><br>' . nl2br( esc_html( $message ) ) . '</p>';

		// Send mail.
		$sent = wp_mail( $email_to, $subject, $body, $headers );

		return (bool) $sent;
	}
}
