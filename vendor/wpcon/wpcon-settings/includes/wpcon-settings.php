<?php
/** 
 * WPConstructor Settings main file.
 *
 * This file handles the settings created with WPConstructor Settings
 * Creator Plugin. 
 *
 * @package    WPConSettings
 * @version    1.0.0 
 * @since      1.0.0 
 * @copyright  © 2024 by WPConstructor
 * @license    
 *
 * GPL-3.0+ http://www.gnu.org/licenses/gpl-3.0.txt
 *
 * This file is part of WPConstructor Settings.
 *
 * WPConstructor Settings is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * WPConstructor Settings is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with WPConstructor Settings. If not, see <https://www.gnu.org/licenses/>.
 */

namespace WPConSettings;

// If this file is called directly, abort.
if ( ! defined( 'WPINC' ) ) {
	die();
}

get_path_constants();
get_version_constant();

/**
 * Retrieves and defines the plugin version constant.
 *
 * This function checks if the version constant is already defined.
 * If not, it retrieves the main plugin file based on the specified
 * plugin directory and extracts the plugin version from the file's
 * metadata. The version is then defined as a constant for use
 * throughout the plugin.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @return void|false Returns void if the version is defined, or false
 *                    if the main plugin file cannot be found.
 *
 * @throws Exception If the main plugin file does not exist or if
 *                   the version cannot be retrieved from the plugin
 *                   data.
 */
function get_version_constant() {
	if ( defined( __NAMESPACE__ . '\\VERSION' ) ) {
		return;
	}
	/**
	 * Gets main plugin file from the plugin directory.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param string $plugin_directory The base directory.
	 * @return string|false The plugin main file.
	 */
	function get_main_plugin_file( $plugin_directory ) {
		// Get all active plugins.
		$active_plugins = get_option( 'active_plugins' );

		// Loop through all active plugins and check if the plugin directory matches.
		foreach ( $active_plugins as $plugin_file ) {
			if ( strpos( $plugin_file, $plugin_directory . '/' ) === 0 ) {
				// This is the main file of the plugin.
				return WP_PLUGIN_DIR . '/' . $plugin_file;
			}
		}

		return false; // Return false if the main plugin file is not found.
	}
	$main_file = get_main_plugin_file( basename( PLUGIN_DIR ) );

	// Gets plugin version.
	if ( ! function_exists( 'get_plugin_data' ) ) {
		require_once ABSPATH . 'wp-admin/includes/plugin.php';
	}
	$plugin_data    = get_plugin_data( $main_file );
	$plugin_version = $plugin_data['Version'];

	// Sets plugin version.
	define( __NAMESPACE__ . '\\VERSION', $plugin_version );
}

/**
 * Gets and defines the path constants for the WPConstructor Settings.
 *
 * This function calculates the full path of the plugin, identifies its root directory,
 * and defines constants for the plugin directory, plugin URL, settings URL, and settings directory.
 * It uses the `__DIR__` magic constant to get the directory of the current file and processes
 * the path to set the relevant constants.
 *
 * If the plugin root directory cannot be determined, the function calls `wp_die()`
 * to halt execution and display an error message.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @return void
 *
 * @throws \Exception If the plugin root directory cannot be determined.
 */
function get_path_constants() {
	$wpcon_full_path = __DIR__;

	// Replace backslash with slash (needed when using Windows).
	$wpcon_full_path = str_replace( '\\', '/', $wpcon_full_path );

	$wpcon_root_directory = 'wp-content/plugins/';

	// Find the position of the plugins directory in the path.
	$wpcon_plugins_pos = strpos( $wpcon_full_path, $wpcon_root_directory );

	if ( false === $wpcon_plugins_pos ) {
		wp_die( 'WPConstructor Settings: Could not get plugin root!' );
	}
	// Find the position of the first '/' after the plugins directory.
	$after_plugins_pos = strpos( $wpcon_full_path, '/', $wpcon_plugins_pos + strlen( $wpcon_root_directory ) );

	if ( false === $after_plugins_pos ) {
		wp_die( 'WPConstructor Settings: Could not get plugin root!' );
	}
	$plugin_dir = substr( $wpcon_full_path, 0, $after_plugins_pos + 1 );
	if ( ! defined( __NAMESPACE__ . '\\PLUGIN_DIR' ) ) {
		define( __NAMESPACE__ . '\\PLUGIN_DIR', $plugin_dir );
	}
	$plugin_url = plugin_dir_url( trailingslashit( $plugin_dir ) . 'index.php' );
	if ( ! defined( __NAMESPACE__ . '\\PLUGIN_URL' ) ) {
		define( __NAMESPACE__ . '\\PLUGIN_URL', $plugin_url );
	}
	$wpcon_settings_url = trailingslashit( plugin_dir_url( \trailingslashit( $plugin_dir ) . 'index.php' ) ) . 'vendor/wpcon/wpcon-settings/';
	if ( ! defined( __NAMESPACE__ . '\\WPCON_SETTINGS_URL' ) ) {
		define( __NAMESPACE__ . '\\WPCON_SETTINGS_URL', $wpcon_settings_url );
	}
	$wpcon_settings_dir = trailingslashit( PLUGIN_DIR ) . 'vendor/wpcon/wpcon-settings/';
	if ( ! defined( __NAMESPACE__ . '\\WPCON_SETTINGS_DIR' ) ) {
		define( __NAMESPACE__ . '\\WPCON_SETTINGS_DIR', $wpcon_settings_dir );
	}
}

/**
 * Enqueues the JavaScripts and styles used for the settings page.
 *
 * This function is responsible for loading the necessary CSS and JavaScript files
 * when the settings page of the plugin is accessed. It conditionally enqueues
 * styles and scripts based on the current page, ensuring that only the relevant
 * files are included to optimize performance.
 *
 * It supports dynamic loading of module-specific styles and scripts,
 * as well as reading CSS and JS handles from JSON files to facilitate
 * modular design and extensibility.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @return void This function does not return any value. It directly enqueues
 *              styles and scripts for the WordPress admin interface.
 *
 * @throws \Exception Throws an exception if there are issues reading the
 *                    JSON files for script or style handles, or if the
 *                    expected directories are not found. Debug logs may
 *                    be generated based on the WP_DEBUG constant.
 */
