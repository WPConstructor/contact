<?php // phpcs:disable WordPress.Files.FileName.InvalidClassFileName,WordPress.Files.FileName
/**
 * Shortcode handler for WPConstructor Contact.
 *
 * Registers the contact form shortcode, handles frontend asset loading,
 * and renders the contact form output.
 *
 * @package WPConstructor\Contact
 */

namespace WPConstructor\Contact;

/**
 * Shortcode handler class.
 *
 * Manages the registration and rendering of the contact form shortcode.
 */
class Shortcode {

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
	 * Whether the assets have been enqueued.
	 *
	 * @var bool
	 */
	private bool $enqueued = false;

	/**
	 * Constructor.
	 */
	public function __construct() {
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
				:root {
					--wpcn-contact-font-size: 18px;
				}
				#wpcn-contact-result {
					width:100%;
					padding:10px;
					text-align:center;
					background:#eee;
					border-radius: 5px;
					font-size:var(--wpcn-contact-font-size);
				}
				#wpcn-contact-result.wpcn-contact-error{
					border: 2px solid red;
					color:red;
				}
				#wpcn-contact-result.wpcn-contact-success{
					border: 2px solid green;
					color:green;
				}
				#wpcn-contact-result.wpcn-contact-info{
					border: 2px solid blue;
					color:blue;
				}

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
					font-size:var(--wpcn-contact-font-size);
				}

				.wpcn-contact-form textarea {
					width: 100%;
					max-width: 500px;
					height: 200px;
					padding: 4px;
					border-radius: 5px;
					font-size:var(--wpcn-contact-font-size);
				}
				@media (max-width: 781px) {
					.wpcn-contact-form {
						flex-direction: column;
					}
				}
			</style>
			<?php

			$this->css_done = true;

		endif;

		if ( 'wpcn' === $atts['css'] ) {
			$atts['css'] = '
				.wpcn-contact-form input, .wpcn-contact-form textarea {
					background-color: #11151f;
					border: 1px solid #a6b03a;
					border-radius: 5px;
					color: #f9f9f9;
				}
				.wpcn-contact-form textarea{
					font-size:16px;
					font-family:sans-serif;
					resize:none;
				}

				.wpcn-contact-form label{
					color: #f9f9f9;
				}
				.wpcn-contact-form button{
					background-color: #11151f;
					padding:6px 15px;
					border: 1px solid #a6b03a;
					border-radius: 5px;
					color: #f9f9f9;
					font-size:var(--wpcn-contact-font-size);
					cursor: pointer;
				}
				.wpcn-contact-form button:hover{
					background-color: #a6b03a;
					color: #11151f;
				}
				#wpcn-contact-result {
					background-color:#11151f;
					border-radius: 8px;
				}
				#wpcn-contact-result.wpcn-contact-error{
					border: 3px solid #c36a82;
					color:#e887a1;
				}
				#wpcn-contact-result.wpcn-contact-success{
					border: 2px solid #77c36a;
					color:#96e589;
				}
				#wpcn-contact-result.wpcn-contact-info{
					border: 2px solid #6b6ac3;
					color:#9f9ff4;
				}
			';
		}

		if ( ! empty( $atts['css'] ) ) :
			?>
			<style>
				<?php echo wp_strip_all_tags( $atts['css'] ); // phpcs:ignore ?>
			</style>
			<?php
		endif;
		?>

		<div id="wpcn-contact-result" class="wpcn-contact-info"><noscript>Please enable JavaScript</noscript> Loading... </div>

		<form method="post" class="wpcn-contact-form" id="wpcn-contact-form">

			<?php if ( ! empty( $atts['name'] ) || ! empty( $atts['email'] ) || ! empty( $atts['subject'] ) ) : ?>
				<div class="wpcn-contact-left">
			<?php endif; ?>

			<?php if ( ! empty( $atts['name'] ) ) : ?>
				<p>
					<label>
						<?php echo esc_html( $atts['name'] ); ?>
						<br>
						<input type="text" name="wpcn_contact_name" required>
					</label>
				</p>
			<?php endif; ?>

			<?php if ( ! empty( $atts['email'] ) ) : ?>
				<p>
					<label>
						<?php echo esc_html( $atts['email'] ); ?>
						<br>
						<input type="email" name="wpcn_contact_email" required>
					</label>
				</p>
			<?php endif; ?>

			<?php if ( ! empty( $atts['subject'] ) ) : ?>
				<p>
					<label>
						<?php echo esc_html( $atts['subject'] ); ?>
						<br>
						<input type="text" name="wpcn_contact_subject" required>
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
						<textarea name="wpcn_contact_message" rows="6" required></textarea>
					</label>
				</p>

				<p>
					<button type="submit">
						Send
					</button>
				</p>

			</div>
			<input type="text" id="wpcn_contact_website" name="wpcn_contact_website" value="" style="display:none;">
			<input type="hidden" id="wpcn_contact_recaptcha" name="wpcn_contact_recaptcha" value="">
			<?php wp_nonce_field( 'wpcn_contact_send', 'wpcn_contact_nonce' ); ?>

		</form>

		<?php

		return ob_get_clean();
	}
}