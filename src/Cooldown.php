<?php // phpcs:disable WordPress.Files.FileName.InvalidClassFileName,WordPress.Files.FileName
/**
 * Cooldown class for WPConstructor Contact.
 *
 * Handles the cool down.
 *
 * @package WPConstructor\Contact
 */

namespace WPConstructor\Contact;

/**
 * Cooldown class.
 *
 * Manages submission rate limiting using WordPress transients based on user IP.
 */
class Cooldown {

	/**
	 * Check cool down.
	 *
	 * @param string $ip The ip to check. 'get' (default) to get the current user ip.
	 * @return bool False if blocked, true if not blocked.
	 */
	public static function check_cool_down( string $ip = 'get' ): bool {
		if ( 'get' === $ip ) {
			$ip = UserIP::get_ip();
		}
		if ( false === $ip ) {
			AjaxReturn::error( __( 'Failed to retrieve client IP address!', 'wpcn-contact' ) );
		}
		$last_sent = get_transient( 'wpcn_contact_last_' . $ip );
		return ! $last_sent;
	}

	/**
	 * Set cool down.
	 *
	 * @param string $ip The ip to set. 'get' (default) to get the current user ip.
	 * @return void
	 */
	public static function set_cool_down( string $ip = 'get' ): void {
		if ( 'get' === $ip ) {
			$ip = UserIP::get_ip();
		}
		if ( false === $ip ) {
			AjaxReturn::error( __( 'Failed to retrieve client IP address!', 'wpcn-contact' ) );
		}
		set_transient( 'wpcn_contact_last_' . $ip, time(), 5 * MINUTE_IN_SECONDS );
	}
}