function enqueue_settings() {

	// Includes plugin php files.
	$files = get_includes( 'php' );
	foreach ( $files as $file ) {
		$include_file = PLUGIN_DIR . ltrim( $file, '/' );
		if ( file_exists( $include_file ) && is_readable( $include_file ) ) {
			require_once $include_file;
		}
	}

	// Include modules php.
	$modules = get_includes( 'modules' );
	foreach ( $modules as $key => $module ) {
		if ( is_array( $module ) ) {
			$module = $key;
		}
		$php_files = glob( WPCON_SETTINGS_DIR . 'modules/' . strtolower( $module ) . '/php/*.php' );
		foreach ( $php_files as $php_file ) {
			if ( 'index.php' !== $php_file ) {
				if ( file_exists( $php_file ) && is_readable( $php_file ) ) {
					require_once $php_file;
				}
			}
		}
	}

	wp_enqueue_style( 'wpcon-settings', WPCON_SETTINGS_URL . 'assets/css/wpcon-settings.css', array(), VERSION );
	// Enqueue jQuery UI CSS.
	wp_enqueue_style( 'jquery-ui-css', WPCON_SETTINGS_URL . 'assets/css/jquery-ui.css', array(), '1.12.1' );

	// Include modules CSS.
	$modules = get_includes( 'modules' );
	foreach ( $modules as $key => $module ) {
		if ( is_array( $module ) ) {
			$module = $key;
		}
		$css_files = glob( WPCON_SETTINGS_DIR . 'modules/' . strtolower( $module ) . '/css/*.css' );
		foreach ( $css_files as $css_file ) {
			$css_url = str_replace( WPCON_SETTINGS_DIR, WPCON_SETTINGS_URL, $css_file );
			$handle  = 'wpcon-settings-' . strtolower( $module ) . '-' . str_replace( '.css', '-css', basename( $css_url ) );
			wp_enqueue_style( $handle, $css_url, array(), VERSION );
		}
	}

	// Enqueue in json defined css handles.
	$modules = get_includes( 'modules' );
	foreach ( $modules as $key => $module ) {
		if ( is_array( $module ) ) {
			$module = $key;
		}
		$json_file = WPCON_SETTINGS_DIR . 'modules/' . strtolower( $module ) . '/json/css-handles.json';
		if ( file_exists( $json_file ) ) {
			// phpcs:ignore
			$json = file_get_contents( $json_file );
			if ( false === $json ) {
				if ( defined( 'WP_DEBUG' ) && WP_DEBUG === true ) {
					// phpcs:ignore
					error_log( 'WPConstructor Settings: Could not read the file: "' . $json_file . '". Please check the file permissions.' );
				}
			} else {
				$json_array = json_decode( $json, true );
				if ( is_array( $json_array ) ) {
					foreach ( $json_array as $handle ) {
						wp_enqueue_style( $handle );
					}
				}
			}
		}
	}

	// Include plugin CSS.
	$files = get_includes( 'css' );
	foreach ( $files as $file ) {
		$css_url = PLUGIN_URL . ltrim( $file, '/' );
		$handle  = 'wpcon-settings-plugin-inc-' . str_replace( '.css', '-css', basename( $css_url ) );
		wp_enqueue_style( $handle, $css_url, array(), VERSION );
	}

	// Enqueue jQuery and jQuery UI.
	wp_enqueue_script( 'jquery-ui-tooltip' );

	wp_enqueue_script( 'wpcon-multi-modals' );
	wp_enqueue_script(
		'wpcon-settings',
		WPCON_SETTINGS_URL . 'assets/js/wpcon-settings.js',
		array(),
		VERSION,
		true
	);

	// Enqueue in json defined handles.
	foreach ( $modules as $key => $module ) {
		if ( is_array( $module ) ) {
			$module = $key;
		}
		$json_file = WPCON_SETTINGS_DIR . 'modules/' . strtolower( $module ) . '/json/js-handles.json';
		if ( file_exists( $json_file ) ) {
			// phpcs:ignore
			$json = file_get_contents( $json_file );
			if ( false === $json ) {
				if ( defined( 'WP_DEBUG' ) && WP_DEBUG === true ) {
					// phpcs:ignore
					error_log( 'WPConstructor Settings: Could not read the file: "' . $json_file . '". Please check the file permissions.' );
				}
			} else {
				$json_array = json_decode( $json, true );
				if ( is_array( $json_array ) ) {
					foreach ( $json_array as $handle ) {
						wp_enqueue_script( $handle );
					}
				}
			}
		}
	}

	$params = false;

	$init_js_done = false;

	// Include modules JavaScript files.
	foreach ( $modules as $key => $module ) {
		if ( is_array( $module ) ) {
			$params = $module;
			$module = $key;
		}
		$js_files = glob( WPCON_SETTINGS_DIR . 'modules/' . strtolower( $module ) . '/js/*.js' );
		foreach ( $js_files as $js_file ) {
			$js_url = str_replace( WPCON_SETTINGS_DIR, WPCON_SETTINGS_URL, $js_file );
			$handle = 'wpcon-settings-' . strtolower( $module ) . '-' . str_replace( '.js', '-js', basename( $js_url ) );
			wp_enqueue_script(
				$handle,
				$js_url,
				array(),
				VERSION,
				true
			);
		}
		if ( is_array( $params ) && isset( $params['config'] ) && ! empty( $params['config'] ) ) {
			$inline_js = '';
			if ( ! $init_js_done ) {
				$inline_js    = '
					if (!window.WPConSettingsModulesConfig){
						window.WPConSettingsModulesConfig = {};
					}
					if (!window.WPConSettingsModulesConfig.' . strtolower( $module ) . '){
						window.WPConSettingsModulesConfig.' . strtolower( $module ) . ' = {};
					}
					';
				$init_js_done = true;
			}
			foreach ( $params['config'] as $param_key => $param_value ) {
				$output_value = '';
				if ( is_string( $param_value ) ) {
					$output_value = '"' . $param_value . '"';
				} elseif ( is_bool( $param_value ) ) {
					$output_value = ( $param_value ? 'true' : 'false' );
				} elseif ( is_numeric( $param_value ) ) {
					$output_value = $param_value;
				}
				$inline_js .= 'window.WPConSettingsModulesConfig.' . strtolower( $module ) . '.' . $param_key . ' = ' . $output_value . ';' . "\n";
			}
			wp_add_inline_script( $handle, $inline_js );
		}
		$params = false;
	}

	// Include plugin JS.
	$files = get_includes( 'js' );
	foreach ( $files as $file ) {
		$js_url = PLUGIN_URL . ltrim( $file, '/' );
		$handle = 'wpcon-settings-plugin-inc-' . str_replace( '.js', '-js', basename( $js_url ) );
		wp_enqueue_script(
			$handle,
			$js_url,
			array(),
			VERSION,
			true
		);
	}
}

