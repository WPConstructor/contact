<?php // phpcs:disable WordPress.Files.FileName.InvalidClassFileName,WordPress.Files.FileName
/**
 * Cooldown class for WPConstructor Contact.
 *
 * Handles the cool down.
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
	 * @param string $ip The ip to check. 'get' (default) to get the current user ip.
	 * @return bool False if blocked, true if not blocked.
	 */
	public function check_cool_down( string $ip = 'get' ): bool {
		if ( 'get' === $ip ) {
			$ip = UserIP::get_ip();
		}
		$last_sent = get_transient( 'wpcon_contact_last_' . $ip );
		return ! $last_sent;
	}

	/**
	 * Set cool down.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param string $ip The ip to set. 'get' (default) to get the current user ip.
	 * @return void
	 */
	public function set_cool_down( string $ip = 'get' ): void {
		if ( 'get' === $ip ) {
			$ip = UserIP::get_ip();
		}
		set_transient( 'wpcon_contact_last_' . $ip, time(), 5 * MINUTE_IN_SECONDS );
	}
}
