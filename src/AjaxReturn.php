<?php // phpcs:disable WordPress.Files.FileName.InvalidClassFileName,WordPress.Files.FileName
/**
 * Ajax Return Class file.
 *
 * Returns errors or success on Ajax calls.
 *
 * @package WPConstructor\Contact
 */

namespace WPConstructor\Contact;

/**
 * Ajax class.
 *
 * Utility for returning JSON on Ajax requests.
 */
class AjaxReturn {
	/**
	 * Handle error reporting.
	 *
	 * @param string $message The error message.
	 * @param bool   $reload Send to reload page.
	 * @return void
	 */
	public static function error( string $message, bool $reload = false ): void {
		\wp_send_json_error(
			array(
				'message' => $message,
				'reload'  => $reload,
			)
		);
	}

	/**
	 * Handle success reporting.
	 *
	 * @param string $message The success message.
	 * @return void
	 */
	public static function success( string $message ): void {
		\wp_send_json_success(
			array(
				'message' => $message,
			)
		);
	}
}