define( __NAMESPACE__ . '\\SETTING_SETTINGS', $wpcon_setting_settings );

// Create proper underscore and dash prefixes.
$prefix            = SETTING_SETTINGS['prefix'];
$prefix            = trim( $prefix, '_' );
$prefix            = trim( $prefix, '-' );
$prefix_underscore = str_replace( '-', '_', $prefix ) . '_';
$prefix_dash       = str_replace( '_', '-', $prefix ) . '-';

define( __NAMESPACE__ . '\\PREFIX_UNDERSCORE', $prefix_underscore );
define( __NAMESPACE__ . '\\PREFIX_DASH', $prefix_dash );

/**
 * Gets includes.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @param string $type The type.
 * @return array An array of include type.
 */
function get_includes( $type ) {
	if ( ! isset( SETTING_SETTINGS['include'][ $type ] ) ) {
		return array();
	}
	return SETTING_SETTINGS['include'][ $type ];
}


/**
 * Outputs the tooltip info icon image.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @param string $content The content.
 * @param bool   $ret_output Whether to return the output instead of echoing it.
 *
 * @return string Output of the tooltip html.
 */
function output_tooltip( $content, $ret_output = false ) {
	if ( true === $ret_output ) {
		ob_start(); // Start capturing output.
	}
	?>
	<img tabindex="0" class="wpcon-image-info" src="<?php echo esc_attr( WPCON_SETTINGS_URL ) . '/assets/images/wpcon-info-icon.png'; ?>" title="<?php echo esc_attr( $content ); ?>">
	<?php
	if ( true === $ret_output ) {
		return ob_get_clean(); // Get and clear buffer.
	}
}

/***************************************
 *
 * Section Settings Page
 *
 * *********************************** */

/**
 * Adds a settings page to the WordPress admin menu.
 *
 * Depending on the configuration in the `SETTING_SETTINGS` array, this function adds
 * a submenu page to the specified parent menu in the WordPress admin area.
 * The menu page is accessible to users with the `manage_options` capability.
 *
 * The submenu page is rendered by the `render_settings_page` function within the
 * current namespace.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @global array SETTING_SETTINGS Constant contains settings for the admin page, including the type, parent slug, title, and slug.
 *
 * @return void
 *
 * @hooked admin_menu Adds the settings page to the WordPress admin menu with a priority of 100.
 */
function add_settings_page() {
	if ( 'submenu' === SETTING_SETTINGS['page']['type'] ) {
		add_submenu_page(
			SETTING_SETTINGS['page']['parent_slug'],
			SETTING_SETTINGS['page']['title'],
			SETTING_SETTINGS['page']['menu_title'],
			'manage_options',
			prefix_underscore() . SETTING_SETTINGS['page']['slug'],
			__NAMESPACE__ . '\\render_settings_page'
		);
	} else {
		add_options_page(
			SETTING_SETTINGS['page']['title'],
			SETTING_SETTINGS['page']['menu_title'],
			'manage_options',
			prefix_underscore() . SETTING_SETTINGS['page']['slug'],
			__NAMESPACE__ . '\\render_settings_page'
		);
	}
}
add_action( 'admin_menu', __NAMESPACE__ . '\\add_settings_page', 100 );

/**
 * Renders the settings page for the plugin.
 *
 * This function outputs the HTML structure of the settings page, including
 * the logo, title, form for saving settings, and any applicable tabs for settings sections.
 * The function uses data from predefined constants and settings arrays
 * (like `SETTING_SETTINGS`) to populate dynamic content such as the logo,
 * title, and form fields.
 *
 * - Displays the plugin logo if configured, along with dynamic width and height attributes.
 * - Renders a title, replacing a placeholder `{VERSION}` with the current plugin version.
 * - Handles navigation tabs if more than one settings section is present.
 * - Displays notices or errors after saving settings using `settings_errors()`.
 * - Includes a saving animation when submitting the form.
 * - Outputs the security fields and settings fields using `settings_fields()` and `do_settings_sections()`.
 * - Finally, a submit button is rendered to save the settings.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @return void
 */
