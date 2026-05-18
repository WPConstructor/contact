<?php
/**
 * Shortcode handler for WPConstructor Contact.
 *
 * Registers the contact form shortcode, handles frontend asset loading,
 * and renders the contact form output.
 *
 * @package WPConstructor\Contact
 * @author WPConstructor
 * @license GPL-3.0-or-later
 * @since 1.0.0
 */

// phpcs:disable WordPress.Files.FileName.InvalidClassFileName,WordPress.Files.FileName

namespace WPConstructor\Contact;

/**
 * Shortcode class.
 */
final class Shortcode {

	/**
	 * Singleton instance.
	 *
	 * @var Shortcode|null
	 */
	private static ?Shortcode $instance = null;

	/**
	 * Whether reCAPTCHA is used.
	 *
	 * @var bool
	 */
	private bool $using_google_recaptcha = false;

	/**
	 * Whether inline CSS was already rendered.
	 *
	 * @var bool
	 */
	private bool $css_done = false;

	/**
	 * Get singleton instance.
	 *
	 * @return Shortcode
	 */
	public static function instance(): Shortcode {

		if ( null === self::$instance ) {
			self::$instance = new self();
		}

		return self::$instance;
	}

	/**
	 * Constructor.
	 */
	private function __construct() {
		$this->register_shortcode();
	}

	/**
	 * Register shortcode.
	 *
	 * @return void
	 */
	public function register_shortcode(): void {

		add_shortcode(
			'wpcn_contact',
			array( $this, 'render' )
		);
	}

	/**
	 * Whether the assets have been enqueued?
	 *
	 * @var bool
	 */
	private bool $enqueued = false;

	/**
	 * Render shortcode output.
	 *
	 * @param array $atts Shortcode attributes.
	 * @return string
	 */
	public function render( $atts ): string {

		// Call Enqueue only once.
		if ( false === $this->enqueued ) {
			new Enqueue();
			$this->enqueued = true;
		}

		$atts = shortcode_atts(
			array(
				'name'      => 'Your Name',
				'email'     => 'Your Email',
				'subject'   => 'Subject',
				'message'   => 'Your Message',
				'css'       => '',
				'recaptcha' => '',
			),
			$atts,
			'wpcn_contact'
		);

		if ( ! empty( $atts['recaptcha'] ) ) {
			$this->using_google_recaptcha = true;
		}

		ob_start();

		if ( ! $this->css_done ) :
			?>
			<style>
				.wpcn-contact-form {
					display: flex;
					flex-wrap: wrap;
					gap: 50px;
				}

				.wpcn-contact-left,
				.wpcn-contact-right {
					flex: 0 0 calc(50% - 50px);
				}

				.wpcn-contact-form input {
					width: 100%;
					max-width: 300px;
					padding: 4px;
					font-size: 15px;
				}

				.wpcn-contact-form textarea {
					width: 100%;
					height: 200px;
					padding: 4px;
					border-radius: 5px;
					font-size: 15px;
				}
			</style>
			<?php

			$this->css_done = true;

		endif;

		if ( ! empty( $atts['css'] ) ) :
			?>
			<style>
				<?php echo wp_strip_all_tags( $atts['css'] ); // phpcs:ignore ?>
			</style>
			<?php
		endif;
		?>

		<form method="post" class="wpcn-contact-form" id="wpcn-contact-form" action="?action=wpcn_contact_send">

			<?php if ( ! empty( $atts['name'] ) || ! empty( $atts['email'] ) || ! empty( $atts['subject'] ) ) : ?>
				<div class="wpcn-contact-left">
			<?php endif; ?>

			<?php if ( ! empty( $atts['name'] ) ) : ?>
				<p>
					<label>
						<?php echo esc_html( $atts['name'] ); ?>
						<br>
						<input type="text" name="wpcn_name" required>
					</label>
				</p>
			<?php endif; ?>

			<?php if ( ! empty( $atts['email'] ) ) : ?>
				<p>
					<label>
						<?php echo esc_html( $atts['email'] ); ?>
						<br>
						<input type="email" name="wpcn_email" required>
					</label>
				</p>
			<?php endif; ?>

			<?php if ( ! empty( $atts['subject'] ) ) : ?>
				<p>
					<label>
						<?php echo esc_html( $atts['subject'] ); ?>
						<br>
						<input type="text" name="wpcn_subject">
					</label>
				</p>
			<?php endif; ?>

			<?php if ( ! empty( $atts['name'] ) || ! empty( $atts['email'] ) || ! empty( $atts['subject'] ) ) : ?>
				</div>
			<?php endif; ?>

			<div class="wpcn-contact-right">

				<p>
					<label>
						<?php echo esc_html( $atts['message'] ); ?>
						<br>
						<textarea name="wpcn_message" rows="6" required></textarea>
					</label>
				</p>

				<p>
					<button type="submit">
						Send
					</button>
				</p>

			</div>

			<div id="wpcon-contact-result"></div>

			<?php if ( ! empty( $atts['recaptcha'] ) ) : ?>
				<div
					class="g-recaptcha"
					data-sitekey="<?php echo esc_attr( $atts['recaptcha'] ); ?>"
				></div>
			<?php endif; ?>

			<?php wp_nonce_field( 'wpcn_contact_send', 'wpcn_nonce' ); ?>

		</form>

		<?php

		return ob_get_clean();
	}
}