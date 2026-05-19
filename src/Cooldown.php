<?php // phpcs:disable WordPress.Files.FileName.InvalidClassFileName,WordPress.Files.FileName
/**
 * Check class for WPConstructor Contact.
 *
 * Handles request validation, reCAPTCHA verification, and rate limiting.
 *
 * @package WPConstructor\Contact
 * @since 1.0.0
 */

namespace WPConstructor\Contact;

/**
 * Class Request
 */
class Cooldown {

	/**
	 * Check cool down.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param string $ip The ip to check.
	 * @return bool False if blocked, true if ok.
	 */
	public function check_cool_down( $ip ) {
		$last_sent = get_transient( 'wpcon_contact_last_' . $ip );
		return ! $last_sent;
	}

	/**
	 * Set cool down.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param string $ip The ip to set.
	 * @return void
	 */
	public function set_cool_down( $ip ) {
		set_transient( 'wpcon_contact_last_' . $ip, time(), 5 * MINUTE_IN_SECONDS );
	}
}