function render_settings_page() {
	?>
	<div class="wrap wpcon-s-wrapper">
		<div id="wpcon-s-main-title">
			<?php
			if ( ! empty( SETTING_SETTINGS['logo']['src'] ) ) {
				$alt = '';
				if ( ! empty( SETTING_SETTINGS['logo']['alt'] ) ) {
					$alt = ' alt="' . esc_attr( SETTING_SETTINGS['logo']['alt'] ) . '"';
				}
				$size = '';
				if ( ! empty( SETTING_SETTINGS['logo']['width'] ) && empty( SETTING_SETTINGS['logo']['height'] ) ) {
					$size = ' style="width:' . SETTING_SETTINGS['logo']['width'] . 'px;"';
				} elseif ( ! empty( SETTING_SETTINGS['logo']['height'] ) && empty( SETTING_SETTINGS['logo']['width'] ) ) {
					$size = ' style="height:' . SETTING_SETTINGS['logo']['height'] . 'px;"';
				} elseif ( ! empty( SETTING_SETTINGS['logo']['width'] ) && ! empty( SETTING_SETTINGS['logo']['height'] ) ) {
					$size = ' style="width:' . SETTING_SETTINGS['logo']['width'] . 'px;height:' . SETTING_SETTINGS['logo']['height'] . 'px;"';
				}
				?>
				<img src="<?php echo esc_url( PLUGIN_URL . SETTING_SETTINGS['logo']['src'] ); ?>"<?php /* phpcs:ignore */ echo $size;echo $alt;?>>
				<?php
			}
			$margin_left = '';
			if ( ! empty( SETTING_SETTINGS['title_margin_left'] ) ) {
				$margin_left = ' style="margin-left:' . esc_attr( SETTING_SETTINGS['title_margin_left'] ) . 'px"';
			}
			?>
			<h1<?php /* phpcs:ignore */ echo $margin_left; ?>><?php echo wp_kses_post( str_replace( '{VERSION}', VERSION, SETTING_SETTINGS['title'] ) ); ?></h1>
		</div> <!-- wpcon-s-main-title -->
		<div id="wpcon-s-notices" style="display:none">
			<?php \settings_errors(); // Show any saved messages. ?>
		</div>
		<div id="wpcon-s-saving" style="display:none"><h2><?php /* translators: dot anim . .. ... for %s*/ echo wp_kses_post( sprintf( __( 'Saving your changes%s', 'wpcon-comments' ), '<span id="wpcon-s-saving-dot-anim">...</span>' ) ); ?></h2></div>
		<form id="wpcon-s-form" method="post" action="options.php">
			<?php
			\settings_fields( prefix_underscore() . 'settings' ); // Outputs security fields.
			$has_tabs = count( SETTING_SETTINGS['tabs'] ) > 1;
			if ( $has_tabs ) {
				?>
				<h2 class="nav-tab-wrapper">
					<?php
					$first = true;
					foreach ( SETTING_SETTINGS['tabs'] as $tab_data ) {
						$active_class = ' nav-tab-active';
						if ( false === $first ) {
							$active_class = '';
						} else {
							$first_id = prefix_dash() . $tab_data['id'];
						}
						$first = false;
						$id    = prefix_dash() . $tab_data['id'];
						$label = $tab_data['label'];
						?>
						<a href="#<?php echo esc_attr( $id ); ?>" class="nav-tab<?php echo esc_attr( $active_class ); ?>"><?php echo wp_kses_post( $label ); ?></a>
						<?php
					}
					?>
				</h2>
				<div class="tab-content">
					<div id="<?php echo esc_attr( $first_id ); ?>" class="tab-pane active">
				<?php
			}
			\do_settings_sections( prefix_underscore() . 'settings' ); // Outputs settings sections and fields.
			echo "\n" . '</div> <!-- wpcon-section -->'; // End div of last section.
			if ( $has_tabs ) {
				echo "\n" . '</div> <!-- tab-pane -->'; // End div of last tab pane.
				echo "\n" . '</div> <!-- tab-content -->' . "\n"; // End div of tab-content div.
			}
			\submit_button(); // Outputs save settings button.
			?>
		</form> 
	</div> <!-- wrap -->
	<?php
}

/**
 * Check if section id has last section.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @param string $section_id The section id.
 * @return bool True if has last section.
 */
function has_last_section( $section_id ) {
	foreach ( SETTING_SETTINGS['tabs'] as $tabs ) {
		if ( ! isset( $tabs['sections'] ) ) {
			continue;
		}
		foreach ( $tabs['sections'] as $section_id_key => $section_data ) {
			if ( $section_id_key === $section_id ) {
				return false;
			} else {
				return true;
			}
		}
	}
	return false;
}

/**
 * Determines if the given section ID has a tab before.
 *
 * This function loops through the available tabs and their sections,
 * checking if the provided section ID exists within a tab. It returns
 * true if the section ID is found in a tab other than the first one,
 * and false if the section ID is found in the first tab or not at all.
 *
 * @since 1.0.0
 * @version 1.0.0
 *
 * @param string $section_id The ID of the section to check.
 * @return bool True if the section ID is found in a tab other than the first, false otherwise.
 */
function has_last_tab( $section_id ) {
	$tab_counter = 0;
	foreach ( SETTING_SETTINGS['tabs'] as $tabs ) {
		++$tab_counter;
		if ( ! isset( $tabs['sections'] ) ) {
			continue;
		}
		foreach ( $tabs['sections'] as $section_id_key => $section_data ) {
			if ( $section_id_key === $section_id && $tab_counter > 1 ) {
				return true;
			}
			if ( $section_id_key === $section_id && 1 === $tab_counter ) {
				return false;
			}
		}
	}
	return false;
}

/**
 * Checks if the given section is the first section within any tab.
 *
 * Iterates through all tabs in the `SETTING_SETTINGS` array, checks each tab's sections,
 * and verifies whether the provided section ID corresponds to the first section of any tab.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @param string $section_id The section ID to check if it is the first section in any tab.
 *
 * @return bool True if the given section ID is the first section in any tab, false otherwise.
 */
function is_first_section_in_tab( $section_id ) {
	foreach ( SETTING_SETTINGS['tabs'] as $tabs ) {
		$section_counter = 0;
		if ( ! isset( $tabs['sections'] ) ) {
			continue;
		}
		foreach ( $tabs['sections'] as $section_id_key => $section_data ) {
			++$section_counter;
			if ( $section_id_key === $section_id && 1 === $section_counter ) {
				return true;
			}
		}
	}
	return false;
}


