<?php // phpcs:disable WordPress.Files.FileName.InvalidClassFileName,WordPress.Files.FileName
/**
 * Plugin bootstrap loader.
 *
 * Registers plugin hooks and initializes functionality.
 *
 * @package WPConstructor\Contact
 */

namespace WPConstructor\Contact;

/**
 * Bootstrap class.
 *
 * Initializes the plugin by registering hooks and shortcodes.
 */
class Bootstrap {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->hooks();
	}

	/**
	 * Register WordPress hooks.
	 *
	 * @return void
	 */
	private function hooks(): void {

		// AJAX handler for logged in users.
		add_action(
			'wp_ajax_wpcn_contact_send',
			array( $this, 'handle_ajax' )
		);

		// AJAX handler for not logged in users.
		add_action(
			'wp_ajax_nopriv_wpcn_contact_send',
			array( $this, 'handle_ajax' )
		);

		// Initialize shortcode.
		add_action(
			'init',
			array( $this, 'init_shortcode' )
		);
	}

	/**
	 * Registers the shortcode.
	 *
	 * @return void
	 */
	public function init_shortcode(): void {
		new Shortcode();
	}

	/**
	 * Handle AJAX contact form submission.
	 *
	 * @return void
	 */
	public function handle_ajax(): void {
		$obj  = new HandleRequest();
		$data = $obj->handle();
		if ( $data ) {
			if ( Send::send( $data ) === false ) {
				Cooldown::set_cool_down();
				AjaxReturn::success( __( 'Thank you for your message!', 'wpcn-contact' ) );
			} else {
				AjaxReturn::error( __( 'Error sending email!', 'wpcn-contact' ) );
			}
		}
	}
}
