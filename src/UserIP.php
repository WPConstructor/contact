<?php // phpcs:disable WordPress.Files.FileName.InvalidClassFileName,WordPress.Files.FileName
/**
 * IP detection utility.
 *
 * Provides a secure way to retrieve the client IP address in WordPress
 * environments, with optional Cloudflare support.
 *
 * @package WPConstructor\Contact
 * @since 1.0.0
 */

namespace WPConstructor\Contact;

/**
 * Class Ip
 *
 * Handles safe retrieval of the client IP address.
 */
class UserIP {

	/**
	 * Cached IP address.
	 *
	 * @var string|false|null
	 */
	private static $cached_ip = null;

	/**
	 * Get the client IP address.
	 *
	 * Uses Cloudflare header if available, otherwise falls back to REMOTE_ADDR.
	 * Does NOT trust user-controlled proxy headers for security reasons.
	 *
	 * @return string|false The client IP address, or false on failure.
	 */
	public static function get_ip(): string|false {

		if ( null !== self::$cached_ip ) {
			return self::$cached_ip;
		}

		// Cloudflare support (trusted edge header).
		if ( ! empty( $_SERVER['HTTP_CF_CONNECTING_IP'] ) ) {
			// $ip gets sanitized afterwards.
			// phpcs:ignore
			self::$cached_ip = self::sanitize_ip( $_SERVER['HTTP_CF_CONNECTING_IP'] );
			return self::$cached_ip;
		}

		// Fallback to direct server IP.
		// $ip gets sanitized afterwards.
		// phpcs:ignore
		$ip = $_SERVER['REMOTE_ADDR'] ?? '';

		self::$cached_ip = self::sanitize_ip( $ip );

		return self::$cached_ip;
	}

	/**
	 * Sanitize and validate an IP address.
	 *
	 * @param string $ip Raw IP value.
	 * @return string|false Clean IP address or false if invalid.
	 */
	private static function sanitize_ip( string $ip ): string|false {

		$ip = trim( wp_unslash( $ip ) );

		if ( filter_var( $ip, FILTER_VALIDATE_IP ) ) {
			return $ip;
		}

		return false;
	}
}