/**
 * Retrieves the tab ID associated with a given section ID.
 *
 * This function loops through the `SETTING_SETTINGS['tabs']` to find the tab
 * containing the specified section ID. If found, it returns the tab ID prefixed
 * with a dash (from the `prefix_dash()` function). If the section ID is not found,
 * it returns `false`.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @param string $section_id The ID of the section for which the tab ID is being retrieved.
 *
 * @return string|false The prefixed tab ID if found, or `false` if no matching section ID is found.
 */
function get_tab_id( $section_id ) {
	foreach ( SETTING_SETTINGS['tabs'] as $tabs ) {
		if ( ! isset( $tabs['sections'] ) ) {
			continue;
		}
		foreach ( $tabs['sections'] as $section_id_key => $section_data ) {
			if ( $section_id_key === $section_id ) {
				return prefix_dash() . $tabs['id'];
			}
		}
	}
	return false;
}

/**
 * Renders the HTML output for a settings section.
 *
 * This function handles the output of section divs, headings, tooltips,
 * and settings fields. It closes and opens divs for different sections and tabs
 * based on the section's context (first section, last section, has last tab, etc.).
 *
 * If the section contains tooltip data, it adds a tooltip class and outputs
 * the relevant tooltip. If the section has additional HTML data (`section_html`),
 * it renders the associated settings fields.
 *
 * A hidden input is added for the section to ensure form submission includes
 * section data unless explicitly disabled (`no_save_settings`).
 *
 * @since 1.0.0
 * @version 1.0.0
 *
 * @param string $section_id The section ID used to identify the current settings section.
 *
 * @return void
 */
function section_callback( $section_id ) {
	if ( has_last_section( $section_id ) ) {
		echo "\n" . '</div> <!-- end section div -->' . "\n"; // End div of last settings section.
	}
	$is_first_section_in_tab = is_first_section_in_tab( $section_id );
	if ( has_last_tab( $section_id ) && $is_first_section_in_tab ) {
		echo "\n" . '</div> <!-- end tab section -->' . "\n"; // End of tab section.
	}
	if ( has_last_tab( $section_id ) && $is_first_section_in_tab ) {
		$tab_id = get_tab_id( $section_id );
		echo "\n" . '<div id="' . esc_attr( $tab_id ) . '" class="tab-pane">' . "\n";
	}
	echo '<div class="wpcon-s-settings-section">' . "\n";
	$section_data  = get_section_data( $section_id );
	$tooltip_class = '';
	$has_tooltip   = false;
	if ( ! empty( $section_data['tooltip'] ) ) {
		$tooltip_class = ' wpcon-s-with-tooltip';
		$has_tooltip   = true;
	}
	echo '<h2 class="wpcon-s-section-heading' . esc_attr( $tooltip_class ) . '">' . wp_kses_post( $section_data['title'] );
	if ( $has_tooltip ) {
		output_tooltip( $section_data['tooltip'] );
	}
	echo '</h2>' . "\n";
	if ( isset( $section_data['section_html'] ) ) {
		foreach ( $section_data['section_html'] as $section_html ) {
			render_setting( $section_html, $section_id, false );
		}
	}
	if ( ! isset( $section_data['no_save_settings'] ) || ( isset( $section_data['no_save_settings'] ) && false === $section_data['no_save_settings'] ) ) {
		echo '<input type="hidden" name="' . esc_attr( prefix_underscore() . $section_id ) . '[]" value="">' . "\n";
	}
}

/**
 * Retrieves the data for a specific section.
 *
 * This function searches through the tabs and sections defined in the
 * SETTING_SETTINGS constant to find and return the data associated
 * with the given section ID.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @param string $section_id The unique identifier of the section to retrieve.
 *
 * @return array|false An array containing the section data if found, or false if the section ID does not exist.
 */
function get_section_data( $section_id ) {
	foreach ( SETTING_SETTINGS['tabs'] as $tab_data ) {
		if ( ! isset( $tab_data['sections'] ) ) {
			continue;
		}
		foreach ( $tab_data['sections'] as $section_id_key => $section_data ) {
			if ( $section_id_key === $section_id ) {
				return $section_data;
			}
		}
	}
	return false;
}

/**
 * Renders a specific field within a section.
 *
 * This function generates the HTML for a field based on the settings data
 * associated with the specified section and field number. It checks if the field
 * contains a `radio` or `checkbox` type to determine if a 0.5 indentation should be added.
 *
 * @since 1.0.0
 * @version 1.0.0
 *
 * @param string $section_id The ID of the section containing the field.
 * @param int    $field_n    The index of the field to render from the section's data.
 *
 * @return void
 */
function render_field( $section_id, $field_n ) {
	$section_data  = get_section_data( $section_id );
	$settings_data = $section_data['fields'][ $field_n ]['settings'];
	$add_05_indent = false;
	foreach ( $settings_data as $setting ) {
		if ( 'radio' === $setting['type'] || 'checkbox' === $setting['type'] ) {
			$add_05_indent = true;
			break;
		}
	}
	?>
	<table class="wpcon-s-section-table">
	<?php
	foreach ( $settings_data as $setting ) {
		echo '<tr>' . "\n";
		render_setting( $setting, $section_id, $add_05_indent );
		echo '</tr>' . "\n";
	}
	?>
	</table><!-- wpcon-s-seciont-table -->
	<?php
}

