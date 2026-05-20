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
		if ( ! empty( $email ) ) {
			$headers[] = "Reply-To: $name <$email>";
		}

		$name    = $request['name'];
		$email   = $request['email'];
		$message = $request['message'];
		$subject = $request['subject'];

		// Build email body and send.
		$body      = nl2br( "From: $name\nEmail: $email\n\nMessage:\n$message" );
		$mail_sent = wp_mail( $email_to, $subject, $body, $headers );

		if ( ! $mail_sent ) {
			return false;
		}

		Cooldown::set_cooldown();

		return true;
	}
}