/**
 * Renders and outputs a single setting based on its type.
 *
 * This function handles various setting types, such as HTML, paragraphs, checkboxes, radios, text inputs, select boxes,
 * and dynamic settings. The rendering is done by checking the `type` key in the `$setting` array and calling the appropriate
 * output method. Additionally, it supports indentation for certain types (like radios and checkboxes).
 *
 * @since 1.0.0
 * @version 1.0.0
 *
 * @param array  $setting      The array representing a single setting. It should include keys such as 'type', 'html',
 *                             'content', 'function', and 'indent', among others, depending on the setting type.
 * @param string $section_id   The ID of the section this setting belongs to, used for grouping related settings.
 * @param bool   $add_05_indent Whether to add 0.5 indent for inputs like radio buttons or checkboxes. Default is `false`,
 *                              but can be toggled based on the `$setting['indent']` property.
 *
 * @return void
 */
function render_setting( $setting, $section_id, $add_05_indent ) {
	echo '<td class="wpcon-s-td-left">' . "\n";
	$vars    = get_input_vars( $setting, $section_id, 'noAdd' );
	$name    = $vars[1];
	$value   = $vars[2];
	$checked = $vars[3];
	$tooltip = '';
	if ( isset( $setting['tooltip'] ) ) {
		$tooltip = output_tooltip( $setting['tooltip'], true );
	}
	if ( isset( $setting['indent'] ) && 0 === $setting['indent'] ) {
		$add_05_indent = false;
	}
	switch ( $setting['type'] ) {
		case 'html':
			// phpcs:ignore
			echo $setting['html'] . $tooltip;
			break;
		case 'p':
			$class_html  = '';
			$class_array = array();
			if ( $add_05_indent ) {
				$class_array[] = 'wpcon-s-indent-0-5';
			}
			$atts_html = get_atts_html_array( $setting, $class_array );
			// phpcs:ignore
			echo '<p' . $atts_html . '>' . wp_kses_post( $setting['content'] ) . $tooltip . '</p>';
			break;
		case 'checkbox':
		case 'radio':
			output_input( $setting, $name, $checked, $tooltip );
			break;
		case 'text':
			output_input_text( $setting, $section_id, $value, $name, $add_05_indent, $tooltip );
			break;
		case 'select':
			output_select( $setting, $value, $name, $section_id, $add_05_indent, $tooltip );
			break;
		case 'dynamic':
			$function = $setting['function'];
			if ( strpos( $function, '.' ) !== false ) {
				$pieces   = explode( '.', $function, 2 );
				$module   = ucfirst( $pieces[0] );
				$function = 'WPConSettings\\Modules\\' . $module . '\\' . $pieces[1];
			}
			if ( function_exists( $function ) ) {
				$function_settings = $function( $setting, $vars, $section_id, $add_05_indent );
				if ( is_array( $function_settings ) ) {
					foreach ( $function_settings as $setting ) {
						render_setting( $setting, $section_id, $add_05_indent );
					}
				}
			}
			break;
		case 'button':
			output_button( $setting, $tooltip );
			break;
	}
	echo '</td>' . "\n";
}

/**
 * Outputs a button with the given settings.
 *
 * This function generates a button element based on the attributes provided
 * in the `$setting` array. The button's attributes are processed through
 * `get_atts_html_array()` and its label is safely escaped with `wp_kses_post()`.
 *
 * @since 1.0.0
 * @version 1.0.0
 *
 * @param array  $setting {
 *      The settings array for the button.
 *
 *     @type string $label Optional. The label to be displayed on the button. Defaults to an empty string.
 *     @type array  $attributes Optional. Additional HTML attributes for the button.
 * }
 * @param string $tooltip The tooltip content to be displayed with the button.
 * @return void This function directly outputs the HTML for the button.
 */
function output_button( $setting, $tooltip = '' ) {
	$atts_html = get_atts_html_array( $setting );
	$label     = '';
	if ( isset( $setting['label'] ) ) {
		$label = $setting['label'];
	}
	// phpcs:ignore
	echo '<button type="button"' . $atts_html . '>' . wp_kses_post( $label ) . '</button>' . $tooltip;
}

/**
 * Converts an associative array of attributes into a valid HTML string.
 *
 * This function loops through an associative array of HTML attributes (where the
 * keys represent attribute names and the values represent their values) and
 * generates a properly formatted HTML attribute string.
 *
 * @since 1.0.0
 * @version 1.0.0
 *
 * @param array $atts_array An associative array where keys are attribute names and values are attribute values.
 * @return string A string of HTML attributes formatted as `key="value"` pairs, ready to be used in an HTML tag.
 */
function get_atts_html( $atts_array ) {
	$atts_html = '';
	foreach ( $atts_array as $key => $value ) {
		$atts_html .= $key . '="' . esc_attr( $value ) . '" ';
	}
	if ( '' !== $atts_html ) {
		$atts_html = trim( $atts_html );
		$atts_html = ' ' . $atts_html;
	}
	return $atts_html;
}

/**
 * Generates an HTML attributes string from an array of attributes.
 *
 * This function takes an associative array with an 'atts' key containing attributes
 * and combines any additional classes passed into the 'class' attribute. It returns
 * a string of HTML attributes ready to be used in an HTML tag.
 *
 * @since 1.0.0
 * @version 1.0.0
 *
 * @param array $arr     The array containing the 'atts' key for attributes.
 *                       If the 'atts' key has a 'class' value, it will be merged
 *                       with the $classes array.
 * @param array $classes Optional. Additional classes to add to the 'class' attribute.
 *                       Default is an empty array.
 *
 * @return string The generated HTML attributes string. If no attributes are provided,
 *                an empty string is returned.
 */
function get_atts_html_array( $arr, $classes = array() ) {
	$atts_html = '';
	if ( isset( $arr['atts'] ) ) {
		if ( isset( $arr['atts']['class'] ) && ! empty( $arr['atts']['class'] ) && count( $classes ) > 0 ) {
			$classes[]            = $arr['atts']['class'];
			$arr['atts']['class'] = implode( ' ', $classes );
		} elseif ( count( $classes ) > 0 ) {
			$arr['atts']['class'] = implode( ' ', $classes );
		}
		$atts_html = get_atts_html( $arr['atts'] );
	} elseif ( count( $classes ) > 0 ) {
		$class_names = implode( ' ', $classes );
		$atts_html   = get_atts_html( array( 'class' => $class_names ) );
	}
	return $atts_html;
}

/**
 * Gets the input variables for a given setting and section.
 *
 * This function retrieves options from the WordPress database for a specific
 * section, handles the 'add' mode by prepending additional settings, and
 * processes both associative and numerical arrays to generate the input
 * variables, including the option values, input name, and checked state.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @param array  $setting    The setting array that defines input parameters such as 'type', 'value', and optionally 'key'.
 *                           The array can include:
 *                           - 'type'  (string)   The type of input (e.g., 'text', 'select').
 *                           - 'value' (mixed)    The default or selected value.
 *                           - 'key'   (string)   (Optional) The associative key to use for fetching options.
 *                           - 'add'   (array)    (Optional) An array of additional settings, processed if 'add' mode is active.
 * @param string $section_id The ID of the section from which to retrieve or store options.
 *                           This value is used as a prefix for the option name.
 * @param string $mode       The mode of processing, either 'noAdd' or 'add'. If 'add', the function prepends additional settings.
 *                           Defaults to 'noAdd'.
 *
 * @return array|false Returns an array containing:
 *                     - [0] (array)  $options: The settings options retrieved from the database.
 *                     - [1] (string) $name: The HTML 'name' attribute for the input field.
 *                     - [2] (mixed)  $value: The value to be used for the input field.
 *                     - [3] (string) $checked: The 'checked' attribute for radio or checkbox inputs if applicable.
 *                     - [4] (string) $type: The input type (e.g., 'text', 'select').
 *                     If in 'add' mode and 'add' settings are empty, returns false.
 */
function get_input_vars( $setting, $section_id, $mode = 'noAdd' ) {

	// Get settings options with default empty array if not set.
	$options = get_option( prefix_underscore() . $section_id, array() );

	// Handle prepend setting.
	if ( 'add' === $mode ) {
		if ( isset( $setting['add'] ) && ! empty( $setting['add'] ) ) {
			$setting = $setting['add'];
		} else {
			return false;
		}
	}

	// Set default value.
	$type = $setting['type'];
	if ( ! isset( $setting['value'] ) ) {
		$value = '';
	} else {
		$value = $setting['value'];
	}
	$checked = '';

	// Handle associative arrays.
	if ( isset( $setting['key'] ) && ! empty( $setting['key'] ) ) {
		$setting_key = $setting['key'];
		$name        = prefix_underscore() . $section_id . '[' . $setting_key . ']';
		$value       = '';
		if ( isset( $options[ $setting_key ] ) ) {
			$value = $options[ $setting_key ];
			if ( isset( $setting['value'] ) && $setting['value'] === $options[ $setting_key ] ) {
				$checked = ' checked="checked"';
			}
		}

		// Handle numerical arrays.
	} else {
		$name    = prefix_underscore() . $section_id . '[]';
		$options = get_option( prefix_underscore() . $section_id, array() );
		if ( 'select' !== $type || 'add' === $mode ) {
			foreach ( $options as $key => $option_value ) {
				if ( is_numeric( $key ) && isset( $setting['value'] ) && $setting['value'] === $option_value ) {
					$checked = ' checked="checked"';
					break;
				}
			}

			// Handle type select.
		} else {
			$value = '';
			foreach ( $setting['values'] as $select_value => $text ) {
				foreach ( $options as $key => $option_value ) {
					if ( is_numeric( $key ) && $select_value === $option_value ) {
						$checked = ' checked="checked"';
						$value   = $select_value;
						break;
					}
				}
			}
		}
	}
	return array(
		$options,
		$name,
		$value,
		$checked,
		$type,
	);
}

/**
 * Outputs an HTML `<select>` element with its corresponding options, and optionally adds a checkbox or radio button.
 *
 * This function generates and outputs a `<select>` element with its options, based on the provided settings. It also optionally
 * prepends a checkbox or radio button if the `add` setting is present. Additional classes and HTML attributes can be included
 * via the `get_atts_html_array` function.
 *
 * @since 1.0.0
 * @version 1.0.0
 *
 * @param array  $setting       The array containing settings for the select element, including the label and available values.
 *                              - 'label'  => (string) The label for the select element.
 *                              - 'values' => (array) Key-value pairs where keys are the option values and values are the display text.
 *                              - 'add'    => (optional) If set, additional input (checkbox or radio) will be prepended.
 * @param string $value         The value that should be selected in the `<select>` dropdown.
 * @param string $name          The `name` attribute for the `<select>` element.
 * @param string $section_id    The ID of the section this element belongs to.
 * @param bool   $add_05_indent Whether to add an indentation class (`wpcon-s-indent-0-5`) if applicable.
 * @param string $tooltip      Optional. Tooltip HTML to display next to the field.
 *
 * @return void
 */
function output_select( $setting, $value, $name, $section_id, $add_05_indent, $tooltip = '' ) {
	$vars           = output_start( $setting, $section_id, $add_05_indent );
	$atts_html      = $vars[0];
	$label_end_done = $vars[1];

	// Output select.

	// phpcs:ignore
	echo ' <select' . $atts_html . ' name="' . esc_attr( $name ) . '">' . "\n";
	foreach ( $setting['values'] as $value_key => $text ) {
		$selected = '';
		if ( $value_key === $value ) {
			$selected = ' selected="selected"';
		}
		// phpcs:ignore
		echo '<option value="' . esc_attr( $value_key ) . '"' . $selected . '>' . esc_html( $text ) . '</option>' . "\n";
	}
	echo '</select>' . "\n";
	// phpcs:ignore
	echo $tooltip;
	echo '</p>' . "\n";
}

/**
 * Output the start of the select or text.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @param array  $setting The setting array.
 * @param string $section_id The section id.
 * @param bool   $add_05_indent If indent true (There are checkboxes or radios).
 * @param array  $class_array The classes to add.
 * @param string $label_id The id for the label for attribute.
 * @return array [0] The html attributes [1] If there is an add.
 */
function output_start( $setting, $section_id, $add_05_indent, $class_array = array(), $label_id = '' ) {
	output_p( $setting, $section_id, $add_05_indent );
	$add_done = output_add( $setting, $section_id );
	if ( '' !== $label_id ) {
		// phpcs:ignore	
		echo '<label for="' . $label_id . '">' . "\n";
	}
	echo wp_kses_post( $setting['label'] );
	if ( '' !== $label_id ) {
		// phpcs:ignore	
		echo '</label>' . "\n";
	}
	echo '</p></td><td class="wpcon-s-td-right" style="display: flex; align-items: center; gap: 6px;">';
	if ( $add_done ) {
		$class_array[] = 'wpcon-s-add-input';
	}
	$atts_html = get_atts_html_array( $setting, $class_array );
	return array( $atts_html, $add_done );
}

/**
 * Outputs the open p tag.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @param array  $setting The setting array.
 * @param string $section_id The setting if.
 * @param bool   $add_05_indent The indention if there are checkboxes or radios.
 *
 * @return void
 */
function output_p( $setting, $section_id, $add_05_indent ) {
	$class_html = '';
	$is_add     = is_add( $setting, $section_id );
	if ( $add_05_indent && false === $is_add ) {
		$class_html = ' class="wpcon-s-indent-0-5"';
	}
	// phpcs:ignore
	echo '<p' . $class_html . '>' . "\n";	
}

/**
 * Outputs the add (prepend checkbox or radio).
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @param array  $setting The setting array.
 * @param string $section_id The section id.
 * @param array  $class_array The classes to add.
 * @return bool True if there was an add, else false.
 */
function output_add( $setting, $section_id, $class_array = array() ) {
	$add_vars = get_input_vars( $setting, $section_id, 'add' );
	if ( false !== $add_vars ) {
		$add_name      = $add_vars[1];
		$add_value     = $add_vars[2];
		$add_checked   = $add_vars[3];
		$add_type      = $add_vars[4];
		$class_array[] = 'wpcon-s-add';
		$atts_html     = get_atts_html_array( $setting['add'], $class_array );
		// phpcs:ignore
		echo '<input' . $atts_html . ' name="' . esc_attr( $add_name ) . '" type="' . esc_attr( $add_type ) . '" value="' . esc_attr( $add_value ) . '"' . $add_checked . '>';
		return true;
	}
	return false;
}

/**
 * Checks if there is an add.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @param array  $setting The setting array.
 * @param string $section_id The section id.
 *
 * @return bool True if there is an add otherwise false.
 */
function is_add( $setting, $section_id ) {
	$add_vars = get_input_vars( $setting, $section_id, 'add' );
	if ( false === $add_vars ) {
		return false;
	}
	return true;
}

/**
 * Outputs an HTML input tag for radio buttons and checkboxes.
 *
 * This function outputs an input element with attributes specified in the
 * `$setting` array. It is intended for rendering radio and checkbox inputs.
 *
 * @since 1.0.0
 * @version 1.0.0
 *
 * @param array  $setting An array containing the input attributes such as type, value, and label.
 * @param string $name    The name attribute of the input tag.
 * @param string $checked The checked attribute (e.g., 'checked="checked"' for checked inputs, or an empty string if not checked).
 * @param string $tooltip Optional. Tooltip HTML to display next to the field.
 *
 * @return void
 */
function output_input( $setting, $name, $checked = '', $tooltip = '' ) {
	$type      = $setting['type'];
	$value     = $setting['value'];
	$label     = $setting['label'];
	$atts_html = get_atts_html_array( $setting );
	// phpcs:ignore
	echo '<label><input name="' . esc_attr( $name ) . '"' . $atts_html . ' type="' . esc_attr( $type ) . '" value="' . esc_attr( $value ) . '"' . $checked . '>' . wp_kses_post( $label ) . '</label>' . $tooltip ;
}

$wpcon_label_id_counter = 0;

/**
 * Outputs an input field of type "text" with optional associated radio or checkbox.
 *
 * @param array  $setting        The setting array which includes attributes such as label and additional inputs.
 *                               Expected keys:
 *                               - 'label' (string): The label for the text input.
 *                               - 'add' (array): Additional settings for an extra input field (optional).
 * @param string $section_id     The section ID, used for retrieving additional variables or context.
 * @param string $value          The value for the text input field.
 * @param string $name           The name attribute for the text input field.
 * @param bool   $add_05_indent  Whether to add a CSS class for indentation (`true` for adding `wpcon-s-indent-0-5` class).
 * @param string $tooltip        Optional. Tooltip HTML to display next to the field.
 *
 * @return void
 */
function output_input_text( $setting, $section_id, $value, $name, $add_05_indent, $tooltip = '' ) {
	global $wpcon_label_id_counter;
	++$wpcon_label_id_counter;
	$label_id       = 'wpcon-label-' . $wpcon_label_id_counter;
	$vars           = output_start( $setting, $section_id, $add_05_indent, array(), $label_id );
	$atts_html      = $vars[0];
	$label_end_done = $vars[1];

	// Output text input field.
	// phpcs:ignore
	echo ' <input id="' . $label_id . '" style="flex: 1;" ' . $atts_html . ' name="' . esc_attr( $name ) . '" type="text" value="' . esc_attr( $value ) . '">';
	// phpcs:ignore
	echo str_replace( 'class="', 'class="wpcon-image-info-flex ', $tooltip );
}

/***************************************
 *
 * Section Helper Functions
 *
 * *********************************** */

/**
 * Returns underscore prefix.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @return string The underscore prefix.
 */
function prefix_underscore() {
	return PREFIX_UNDERSCORE;
}

/**
 * Returns dash prefix.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @return string The dash prefix.
 */
function prefix_dash() {
	return PREFIX_DASH;
}
