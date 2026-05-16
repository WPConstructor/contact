/* global WPConMultiModals, DOMParser */

/**
 * @file This is the WPconstructor Multi Modals JavaScript file and is used for
 * handling multiple modals (multiple pop-up windows in a browser).
 *
 * @version 0.9.3
 * @since 1.0.0
 *
 * @author WPConstructor
 * @copyright © 2024 by WPConstructor
 * @see https://WPConstructor.com/codes/wpcon-multi-modals-documentation/
 * @license
 *
 * MIT License : https://opensource.org/licenses/MIT
 *
 * Copyright (c) 2024 WPConstructor https://WPConstructor.com
 *
 * If you're using the WPConstructor Multi Modals Code in your project,
 * please consider donating a minimum of $10 to support the creator, especially
 * if it's being used in production. Donations are optional if you're only testing
 * the code. To contribute, visit:
 * https://WPConstructor.com/donate?product=wpcon-multi-modals.
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 * Credits:
 *
 * Close ellipse SVG vector by https://www.figma.com/@thinkcly?ref=svgrepo.com
 * Konstantin Filatov in CC Attribution License via https://www.svgrepo.com/
 * SVG Repo.
 *
 * August 2024:
 *
 * Added: <circle cx="12" cy="12" r="12" fill="{bgcolor}"/>
 * Changed: width="800px" height="800px" to width="{size}" height="{size}"
 * Changed: fill="#0F0F0F" to fill="{color}"
 *
 * Close circle SVG vector by https://github.com/lusaxweb/iconsax?ref=svgrepo.com Iconsax
 * in MIT License via https://www.svgrepo.com/ SVG Repo.
 *
 * August 2024:
 *
 * Changed: width="800px" height="800px" to width="{size}" height="{size}"
 * Changed: fill="#292D32" to fill="{bgcolor}"
 * Changed: fill="#292D32" to fill="{color}"
 * Changed: opacity="0.4" to opacity="1"
 */

/*
 * Enforce strict mode to catch common coding errors and "unsafe" actions
 * (e.g., defining global variables by mistake).
 */
'use strict';

/**
 * Already loaded checks.
 *
 * Checks for already loaded WPconstructor Multi Modals File and stops
 * the script if same version or lower version has been loaded.
 *
 *
 * @since 1.0.0
 */
if (window.WPConMultiModals !== undefined) {
	const currentVersion = '0.9.3';

	// Compaires loaded version with this version.
	const compaire = WPConMultiModals.versionCompare(
		WPConMultiModals.version,
		currentVersion
	);
	// Loaded version has the same version.
	if (compaire === 0) {
		throw new Error(
			'This error can be ignored (it just stops the script). Using already loaded WPconstructor Multi Modals (JavaScrip) File (with same version [' +
				WPConMultiModals.version +
				']). Consider using wpcon-multi-modals-loader.php to enqueue WPCon Multi Modals to prevent this issue from occurring.'
		);
	}
	// Loaded version has a greater version.
	if (compaire === 1) {
		throw new Error(
			'This error can be ignored (it just stops the script). Using newer WPconstructor Multi Modals (JavaScrip) File. (' +
				WPConMultiModals.version +
				'). Consider using wpcon-multi-modals-loader.php to enqueue WPCon Multi Modals to prevent this issue from occurring.'
		);
	}
	window.WPConMMHighestVersion = currentVersion;
}

/**
 * The definition of the object module of WPconstructor Multi Modals.
 *
 * Here come methods and properties which are used for
 * the WPconstructor Multi Modals.
 *
 * @version 1.0.0
 * @since 1.0.0
 */

/*
SECTIONS TABLE OF CONTENTS
==========================
 1. Init Section
 2. Configuration Section
 3. Settings Section
 4. Open Section
 5. Close Section
 6. Files and Paths Section
 7. Keys Section
 8. Clicking Section
 9. Errors Section
10. HTML Section
*/

window.WPConMultiModals = {
	/**************************************************
	 *                1. Init Section                 *
	 **************************************************/

	/**
	 * The current version of WPConMultiModals.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {string}
	 */
	version: '0.9.3',

	/**
	 * Compare two version numbers (e.g., "1.2.3" and "1.2.4").
	 *
	 * @param {string} version1 The first version string to compare.
	 * @param {string} version2 The second version string to compare.
	 * @return {number} Returns 0 if the versions are equal, 1 if version1 is greater, and -1 if version2 is greater.
	 */
	versionCompare(version1, version2) {
		const v1Parts = version1.split('.').map(Number);
		const v2Parts = version2.split('.').map(Number);

		const length = Math.max(v1Parts.length, v2Parts.length);

		for (let i = 0; i < length; i++) {
			const v1 = v1Parts[i] || 0;
			const v2 = v2Parts[i] || 0;

			if (v1 > v2) {
				return 1;
			}
			if (v1 < v2) {
				return -1;
			}
		}

		return 0;
	},

	/**
	 * Init
	 *
	 * Initializes the WPconstructor Multi Modals.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return {void}
	 */
	init() {
		// Initialize only the latest version of WPCon Multi Modals.
		if (this.version !== window.WPConMMHighestVersion) {
			return;
		}
		/*
		 * Handles multiple inits of multiple WPconstructor Multi Modals scripts
		 * loading. Returns if a WPconstructor Multi Modals script has already
		 * done the initialization.
		 */
		if (window.WPConMMInitDone === true) {
			return;
		}
		window.WPConMMInitDone = true;

		// Sets the dafaut configurations.
		this.setDefaultConfigs();

		// Waits till Iframes have been set.
		setTimeout(() => {
			this.initAllKeyEvents();
		}, 3000);
		// Adds the main WPconstructor Multi Modals CSS to the head.
		this.addCSSFile('wpcon-multi-modals.css');
		this.initBlockPageWindowResizeCustomizer();
		this.initInnerContentWindowResize();
	},

	/**************************************************
	 *          2. Configuration Section              *
	 **************************************************/

	/**
	 * Configurations.
	 *
	 * Holds the values of the configurations. Gets set first with the default
	 * values fron setDefaultConfigs method. Then it can be changed with the
	 * setConfig method.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {Object}
	 */
	configs: {},

	/**
	 * Default configurations.
	 *
	 * Default configuration object, initialized when the page loads.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {Object}
	 */
	defaultConfigs: {
		// Duration during which the ESC key is disabled after it has been pressed.
		blockESCKey: 1000,
		// Fade-in duration for the block page.
		blockpageFadeIn: 300,
		// Fade-out duration for the block page.
		blockpageFadeOut: 200,
		// Enable / disable fading of the block page.
		blockPageFade: true,
		// Delay before allowing the modal to close after it is opened.
		blockClose: 1000,
		/*
		 * Duration for which the space and enter keys are disabled after a
		 * modal is opened.
		 */
		lockKeys: 1000,
		/**
		 * Block page background CSS.
		 */
		blockPageBackgroundColor: 'rgba(0,0,0,0.5)',
	},

	/**
	 * Sets default configurations.
	 *
	 * Sets the default configurations at the beginning (when page has loaded)
	 * called from the init method.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return {void}
	 */
	setDefaultConfigs() {
		for (const key in this.defaultConfigs) {
			this.setConfig(key, this.defaultConfigs[key], 'init');
		}
	},

	/**
	 * Sets a config.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} key   The key of the config to set.
	 * @param {*}      value The value of the config with the key to set.
	 * @param {string} init  'init' if doing init that values do not get overwriden.
	 *                       'noInit' (default) for user set config.
	 * @return {void}
	 */
	setConfig(key, value, init = 'noInit') {
		if (init === 'init') {
			if (this.configs[key] === undefined) {
				this.configs[key] = value;
			}
		} else {
			this.configs[key] = value;
		}
	},

	/**
	 * Get a config value with a given config key.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} key The key of the config to get.
	 * @return {*} The value of the config key.
	 */
	getConfig(key) {
		const value = this.configs[key];
		if (value === undefined) {
			this.error.doError(
				'The config key ("' +
					key +
					'") returns undefined. Is it a wrong config key?'
			);
		}
		return value;
	},

	/**
	 * Sets the block page fade in / out duration or on and off.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {boolean|number}      fadeIn  The fade-in duration, or the fade-in and fade-out
	 *                                      duration if fadeOut is not specified. Set to false
	 *                                      to disable both fade-in and fade-out if fadeOut
	 *                                      is not specified. Set to true for default.
	 * @param {boolean|number|null} fadeOut The fade-out duration, set to true for the default
	 *                                      fade out duration.
	 * @return {void}
	 */
	setBlockPageFade(fadeIn = true, fadeOut = null) {
		if (fadeOut === null) {
			if (fadeIn === true) {
				this.setConfig(
					'blockpageFadeIn',
					this.defaultConfigs.blockpageFadeIn
				);
				this.setConfig(
					'blockpageFadeOut',
					this.defaultConfigs.blockpageFadeOut
				);
				this.setConfig(
					'blockPageFade',
					this.defaultConfigs.blockPageFade
				);
				return;
			}
			if (typeof fadeIn === 'number') {
				this.setConfig('blockpageFadeIn', fadeIn);
				this.setConfig('blockpageFadeOut', fadeIn);
				this.setConfig('blockPageFade', true);
				return;
			}
			this.setConfig('blockPageFade', false);
			return;
		}
		if (fadeIn === false && fadeOut === false) {
			this.setConfig('blockPageFade', false);
			return;
		}
		if (fadeIn === true) {
			this.setConfig(
				'blockpageFadeIn',
				this.defaultConfigs.blockpageFadeIn
			);
		}
		if (typeof fadeIn === 'number') {
			this.setConfig('blockpageFadeIn', fadeIn);
		}
		if (fadeIn === false) {
			this.setConfig('blockpageFadeIn', 0);
		}
		if (typeof fadeOut === 'number') {
			this.setConfig('blockpageFadeOut', fadeOut);
		}
		if (fadeOut === false) {
			this.setConfig('blockpageFadeOut', 0);
		}
	},

	/**************************************************
	 *              3. Settings Section               *
	 **************************************************/
	//Sexy
	/**
	 * Settings.
	 *
	 * Stores the settings of the different ids.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {Object}
	 */
	settings: {},

	/**
	 * Sets setting of id.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} id           The id to add settings.
	 * @param {string} settingName  The name of the setting
	 * @param {*}      settingValue The value of the setting.
	 *
	 * @return {void}
	 */
	setSetting(id, settingName, settingValue) {
		if (typeof this.settings[id] === 'undefined') {
			this.settings[id] = {};
		}

		// Stores the setting in this.settings.
		this.settings[id][settingName] = settingValue;
	},

	/**
	 * Gets setting of id.
	 *
	 * Gets the setting of the given modal id.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string|number} idOrLayer   The id (string) or layer (number) to get settings.
	 * @param {string}        settingName The name of the setting
	 *
	 * @return {*} The value of the setting id and setting name.
	 */
	getSetting(idOrLayer, settingName) {
		if (typeof idOrLayer === 'undefined') {
			this.error.doError(
				'Modal id or layer "' +
					idOrLayer +
					'" not found while getting setting "' +
					settingName +
					'".'
			);
			return;
		}

		let id = idOrLayer;

		// Search for id of given layer.
		if (Number.isInteger(idOrLayer)) {
			id = this.getIdFromLayer(idOrLayer);

			// Return if id does not exist.
			if (null === id) {
				return;
			}
		}

		if (typeof settingName === 'undefined') {
			return;
		}

		// Handle the missing id or layers.
		if (typeof this.settings[id] === 'undefined') {
			this.error.doError('Modal id "' + id + '" not found');
			return;
		}

		// Handle missing setting name.
		if (typeof this.settings[id][settingName] === 'undefined') {
			this.error.doError(
				'Modal with id "' +
					id +
					'" and setting name "' +
					settingName +
					'" not found'
			);
			return;
		}

		// Gets the setting of this.settings.
		return this.settings[id][settingName];
	},

	/**
	 * Gets the settings groups settings.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} userSettings The namespace.
	 * @return {false|object} Fals on error else the settings to override.
	 */
	getUserSettings(userSettings) {
		const settingsOverride = {};
		const userSettingsArray = userSettings.split(',');
		for (let i = 0; i < userSettingsArray.length; i++) {
			userSettingsArray[i] = userSettingsArray[i].trim();
			if (userSettingsArray[i] === '') {
				continue;
			}
			const userSetting = userSettingsArray[i];

			const groups = this.getNameSpace(
				userSetting,
				'getUserSettings',
				true
			);
			if (groups !== false) {
				const group = groups[0];
				let childGroups = groups[1];

				if (typeof childGroups === 'string') {
					childGroups = [childGroups];
				}

				if (this.userSettingsObj[group] !== undefined) {
					if (this.userSettingsObj[group].all !== undefined) {
						for (const key in this.userSettingsObj[group].all) {
							settingsOverride[key] =
								this.userSettingsObj[group].all[key];
						}
					}
				} else {
					this.error.doError(
						'Namespace:"' +
							group +
							'" does not exist! Please add the namespace by utilizing WPConMultiModals.userSettings(namespace, settings);.'
					);
					return false;
				}

				for (let x = 0; x < childGroups.length; x++) {
					const childGroup = childGroups[x];

					if (
						childGroup !== 'all' &&
						this.userSettingsObj[group][childGroup] === undefined
					) {
						this.error.doError(
							'Child group:"' +
								childGroup +
								'" does not exist! Please add the child group by utilizing WPConMultiModals.userSettings(namespace, settings);.'
						);
					}

					if (
						childGroup !== 'all' &&
						this.userSettingsObj[group][childGroup] !== undefined
					) {
						for (const key in this.userSettingsObj[group][
							childGroup
						]) {
							settingsOverride[key] =
								this.userSettingsObj[group][childGroup][key];
						}
					}
				}
			} else {
				return false;
			}
		}
		return settingsOverride;
	},

	/**
	 * Sets the settings.
	 *
	 * Sets the settings to default values and overwrides them
	 * with the given settings. Used when opening modal.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {Object} settings The settings to set.
	 * @param {string} id       the modal id.
	 *
	 * @return {void}
	 */
	setSettings(settings, id) {
		// Sets the default settings.
		this.setDefaultSettings(id);

		// Sets the group settings if set.
		if (
			settings.userSettings !== undefined &&
			settings.userSettings !== false
		) {
			const settingsOverride = this.getUserSettings(
				settings.userSettings
			);
			// False is an error.
			if (settingsOverride !== false) {
				for (const key in settingsOverride) {
					if (settings[key] === undefined) {
						if (settingsOverride[key] !== undefined) {
							settings[key] = settingsOverride[key];
						}
					} else if (
						this.defaultSettings[key].mergeObject === true &&
						typeof settingsOverride[key] === 'object'
					) {
						if (typeof settings[key] === 'object') {
							settings[key] = this.mergeObjects(
								settingsOverride[key],
								settings[key]
							);
						}
					}
				}
			}
		}

		// Set the settings.
		for (const settingName in settings) {
			this.setSetting(id, settingName, settings[settingName]);
		}

		this.manipulateSettings(id);
	},

	/**
	 * Manipulates settings.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} id The id of the modal.
	 * @return {void}
	 */
	manipulateSettings(id) {
		const settings = this.settings[id];

		// Set animation duration.
		if (settings.animationDuration !== false) {
			settings.fadeInDuration = settings.animationDuration;
			settings.fadeOutDuration = settings.animationDuration;
			settings.zoomInDuration = settings.animationDuration;
			settings.zoomOutDuration = settings.animationDuration;
		}

		// Set fadeIn- and fadeOut Duration
		if (settings.fadeDuration !== false) {
			settings.fadeInDuration = settings.fadeDuration;
			settings.fadeOutDuration = settings.fadeDuration;
		}

		// Set zoomIn- and zoomOut Duration
		if (settings.zoomDuration !== false) {
			settings.zoomInDuration = settings.zoomDuration;
			settings.zoomOutDuration = settings.zoomDuration;
		}

		// Convert to px if number.
		if (
			settings.maxHeight !== undefined &&
			typeof settings.maxHeight === 'number'
		) {
			settings.maxHeight += 'px';
		}
		if (
			settings.maxWidth !== undefined &&
			typeof settings.maxWidth === 'number'
		) {
			settings.maxWidth += 'px';
		}
		if (
			settings.maxHeightModal !== undefined &&
			typeof settings.maxHeightModal === 'number'
		) {
			settings.maxHeightModal += 'px';
		}
		if (
			settings.maxWidthModal !== undefined &&
			typeof settings.maxWidthModal === 'number'
		) {
			settings.maxWidthModal += 'px';
		}
		// Synchronise maxHeight setting if using vh or vw.
		if (
			settings.maxHeight !== undefined &&
			settings.maxHeight.indexOf('vh') !== -1
		) {
			settings.maxHeightModal = settings.maxHeight;
		}
		if (
			settings.maxWidth !== undefined &&
			settings.maxWidth.indexOf('vw') !== -1
		) {
			settings.maxWidthModal = settings.maxWidth;
		}

		// Convert % to vw or vh.
		if (
			settings.maxWidth !== undefined &&
			settings.maxWidth.indexOf('%') !== -1
		) {
			settings.maxWidth = settings.maxWidth.replace(/%/g, 'vw');
		}
		if (
			settings.maxHeight !== undefined &&
			settings.maxHeight.indexOf('%') !== -1
		) {
			settings.maxWidth = settings.maxHeight.replace(/%/g, 'vh');
		}

		// Do vh vw half if position setting is set.
		if (settings.position === 'right' || settings.position === 'left') {
			settings.width = this.halfVhVwValues(settings.width);
			settings.maxWidth = this.halfVhVwValues(settings.maxWidth);
			if (settings.minWidth !== false) {
				settings.minWidth = this.halfVhVwValues(settings.minWidth);
			}
			settings.maxWidthModal = this.halfVhVwValues(
				settings.maxWidthModal
			);
		}
		if (settings.position === 'top' || settings.position === 'bottom') {
			settings.height = this.halfVhVwValues(settings.height);
			settings.maxHeight = this.halfVhVwValues(settings.maxHeight);
			settings.maxHeightModal = this.halfVhVwValues(
				settings.maxHeightModal
			);
		}
		this.settings[id] = settings;
	},

	/**
	 * Sets default internal settings.
	 *
	 * Set the default internal settings. These settings are used internal
	 * and should not be set when using the "open" method.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} id The modal id to be reset.
	 * @return {void}
	 */
	setDefaultInternalSettings(id) {
		// The layer number. Gets set in "open" method.
		this.setSetting(id, 'layer', 0);

		/*
		 * Used to block multiple closing. Is set to true when modal is
		 * closing and to false when it has been removed (after fadeout and
		 * removed from the DOM).
		 */
		this.setSetting(id, 'isClosing', false);

		/*
		 * Is used for setting the timeout handler of the close timeout
		 * when 'closeDelay' is set. This gets cleared when closing manually
		 * before the timeout has been fired.
		 */
		this.setSetting(id, 'closeDelayHandler', 0);

		/**
		 * The on clear close delay function. Is called when close delay is
		 * not being ran because of close call.
		 */
		this.setSetting(id, 'onClearCloseDelay', false);

		// Is used to store the translate css value of the container element.
		this.setSetting(id, 'translate', false);

		this.setSetting(id, 'isOpening', false);
		this.setSetting(id, 'isOpeningDone', false);

		this.setSetting(id, 'orgId', false);
	},

	/**
	 * Default settings.
	 *
	 * Holds the object values of the default settings.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {Object}
	 */
	defaultSettings: {
		height: {
			default: 'auto',
			allowed: ['[number:no-minus]', 'auto', '[string]'],
		},
		width: {
			default: 'auto',
			allowed: ['[number:no-minus]', 'auto', '[string]'],
		},
		onInit: {
			default: false,
			allowed: [false, '[function]'],
		},
		onAfterOpen: {
			default: false,
			allowed: [false, '[function]'],
		},
		trapFocusTabbing: {
			default: true,
			allowed: [false, true],
		},
		closable: {
			default: true,
			allowed: [false, true],
		},
		closeDelay: {
			default: 0,
			allowed: ['[number:no-minus]'],
		},
		innerTemplate: {
			default: '{content}',
			allowed: [false, '[string]'],
		},
		innerContentMinHeight: {
			default: 150,
			allowed: [false, '[string]'],
		},
		outerTemplate: {
			default:
				'{{<h2 class="wpcon-mm-title">{title}</h2>}}{{<p class="wpcon-mm-title-text">{titleText}</p>}}{innerContent}{buttons}',
			allowed: [false, '[string]'],
		},
		innerContentResize: {
			default: true,
			allowed: [false, true],
		},
		replace: {
			default: false,
			allowed: [false, '[object]'],
			mergeObject: true,
		},
		replaceIds: {
			default: false,
			allowed: [false, '[object]'],
		},
		multiSameId: {
			default: false,
			allowed: [false, true],
		},
		layerLevel: {
			default: 1,
			allowed: ['[number:1-10]'],
		},
		focus: {
			default: false,
			allowed: [false, '[string]'],
		},
		cursorFocusButtons: {
			default: false,
			allowed: [false, true],
		},
		freeze: {
			default: 0,
			allowed: ['[number:no-minus]'],
		},
		onClose: {
			default: false,
			allowed: [false, '[function]', '[string]'],
		},
		onAfterClose: {
			default: false,
			allowed: [false, '[function]'],
		},
		buttons: {
			default: '',
			allowed: ['[string]'],
		},
		animation: {
			default: 'zoom',
			allowed: ['[list:zoom,fade,zoomX,zoomY]'],
		},
		animationIn: {
			default: false,
			allowed: [false, '[list:zoom,fade,zoomX,zoomY]'],
		},
		animationOut: {
			default: false,
			allowed: [false, '[list:zoom,fade,zoomX,zoomY]'],
		},
		animationDuration: {
			default: false,
			allowed: [false, '[number:no-minus]'],
		},
		zoomDuration: {
			default: false,
			allowed: [false, '[number:no-minus]'],
		},
		zoomInDuration: {
			default: 600,
			allowed: ['[number:no-minus]'],
		},
		zoomOutDuration: {
			default: 500,
			allowed: ['[number:no-minus]'],
		},
		fadeDuration: {
			default: false,
			allowed: [false, '[number:no-minus]'],
		},
		fadeInDuration: {
			default: 600,
			allowed: ['[number:no-minus]'],
		},
		fadeOutDuration: {
			default: 500,
			allowed: ['[number:no-minus]'],
		},
		padding: {
			default: 15,
			allowed: ['[number:no-minus]'],
		},
		borderWidth: {
			default: 10,
			allowed: ['[number:no-minus]'],
		},
		trapFocusInBrowser: {
			default: false,
			allowed: [false, true],
		},
		maxWidth: {
			default: '90vw',
			allowed: ['[string]'],
		},
		maxHeight: {
			default: '90vh',
			allowed: ['[string]'],
		},
		maxWidthModal: {
			default: '90vw',
			allowed: ['[string]'],
		},
		maxHeightModal: {
			default: '90vh',
			allowed: ['[string]'],
		},
		minWidth: {
			default: false,
			allowed: [false, '[string]'],
		},
		blockPageWidth: {
			default: '100%',
			allowed: ['[string]'],
		},
		position: {
			default: 'center',
			allowed: ['center', 'top', 'bottom', 'left', 'right'],
		},
		openSameLayerLevelId: {
			default: false,
			allowed: [false, '[string]'],
		},
		elementId: {
			default: false,
			allowed: [false, '[string]'],
		},
		content: {
			default: '{innerTemplate}',
			allowed: ['[string]'],
		},
		backgroundColor: {
			default: '#fff',
			allowed: ['[string]'],
		},
		borderColor: {
			default: '#f2f2f2',
			allowed: ['[string]'],
		},
		disableScrolling: {
			default: true,
			allowed: [false, true],
		},
		userSettings: {
			default: false,
			allowed: [false, '[existing-user-settings-namespace]'],
		},
		border: {
			default: '1px solid #fff',
			allowed: ['[string]'],
		},
		borderRadius: {
			default: '10px',
			allowed: ['[string]'],
		},
		boxShadow: {
			default: 'rgb(0, 0, 0) 0px 5px 10px',
			allowed: ['[string]'],
		},
		innerRadius: {
			default: '10px',
			allowed: ['[string]'],
		},
		innerBorder: {
			default: 'none',
			allowed: ['[string]'],
		},
		closeButtonSize: {
			default: '40px',
			allowed: ['[string]', false],
		},
		closeButtonColor: {
			default: '#FFFFFF',
			allowed: ['[string]'],
		},
		closeButtonBgcolor: {
			default: '#0F0F0F',
			allowed: ['[string]'],
		},
		closeButtonImage: {
			default: 'closeEllipse',
			//default: 'http://localhost/wpconstructor.com/wp-content/plugins/wpcon-modals/assets/js/wpcon-multi-modals/images/error.png',
			/*default: `<svg width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
	<circle cx="12" cy="12" r="12" fill="{bgcolor}"/>
    <path d="M8.00386 9.41816C7.61333 9.02763 7.61334 8.39447 8.00386 8.00395C8.39438 7.61342 9.02755 7.61342 9.41807 8.00395L12.0057 10.5916L14.5907 8.00657C14.9813 7.61605 15.6144 7.61605 16.0049 8.00657C16.3955 8.3971 16.3955 9.03026 16.0049 9.42079L13.4199 12.0058L16.0039 14.5897C16.3944 14.9803 16.3944 15.6134 16.0039 16.0039C15.6133 16.3945 14.9802 16.3945 14.5896 16.0039L12.0057 13.42L9.42097 16.0048C9.03045 16.3953 8.39728 16.3953 8.00676 16.0048C7.61624 15.6142 7.61624 14.9811 8.00676 14.5905L10.5915 12.0058L8.00386 9.41816Z" fill="{color}"/>
    <path fill-rule="evenodd" clip-rule="evenodd" d="M23 12C23 18.0751 18.0751 23 12 23C5.92487 23 1 18.0751 1 12C1 5.92487 5.92487 1 12 1C18.0751 1 23 5.92487 23 12ZM3.00683 12C3.00683 16.9668 7.03321 20.9932 12 20.9932C16.9668 20.9932 20.9932 16.9668 20.9932 12C20.9932 7.03321 16.9668 3.00683 12 3.00683C7.03321 3.00683 3.00683 7.03321 3.00683 12Z" fill="{color}"/>
</svg>`,*/
			/*default: `<svg width="50px" height="50px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.00386 9.41816C7.61333 9.02763 7.61334 8.39447 8.00386 8.00395C8.39438 7.61342 9.02755 7.61342 9.41807 8.00395L12.0057 10.5916L14.5907 8.00657C14.9813 7.61605 15.6144 7.61605 16.0049 8.00657C16.3955 8.3971 16.3955 9.03026 16.0049 9.42079L13.4199 12.0058L16.0039 14.5897C16.3944 14.9803 16.3944 15.6134 16.0039 16.0039C15.6133 16.3945 14.9802 16.3945 14.5896 16.0039L12.0057 13.42L9.42097 16.0048C9.03045 16.3953 8.39728 16.3953 8.00676 16.0048C7.61624 15.6142 7.61624 14.9811 8.00676 14.5905L10.5915 12.0058L8.00386 9.41816Z" fill="{color}"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M23 12C23 18.0751 18.0751 23 12 23C5.92487 23 1 18.0751 1 12C1 5.92487 5.92487 1 12 1C18.0751 1 23 5.92487 23 12ZM3.00683 12C3.00683 16.9668 7.03321 20.9932 12 20.9932C16.9668 20.9932 20.9932 16.9668 20.9932 12C20.9932 7.03321 16.9668 3.00683 12 3.00683C7.03321 3.00683 3.00683 7.03321 3.00683 12Z" fill="{color}"/>
</svg>'`,*/
			allowed: ['[string]'],
		},
	},

	/**
	 * Sets settings group with namespace.
	 *
	 * Used to set user settings externaly.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} namespace The namespace to set the settings.
	 * @param {Object} settings  The settings to set.
	 *
	 * @return {void}
	 */
	userSettings(namespace, settings = {}) {
		if (typeof settings !== 'object') {
			this.error.doError(
				'The userSettings method encountered an error with the setting parameter: Settings parameter must be an object.'
			);
			return;
		}
		if (typeof namespace !== 'string') {
			this.error.doError(
				'The userSettings method encountered an error with the namespace parameter: Namespace parameter must be a string.'
			);
			return;
		}
		const groups = this.getNameSpace(namespace, 'userSettings');
		// Namespace is wrong!
		if (groups === false) {
			return;
		}
		const group = groups[0];
		const childGroup = groups[1];
		if (this.userSettingsObj[group] === undefined) {
			this.userSettingsObj[group] = {};
		}
		if (this.userSettingsObj[group][childGroup] === undefined) {
			this.userSettingsObj[group][childGroup] = {};
		}
		for (const key in settings) {
			this.userSettingsObj[group][childGroup][key] = settings[key];
		}
	},

	/**
	 * Merges two objects.
	 *
	 * Merges recursivly two obects.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {Object} obj1 The obect 1 to merge.
	 * @param {Object} obj2 The object 2 to merge.
	 *
	 * @return {Object} The merged object.
	 */
	mergeObjects(obj1, obj2) {
		for (const key in obj2) {
			if (typeof obj2[key] === 'object') {
				if (typeof obj1[key] === 'undefined') {
					obj1[key] = {};
				}
				obj1[key] = this.merge(obj1[key], obj2[key]);
			} else {
				obj1[key] = obj2[key];
			}
		}
		return obj1;
	},

	/**
	 * Gets the namespace.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string}  namespace        The namespace to get.
	 * @param {string}  caller           The method which calls used for error messages.
	 * @param {boolean} multipleChildren Are multiple children allowed?
	 * @return {false|Array} [0] group [1] child group or sub array of chilren when multipleChilren is true. False on error.
	 */
	getNameSpace(namespace, caller, multipleChildren = false) {
		namespace = namespace.trim();
		const dotAmount = this.countOccurrences(namespace, '.');
		if (dotAmount > 1 && multipleChildren === false) {
			this.error.doError(
				'The ' +
					caller +
					' method encountered an error with the namespace: "' +
					namespace +
					'". Only one dot is allowed in the namespace.'
			);
			return false;
		}
		let childGroup = 'all';
		let group = namespace;
		const childGroups = [];
		if (dotAmount > 0) {
			const pieces = namespace.split('.');
			group = pieces[0].trim();
			for (let x = 1; x < pieces.length; x++) {
				childGroup = pieces[x].trim();
				if (childGroup === 'all') {
					this.error.doError(
						'The ' +
							caller +
							' method encountered an error with the namespace: "' +
							namespace +
							'". Child group must not be "all".'
					);
					return false;
				}
				childGroups.push(childGroup);
			}
		}
		if (group === '') {
			this.error.doError(
				'The ' +
					caller +
					' method encountered an error with the namespace: "' +
					namespace +
					'". Group must not be empty.'
			);
			return false;
		}
		for (let x = 0; x < childGroups.length; x++) {
			if (childGroups[x] === '') {
				this.error.doError(
					'The ' +
						caller +
						' method encountered an error with the namespace: "' +
						namespace +
						'". Child group must not be empty.'
				);
				return false;
			}
		}
		let retChildGroups = 'all';
		if (childGroups.length > 1) {
			retChildGroups = childGroups;
		} else if (childGroups.length === 1) {
			retChildGroups = childGroups[0];
		}
		return [group, retChildGroups];
	},

	/**
	 * Settings group object.
	 *
	 * Stores the settings of the settings groups.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {Object}
	 */
	userSettingsObj: {},

	/**
	 * Counts occurrences of substr in string.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} mainStr The main string.
	 * @param {string} subStr  The sub string to count.
	 *
	 * @return {number} The amount of occurences.
	 */
	countOccurrences(mainStr, subStr) {
		return mainStr.split(subStr).length - 1;
	},

	/**
	 * Disables the scrolling.
	 *
	 * Disables the scrolling if disableScrolling is set to true.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return {void}
	 */
	disableScrolling() {
		this.setScrollPosition();
		document.body.style.overflow = 'hidden';
		document.body.style.width = '100%';
	},

	/**
	 * Does scroll position.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return {void}
	 */
	doScrollPosition() {
		if (this.scrollPosition === null) {
			this.setScrollPosition();
		}
		window.scrollTo(0, this.scrollPosition);
	},

	/**
	 * Sets the scroll prosition of the window.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return {void}
	 */
	setScrollPosition() {
		this.scrollPosition = window.scrollY;
	},

	/**
	 * Scroll Position
	 *
	 * Stores the scroll postition.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {number}
	 */
	scrollPosition: null,

	/**
	 * Enables the scrolling.
	 *
	 * Enables the scrolling if disableScrolling is set to false or
	 * all modals have been closed.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return {void}
	 */
	enableScrolling() {
		document.body.style.overflow = '';
		document.body.style.width = '';
		if (this.scrollPosition !== null) {
			this.doScrollPosition();
		}
		this.scrollPosition = null;
	},

	/**
	 * Sets default settings.
	 *
	 * Sets the settings to default values. Gets called
	 * before setting the given settings of 'open' method in
	 * 'setSettings'.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} id The id of the settings to reset.
	 * @return {void}
	 */
	setDefaultSettings(id) {
		this.setDefaultInternalSettings(id);
		for (const key in this.defaultSettings) {
			this.setSetting(id, key, this.defaultSettings[key].default);
		}
		this.setSetting(id, 'blockBackground', 'solid');
	},

	/**
	 * Id exists.
	 *
	 * Checks if id exists in this.settings. Used for
	 * multi modals with same id.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} checkId The modal id to check.
	 * @return {boolean} True if it exists, else false.
	 */
	idExists(checkId) {
		for (const id in this.settings) {
			if (id === checkId) {
				return true;
			}
		}
		return false;
	},

	/**
	 * Gets highest layer.
	 *
	 * Gets highest open modal layer.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return {number} The highest layer, 0 for no modal found.
	 */
	getHighestLayer() {
		let highestLayer = 0;
		for (const id in this.settings) {
			if (
				typeof this.settings[id] !== 'undefined' &&
				typeof this.settings[id].layer !== 'undefined'
			) {
				let checkLayer = this.settings[id].layer;
				if (
					typeof this.settings[id].openSameLayerLevelId === 'string'
				) {
					if (this.idExists(this.settings[id].openSameLayerLevelId)) {
						checkLayer = this.getSetting(
							this.settings[id].openSameLayerLevelId,
							'layer'
						);
					}
				}

				if (
					checkLayer > highestLayer &&
					this.getSetting(checkLayer, 'isClosing') === false
				) {
					highestLayer = checkLayer;
				}
			}
		}
		return highestLayer;
	},

	/**************************************************
	 *               4. Open Section                  *
	 **************************************************/

	/**
	 * The timeout handler of isOpening unblock.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {number}
	 */
	isOpeningTimeoutHandler: 0,

	/**
	 * Fade duration of freeze.
	 *
	 * The fade duration when releasing the freeze of the
	 * modal.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 */
	freezeFadeDuration: 300,

	/**************************************************
	 *               5. Close Section                  *
	 **************************************************/

	/**************************************************
	 *          6. Files and Paths Section            *
	 **************************************************/

	/**
	 * Adds CSS Style Sheet to head.
	 *
	 * This function can be called multiple times, it only adds specific
	 * CSS Style Sheet once.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} file The style sheet file.
	 * @return {void}
	 */
	addCSSFile(file) {
		const url = this.scriptPath + '../css/' + file;

		// Don't add stylesheet if style sheet has already been added.
		if (true === this.CSSFilesAdded[url]) {
			return;
		}
		this.CSSFilesAdded[url] = true;
		const linkElem = document.createElement('link');
		linkElem.rel = 'stylesheet';
		linkElem.type = 'text/css';
		linkElem.href = url + '?ver=' + this.version;
		document.head.appendChild(linkElem);
	},

	/**
	 * Path of this script.
	 *
	 * Set when this script is executed at the end.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {string} The URL to this script.
	 */
	scriptPath: '',

	/**
	 * Stores already added CSS File URLs.
	 *
	 * Stores the file URLs of added style sheets to ensure each is
	 * included only once.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {Object}
	 */
	CSSFilesAdded: {},

	/**
	 * Adds trailing slash to URL if not exists.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} url The url to add slash if not exists.
	 * @return {string} The url with traiing slash.
	 */
	addSlashToUrl(url) {
		// Check if the URL already ends with a slash.
		if (url.charAt(url.length - 1) !== '/') {
			// If not, add a slash.
			url += '/';
		}
		return url;
	},

	/**************************************************
	 *                7. Keys Section                 *
	 **************************************************/

	/**
	 * Block closing with ESC Key.
	 *
	 * Blocks the closing of the modal when set to true. For the
	 * value defined in config['blockCloseESCKeyTime'] (default:1000)
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {boolean}
	 */
	blockESCKeyClose: false,

	/**
	 * Handles the key events.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {Object} event The event object.
	 * @return {boolean} True for doing the event else false.
	 */
	handleKeyEvents(event) {
		if (this.lockKeys === true) {
			if (13 === event.keyCode || 32 === event.keyCode) {
				event.preventDefault();
				return false;
			}
		}
		if ('Escape' === event.key && event.type === 'keyup') {
			this.doESCKeyClose();
			return;
		}
		if (event.type === 'keydown') {
			// Traps focus when tabbing.
			this.trapFocusTabbing(event);

			// Checks if cursor has been pressed.
			this.doCursorFocusButtons(event);
		}
		return true;
	},

	/**
	 * Initializes key events.
	 *
	 * Adds keyup and keydown event listeners to the document and all
	 * iframes. Detects the 'Escape' key and monitors cursor activity
	 * to change button focus when the 'cursorFocusButtons' setting
	 * is enabled. Additionally, it handles focus trapping for tab
	 * navigation.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return {void}
	 */
	initAllKeyEvents() {
		const docs = this.getAllIFrameDocs();
		// Add main document to docs array.
		docs.push(document);

		// Loop through all iframes and the main document.
		for (let docIndex = 0; docIndex < docs.length; docIndex++) {
			docs[docIndex].addEventListener('keyup', (event) =>
				this.handleKeyEvents(event)
			);
			docs[docIndex].addEventListener('keydown', (event) =>
				this.handleKeyEvents(event)
			);
		}
	},

	/**
	 * Closes the highest modal when ESC key has been pressed.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return {void}
	 */
	doESCKeyClose() {
		// Ensures the next modal waits to close, preventing premature closure.
		if (true === this.blockESCKeyClose) {
			return;
		}

		this.blockESCKeyClose = true;

		// Unlock after the delay specified in the blockESCKey configuration.
		setTimeout(() => {
			this.blockESCKeyClose = false;
		}, this.getConfig('blockESCKey'));

		this.closeHighestLayer();
	},

	/**
	 * Checks if the cursor event does not allowed to be used.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {Object} eventTarget The target event element.
	 * @return {boolean} True if the cursor event does not allowed to be used, else false.
	 */
	dontUseCursorEvent(eventTarget) {
		if (
			eventTarget.tagName.toLowerCase() === 'textarea' ||
			eventTarget.tagName.toLowerCase() === 'select' ||
			eventTarget.tagName.toLowerCase() === 'option' ||
			eventTarget.matches('input[type="radio"]')
		) {
			return true;
		}
		return false;
	},

	/**
	 * Checks cursor.
	 *
	 * Checks if cursor key has been pressed and calls the
	 * 'cursorPressChangeButtonFocus' method if so. Checks if highest modal
	 * has the 'cursorFocusButtons' setting.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {Object} event The event from the keypress of "init" method.
	 *
	 * @return {void}
	 */
	doCursorFocusButtons(event) {
		const keyCode = event.which;

		// If no cursor key pressed.
		if (
			37 !== keyCode &&
			38 !== keyCode &&
			39 !== keyCode &&
			40 !== keyCode
		) {
			return;
		}

		if (this.countModalsOpen() === 0) {
			return;
		}
		const highestLayer = this.getHighestLayer();

		/*if (this.getSetting(highestLayer, 'cursorFocusButtons') === false) {
			// Don't prevent default when text area or select or option.
			if (this.dontUseCursorEvent(event.target) === true) {
				return;
			}
			if (this.getSetting(highestLayer, 'disableScrolling') === true) {
				// Prevent scrolling.
				event.preventDefault();
				return false;
			}
			return;
		}*/

		if (this.getSetting(highestLayer, 'cursorFocusButtons') === true) {
			// Don't prevent default when text area or select or option.
			if (this.dontUseCursorEvent(event.target) === true) {
				return;
			}

			this.cursorPressChangeButtonFocus(keyCode);

			/*if (this.getSetting(highestLayer, 'disableScrolling') === true) {
				// Prevent scrolling.
				event.preventDefault();
				return false;
			}*/
		}
	},

	/**
	 * Changes the button focus when pressing the cursor.
	 *
	 * Changes the focus of the button depending on which
	 * (cursor) key has been pressed.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {number} keyCode Keycode number
	 * @return {void}
	 */
	cursorPressChangeButtonFocus(keyCode) {
		const highestLayer = this.getHighestLayer();
		const buttonSelector =
			'#wpcon-mm-container-' +
			highestLayer +
			' button.wpcon-mm-control-button';
		const amountOfButtons =
			document.querySelectorAll(buttonSelector).length;

		if (amountOfButtons > 1) {
			let selected = 0;
			let counter = 0;

			/*
			 * Get amount of buttons and selected position of
			 * the focussed button.
			 */
			const buttonElements = document.querySelectorAll(buttonSelector);
			buttonElements.forEach(function (button) {
				counter++;
				if (document.body.ownerDocument.activeElement === button) {
					// Check if the button is focused.
					selected = counter;
				}
			});

			let focusButton = 1;

			// No button selected.
			if (0 === selected) {
				// Focus first button.
				focusButton = 1;

				// Buttons selected move to next or first depending on key code.
			} else {
				// Left cursor.
				if (37 === keyCode) {
					focusButton = selected - 1;

					// Up cursor.
				} else if (38 === keyCode) {
					focusButton = selected - 1;

					// Right cursor.
				} else if (39 === keyCode) {
					focusButton = selected + 1;

					// Down cursor.
				} else if (40 === keyCode) {
					focusButton = selected + 1;
				}

				// Check if selected exceeds limits.
				if (focusButton > counter) {
					focusButton = counter;
				}
				if (focusButton < 1) {
					focusButton = 1;
				}
			}

			// Gets new button selector to focus.
			const selector =
				'#wpcon-mm-container-' +
				highestLayer +
				' button.wpcon-mm-control-button:nth-child(' +
				focusButton +
				')';
			const element = document.querySelector(selector);
			// @todo return if modal is disabled. (add disable modal)
			if (element) {
				document.querySelector(selector).focus();
			}

			// Only one button. Focus it!
		} else if (1 === amountOfButtons) {
			const button = document.querySelector(buttonSelector);
			if (button) {
				button.focus();
			}
		}
	},

	/**
	 * Gets first focusabe element of a container selector.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} containerSelector The container selector.
	 * @return {Object|false} The first focusable element or false if there are no focusable elements.
	 */
	getFirstFocusableElement(containerSelector) {
		const allFocusableElements =
			this.getAllFocusableElements(containerSelector);
		if (allFocusableElements.length > 0) {
			return allFocusableElements[0];
		}
		return false;
	},

	/**
	 * Gets all focusabe element of a container selector.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} containerSelector The container selector.
	 * @return {ArrayLike} All focussable elements.
	 */
	getAllFocusableElements(containerSelector) {
		const focusableSelectors = [
			'a[href]',
			'area[href]',
			'input:not([disabled])',
			'select:not([disabled])',
			'textarea:not([disabled])',
			'button:not([disabled])',
			'iframe',
			'object',
			'embed',
			'[contenteditable]',
			'[tabindex]:not([tabindex="-1"])',
		];

		const container = document.querySelector(containerSelector);
		if (!container) {
			return [];
		}
		// Convert focusableSelectors to a comma-separated string.
		const selectorString = focusableSelectors.join(', ');

		// Find all focusable elements within the container.
		const allFocusableElements = Array.from(
			container.querySelectorAll(selectorString)
		);

		// Filter visible elements.
		const focusableElements = allFocusableElements.filter((element) => {
			// Check if the element is visible.
			return isElementVisible(element) && isAncestorsVisible(element);
		});

		// Helper function to check if an element is visible.
		function isElementVisible(element) {
			return element.offsetWidth > 0 && element.offsetHeight > 0;
		}

		// Helper function to check if all ancestors are visible.
		function isAncestorsVisible(element) {
			let parent = element.parentElement;
			while (parent) {
				if (!isElementVisible(parent)) {
					return false;
				}
				parent = parent.parentElement;
			}
			return true;
		}

		return focusableElements;
	},

	/**************************************************
	 *              9. Clicking Section               *
	 **************************************************/

	/**
	 * Blocks clicking of close events.
	 *
	 * Blocks the close click events for a second. Used when
	 * double clicking after opening, that the modal doesn't
	 * close when instantly clicking on blockpage.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {boolean} True for blocking the close click events.
	 *                 False for allowing clicking close events.
	 */
	blockCloseClicks: false,

	/**************************************************
	 *            6. Block Page Section               *
	 **************************************************/

	/**
	 * Initializes the window resize event for changing the block page
	 * of the Customize (if in customizer).
	 *
	 * Changes width of the block page when resizing the window. Used
	 * in Customizer Page when whole width setting is false.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return {void}
	 */
	initBlockPageWindowResizeCustomizer() {
		window.addEventListener('resize', () => {
			// Checks if
			if (this.checkIfBlockPageWidthCustomizeControls() === false) {
				return;
			}
			// Wait until the Customizer bar width has been updated.
			setTimeout(() => {
				this.updateBlockPageWidth();
			}, 500);
		});
	},

	/**
	 * Initializes inner content resize when resizing window.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return {void}
	 */
	initInnerContentWindowResize() {
		window.addEventListener('resize', () => {
			this.doInnerContentResize();
		});
	},

	/**
	 * Does the inner content resize.
	 *
	 * Resizes the inner content div to fit with all elements in
	 * outer content.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return {void}
	 */
	doInnerContentResize() {
		// Select all elements with class 'wpcon-mm-container'.
		const containerElements = document.querySelectorAll(
			'.wpcon-mm-container'
		);

		const that = this;

		// Loop through each parent.
		containerElements.forEach(function (containerElement) {
			// Gets layer number
			const match = containerElement.id.match(/-(\d+)$/);
			let layer;
			if (match) {
				layer = parseInt(match[1]);
			} else {
				return;
			}
			if (that.getSetting(layer, 'innerContentResize') === false) {
				return;
			}
			const contentElement = containerElement.querySelector(
				'.wpcon-mm-outer-content'
			);
			// Get only the first level of any element inside each container element.
			const firstLevelElements =
				contentElement.querySelectorAll(':scope > *');

			let innerContentElement;
			let heightOfNonInnerContent = 0;

			// Loop through the first level elements.
			firstLevelElements.forEach((element) => {
				if (element.classList.contains('wpcon-mm-inner-content')) {
					// Get the inner content element.
					innerContentElement = element;
				} else {
					// Add the hight of non inner content elements.
					heightOfNonInnerContent += that.getTotalHeight(element);
				}
			});
			if (innerContentElement) {
				const borderWidth = that.getSetting(layer, 'borderWidth');
				const padding = that.getSetting(layer, 'padding');
				const totalBorderWidth = (borderWidth + padding) * 2;
				const maxHeight = that.getSetting(layer, 'maxHeight');
				let height = that.getSetting(layer, 'height').trim();
				const innerContentHeight = that.getTotalHeight(
					innerContentElement,
					true
				);
				const heightOffset =
					Math.ceil(heightOfNonInnerContent) * -1 - totalBorderWidth;
				const innerContentMinHeight = that.getSetting(
					layer,
					'innerContentMinHeight'
				);
				if (
					innerContentMinHeight !== false &&
					innerContentHeight > innerContentMinHeight
				) {
					innerContentElement.style.minHeight =
						innerContentMinHeight + 'px';
				} else if (innerContentMinHeight !== false) {
					innerContentElement.style.minHeight = '';
				}

				if (height !== 'auto') {
					if (typeof height === 'number') {
						height = height + 'px';
					}
					innerContentElement.style.height =
						'calc( ' + heightOffset + 'px + ' + height + ')';
				}
				innerContentElement.style.maxHeight =
					'calc( ' + heightOffset + 'px + ' + maxHeight + ')';
			}
		});
	},

	/**
	 * Calculates the total height of an element including
	 * padding, borders, and margins.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {HTMLElement} element      - The DOM element whose total height needs to be calculated.
	 * @param {boolean}     scrollHeight - Gets the scroll height.
	 * @return {number} - The total height of the element including padding, borders, and margins.
	 */
	getTotalHeight(element, scrollHeight = false) {
		if (!element) {
			return 0;
		}

		// Get the element's height (including padding and border, but not margins)
		const rect = element.getBoundingClientRect();
		let height = rect.height;
		if (scrollHeight === true) {
			height = element.scrollHeight;
		}

		// Get the computed styles for margin
		const style = window.getComputedStyle(element);

		// Parse the margin values and convert them to float
		const marginTop = parseFloat(style.marginTop);
		const marginBottom = parseFloat(style.marginBottom);

		// Total height including margins
		const totalHeight = height + marginTop + marginBottom;

		return totalHeight;
	},

	/**
	 * Updates the block page width.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} mode 'force' or 'noForce' (default) forces the
	 *                      changing of the block page width.
	 * @return {void}
	 */
	updateBlockPageWidth(mode = 'noForce') {
		const highestLayer = this.getHighestLayer();
		if (highestLayer === 0) {
			return;
		}
		let width = this.getSetting(highestLayer, 'blockPageWidth');
		const customizer = this.checkIfBlockPageWidthCustomizeControls();
		if (customizer === true) {
			const element = document.querySelector('#customize-controls');
			if (element) {
				width = element.offsetWidth + 'px';
			}
		}
		if (this.oldBlockPageWidth !== width || mode === 'force') {
			this.oldBlockPageWidth = width;
			// Select the elements
			const elements = document.querySelectorAll(
				'.wpcon-mm-block-page, .wpcon-mm-block-page-between'
			);
			// Apply the width style to each element
			elements.forEach((element) => {
				element.style.width = width;
			});
		}
	},

	/**
	 * Checks if block page width must be adjusted for customize controls.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return {boolean} True if customize controls block width, else false (whole width 100%).
	 */
	checkIfBlockPageWidthCustomizeControls() {
		// Don't continue if no modals are open.
		if (this.countModalsOpen() === 0) {
			return false;
		}
		/*
		 * Don't update customize control bar if #customize-controls
		 * does not exit.
		 */
		if (document.querySelector('#customize-controls') === null) {
			return false;
		}
		const highestLayer = this.getHighestLayer();
		/*
		 * Don't update customize control if highest layer modal has
		 * not block page width set to "customizeControls" setting.
		 */
		if (
			this.getSetting(highestLayer, 'blockPageWidth') !==
			'customizeControls'
		) {
			return false;
		}

		return true;
	},

	/**
	 * Old width.
	 *
	 * Holds the value of the old width of the customize controls to resize the blockpage
	 * when window size changes.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {string}
	 */
	oldBlockPageWidth: '',

	/**************************************************
	 *                6. Focus Section                *
	 **************************************************/

	/**
	 * Closes highest layer.
	 *
	 * Closes the modal of the highest layer with the
	 * setting 'closable' true.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return {void}
	 */
	closeHighestLayer() {
		if (this.countModalsOpen() === 0) {
			return;
		}

		const closableLayer = this.getHighestLayerSetting('closable', true);
		const notClosableLayer = this.getHighestLayerSetting('closable', false);

		if (notClosableLayer > closableLayer) {
			return;
		}

		if (closableLayer > 0) {
			this.close(closableLayer);
		}
	},

	/**
	 * Gets highest layer with setting.
	 *
	 * Gets the highest layer with a given setting name and setting
	 * value.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} settingName  Modal setting name to check.
	 * @param {*}      settingValue The value of the setting to check.
	 *
	 * @return {number} The layer of the found setting. 0 for not found.
	 */
	getHighestLayerSetting(settingName, settingValue) {
		let highestLayer = 0,
			checkLayer = 0,
			checkSetting;

		for (const id in this.settings) {
			checkSetting = this.settings[id][settingName];

			if (typeof checkSetting !== 'undefined') {
				checkLayer = this.settings[id].layer;
				if (
					typeof this.settings[id].openSameLayerLevelId === 'string'
				) {
					if (this.idExists(this.settings[id].openSameLayerLevelId)) {
						checkLayer = this.getSetting(
							this.settings[id].openSameLayerLevelId,
							'layer'
						);
					}
				}

				if (checkSetting === settingValue) {
					if (highestLayer < checkLayer) {
						highestLayer = checkLayer;
					}
				}
			}
		}
		return highestLayer;
	},

	/**
	 * Gets the zindex of a given id.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} id The modal with the id to move.
	 * @return {void}
	 */
	getZIndexFromId(id) {
		if (!this.idExists(id)) {
			this.error.doError(
				'Id ("' + id + '")for getting ZIndex does not exist!'
			);
			return this.startZIndex;
		}
		const layer = this.getLayerFromId(id);
		return this.getZIndex(layer);
	},

	/**
	 * Gets animation duration.
	 *
	 * Gets the duration of the fading and zooming. Used to determine
	 * how long to wait to clear modal.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} id    The id to get max fade.
	 * @param {string} mode  'in' for fade in and zoom in time, 'out' for fade out nd zoom out time.
	 * @param {string} mode2 'all' for including blockpage fade out else 'noBlockPage' for excluding block page.
	 * @return {number} The max fade in milliseconds.
	 */
	getMaxAnimationDuration(id, mode = 'out', mode2 = 'all') {
		let zoom = 0;
		let add = 'Out';
		if (mode === 'in') {
			add = 'In';
		}
		let doit = false;
		if (
			this.getSettingList(id, 'animation', 'zoom') === true ||
			this.getSettingList(id, 'animation', 'zoomX') === true ||
			this.getSettingList(id, 'animation', 'zoomY') === true
		) {
			doit = true;
		}
		if (
			this.getSettingList(id, 'animation' + add, 'zoom') === true ||
			this.getSettingList(id, 'animation' + add, 'zoomX') === true ||
			this.getSettingList(id, 'animation' + add, 'zoomY') === true
		) {
			doit = true;
		}

		if (doit === true) {
			if (mode === 'out') {
				zoom = this.getSetting(id, 'zoomOutDuration');
			} else {
				zoom = this.getSetting(id, 'zoomInDuration');
			}
		}
		let fade = 0;
		doit = false;
		if (this.getSettingList(id, 'animation', 'fade') === true) {
			doit = true;
		}
		if (this.getSettingList(id, 'animation' + add, 'fade') === true) {
			doit = true;
		}

		if (doit === true) {
			if (mode === 'out') {
				fade = this.getSetting(id, 'fadeOutDuration');
			} else {
				fade = this.getSetting(id, 'fadeInDuration');
			}
		}
		let blockPageFade = 0;
		if (mode2 === 'all') {
			if (this.getConfig('blockPageFade') === true) {
				if (mode === 'out') {
					blockPageFade = this.getConfig('blockpageFadeOut');
				} else {
					blockPageFade = this.getConfig('blockpageFadeIn');
				}
			}
		}
		return Math.max(zoom, fade, blockPageFade);
	},

	/**
	 * Opening same id.
	 *
	 * Is true when opening / closing modal with same unique id.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {number}
	 */
	openingSameId: false,

	/**
	 * Sets the next modal with same id to open.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {Object} settings The settings of the next modal to open.
	 * @param {string} id       The id of the next modal to open.
	 *
	 * @return {void}
	 */
	setNextModalOpen(settings, id) {
		this.nextModalSettings = settings;
		this.nextModalId = id;
	},

	/**
	 * The settings of the next id to open.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {Object}
	 */
	nextModalSettings: {},

	/**
	 * The next modal id to open.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {string}
	 */
	nextModalId: '',

	/**
	 * Open next modal.
	 *
	 * Opens the next modal with same id after the last modal has closed.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} idLast The id of the last modal.
	 *
	 * @return {void}
	 */
	openNextModal(idLast) {
		if (idLast === this.nextModalId) {
			this.open(this.nextModalSettings, idLast);
			this.nextModalId = '';
			this.nextModalSettings = {};
			this.openingSameId = false;
		}
	},

	/**
	 * Sets block page z-index.
	 *
	 * Sets the block page z index to the highest layer -1.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} mode 'blockLower' (default) to block lower than the
	 *                      highest. 'blockAll' to block also the highest.
	 * @return {void}
	 */
	setBetweenBlockPage(mode = 'blockLower') {
		const highestLayer = this.getHighestLayer();
		document
			.querySelectorAll('.wpcon-mm-block-page-between')
			.forEach((element) => {
				element.remove();
			});

		// No modal is open.
		if (highestLayer === 0) {
			return;
		}

		// Use block page (not between) if one modal is open and set the color.
		if (this.countModalsOpen() === 1 && mode !== 'blockAll') {
			document
				.querySelectorAll('.wpcon-mm-block-page')
				.forEach((element) => {
					element.style.backgroundColor = this.getConfig(
						'blockPageBackgroundColor'
					);
				});
			return;
		}
		let currentZIndex = 1;
		const element = document.getElementById(
			'wpcon-mm-container-' + highestLayer
		);
		if (element) {
			currentZIndex = window.getComputedStyle(element).zIndex;
		}
		if (currentZIndex === 1) {
			this.error.doError(
				'Container element not found while checking for ZIndex!'
			);
		}

		const newElement = document.createElement('div');
		newElement.className = 'wpcon-mm-block-page-between';

		document
			.querySelectorAll('.wpcon-mm-block-page')
			.forEach((element2) => {
				element2.style.backgroundColor = 'transparent';
			});

		const highestLayerElement = document.getElementById(
			'wpcon-mm-container-' + highestLayer
		);
		if (highestLayerElement) {
			highestLayerElement.parentNode.insertBefore(
				newElement,
				highestLayerElement
			);
		}
		let zindex = parseInt(currentZIndex) - 1;
		if (mode === 'blockAll') {
			zindex = parseInt(currentZIndex) + 100;
		}
		this.styleBlockPage(
			this.getBlockPageWidth(highestLayer),
			zindex,
			'between'
		);

		this.setBlockPageBetweenCloseEvent();
	},

	/**
	 * Gets the block page width.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {number|string} layerOrId The layer or id of the modal.
	 * @return {string} The width of the block page.
	 */
	getBlockPageWidth(layerOrId) {
		let blockWidth = this.getSetting(layerOrId, 'blockPageWidth');
		// If customize controls width.
		if (blockWidth === 'customizeControls') {
			const element = document.querySelector('#customize-controls');
			if (element) {
				// Get the width of Customizer bar.
				blockWidth = element.offsetWidth + 'px';
			}
		}
		return blockWidth;
	},

	/**
	 * Gets if value in list of setting from given modal id.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} id        The modal id.
	 * @param {string} setting   The setting to get.
	 * @param {string} listValue The value in the list.
	 * @return {boolean} True if value is in list.
	 */
	getSettingList(id, setting, listValue) {
		const settingValue = this.getSetting(id, setting);
		if (typeof settingValue !== 'string') {
			return false;
		}
		const listArray = settingValue.split(',');
		for (let i = 0; i < listArray.length; i++) {
			if (listArray[i].toLowerCase().trim() === listValue.toLowerCase()) {
				return true;
			}
		}
		return false;
	},

	/**
	 * Initializes and opens a modal window.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {Object} settings The settings of the modal window to open.
	 *
	 *                          {number} 'height' : The height of the modal (px) (default : 700)
	 *                          {number} 'width' : The width of the modal (px) (default : 300)
	 *                          {string} 'top' : The CSS value for the space to the top of the window.
	 *                          'middle' aligns the modal to the center of the window
	 *                          height.
	 *                          (default : 'middle')
	 *                          {string} 'left' : The CSS value for the space to the left of the window.
	 *                          'middle' to align center of window width. If 'wholeWith'
	 *                          is set to true the modal gets centerd in the whole
	 *                          window. If 'blockPageWidth'	is set to 'customizeControls', the modal gets
	 *                          centers in the Customizer. (default : 'middle')
	 *                          {function|false} 'onInit' : Runs the callback function after modal opens.
	 *                          (default : false)
	 *                          {string} 'onClose' : Runs the callback function when modal closes
	 *                          use string to create function of the string. (default : false)
	 *                          {boolean} 'trapFocusTabbing' : Stops the tabbing in Customize and preview.
	 *                          (default : true)
	 *                          {boolean} 'closable' : Prevents the modal to close when pressing ESC key
	 *                          or clicking on block page and hides the close image.
	 *                          (int) 'closeDelay' : Closes the modal automarically after set milli seconds.
	 *                          0 for not closing. (default : 0)
	 *                          (string) 'blockBackground' : 'solid' for block page. 'transparent' for no
	 *                          block page. (default : 'solid')
	 *                          {string} 'innerTemplate' : The template of the inner content of the modal. (default :
	 *                          '{content}'
	 *                          {boolean} 'multiSameId' : Multiple modals with same id. If this is set to false,
	 *                          modals with same id get closed, else the id will be
	 *                          added with the layer number. (default : false)
	 *                          {number} 'layerLevel' : Sets the layerLevel of the modal. from 1-10, which animations the odering
	 *                          of the modal. Modals with layerLevel 1 are the lowest modals.
	 *                          {bool|string} 'focus' : False for setting the focus on the first
	 *                          focussable element when modal is open. (String)
	 *                          The HTML selector to set the focus when modal
	 *                          is open. (default : false)
	 *                          {boolean} 'cursorFocusButtons' : True to use the cursor keyboard keys to change
	 *                          the focus of the buttons. (default : false)
	 *                          {string} 'backgroundColor' : Set the CSS value of the background color
	 *                          of the modal. (default : '#fff')
	 *                          {number} 'freeze' : Blocks the modal for the set number of milli seconds.
	 *                          This is used to prevent unwanted clicking on the modal.
	 * @param {string} id       The id of the modal to open. (default : 'modal').
	 * @return {void}
	 */
	open(settings, id = 'modal') {
		const orgId = id;

		// Do stuff when all modals are closed.
		if (this.countModalsOpen() === 0 && this.openingSameId === false) {
			// Save the active element which is focused on page.
			this.focussedElBeforeOpen = this.getActiveElement();
			this.scrollPosition = null;
		}

		/*
		 * If 'multiSameId' setting is set, the layer number gets
		 * added to the id.
		 */
		// @todo add || getDefaultSetting('multiSameId') === true.
		if (true === settings.multiSameId) {
			id = this.getMultiSameId(id, settings);

			// If there is a modal open with the same id.
		} else if (this.idExists(id) === true) {
			if (this.openingSameId === false) {
				this.openingSameId = true;

				// Close current modal.
				this.close(id);
			}
			this.handleIsOpening(id, 'useClearTimeout');

			this.setBetweenBlockPage('blockLower');
			// Set modal with new modal id to reopen when finished closing.
			this.setNextModalOpen(settings, id);
			return;
		}
		this.setBetweenBlockPage('blockLower');

		this.blockCloseClicks = true;

		setTimeout(() => {
			this.blockCloseClicks = false;
		}, 1000);

		// If there are modals open.
		if (this.countModalsOpen() > 0) {
			// Save the focus of the parent modal.
			this.saveModalFocus();

			// No modals are open.
		} else {
			// Reset the storing of modal reset focusses.
			this.storeResetFocus = {};
		}

		this.setSettings(settings, id);
		this.setSetting(id, 'id', id);
		if (orgId !== id) {
			this.setSetting(id, 'orgId', orgId);
		}
		this.handleIsOpening(id, 'useClearTimeout');

		// Get new layer.
		const newLayer = this.getNewLayer(this.getSetting(id, 'layerLevel'));

		// Set new layer.
		this.setSetting(id, 'layer', newLayer);

		// Set last opend layer for focussing if same as highest layer.
		this.lastOpendLayer = newLayer;

		this.modalOpen[id] = true;

		this.setOpenModalsWithBlockPage();

		if (
			this.getSetting(id, 'blockBackground') === 'solid' &&
			this.openModalsWithBlockPage === false &&
			document.querySelector('.wpcon-mm-block-page') === null
		) {
			this.addBlockPage(id);
		}

		// Adds HTML to modal box.
		this.addOuterContentContainer(this.getContent(id), id);

		// Adds the CSS styles of the modal.
		this.styleModal(id);

		// Enable / disable scrolling of the body.
		if (this.getSetting(id, 'disableScrolling') === true) {
			this.disableScrolling();
		} else {
			this.scrollPosition = null;
			this.enableScrolling();
		}

		// Call callback on init.
		if (typeof this.getSetting(id, 'onInit') === 'function') {
			const onInit = this.getSetting(id, 'onInit');
			onInit();
		}

		// Resize if outerTemplate is being used.
		this.doInnerContentResize();

		this.zoomAnimation(id, 'in');

		if (this.getSetting(id, 'freeze') > 0) {
			// Adds freeze modal.
			this.addFreezeModal(id);
		}
		if (
			this.getSettingList(id, 'animation', 'fade') === true ||
			this.getSettingList(id, 'animationIn', 'fade') === true
		) {
			const fadeInDuration = this.getSetting(id, 'fadeInDuration');
			if (fadeInDuration > 0) {
				// Select the element by ID
				const element = document.getElementById(
					'wpcon-mm-container-' + newLayer
				);
				this.fade(element, fadeInDuration);
			}
		}

		this.setOpenModalsWithBlockPage();
		if (
			this.openModalsWithBlockPage === false &&
			this.openingSameId === false
		) {
			const blockPageElement = document.querySelector(
				'.wpcon-mm-block-page'
			);
			if (blockPageElement !== null) {
				if (this.getConfig('blockPageFade') === false) {
					blockPageElement.style.display = '';
				} else {
					this.fade(
						blockPageElement,
						this.getConfig('blockpageFadeIn')
					);
					setTimeout(() => {
						blockPageElement.style.display = 'flex';
					}, 10);
				}
			}
		}

		this.doLockKeys();

		this.initCloseEvents(id);
		this.initCloseDelay(id);

		this.initBlockTabbing(id);

		this.setBetweenBlockPage('blockLower');
		this.updateBlockPageWidth('force');
		this.handleIsOpening(id, 'useClearTimeout');
		let wait = this.getMaxAnimationDuration(id, 'in');
		if (this.openModalsWithBlockPage === true) {
			wait = this.getMaxAnimationDuration(id, 'in', 'noBlockPage');
		}
		setTimeout(() => {
			const onAfterOpen = this.getSetting(id, 'onAfterOpen');
			// Call callback on init after open.
			if (typeof onAfterOpen === 'function') {
				onAfterOpen();
			}
		}, wait);
	},

	/**
	 * Function to handle the fade-in effect.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {Object}   el       The element to fadein.
	 * @param {number}   duration The duration of the fade in in milliseconds.
	 * @param {string}   type     'in' to fade in and 'out' to fade out.
	 * @param {Function} onFinish Function to be called on finish.
	 *
	 * @return {void}
	 */
	fade(el, duration, type = 'in', onFinish = () => {}) {
		if (el === null) {
			return;
		}
		// Ensure the element is initially hidden
		el.style.opacity = 0;
		if (type === 'în') {
			el.style.display = ''; // Ensure the element is visible (not `display: none`)
		}

		let start = 0;
		let end = 1;
		if (type === 'out') {
			start = 1;
			end = 0;
		}

		// Create the animation
		el.animate(
			[
				{ opacity: start }, // Start state
				{ opacity: end }, // End state
			],
			{
				duration,
				easing: 'linear', // Optional: Customize the easing function
				fill: 'forwards', // Keep the final state after the animation
			}
		).onfinish = () => {
			onFinish(); // Call the provided callback function when the animation finishes
		};
		/*el.style.opacity = 0;
		el.style.display = ''; // Ensure the element is shown

		let last = +new Date();
		const tick = function () {
			el.style.opacity =
				+el.style.opacity + (new Date() - last) / duration;
			last = +new Date();

			if (+el.style.opacity < 1) {
				requestAnimationFrame(tick);
			}
		};

		tick();*/
	},

	/**
	 * Handles the is opening.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} id   The modal id.
	 * @param {string} mode 'useClearTimeout' to use clear timeout
	 *                      else 'noClearTimeout'.
	 * @return {void}
	 */
	handleIsOpening(id, mode) {
		if (this.idExists(id) === false) {
			return;
		}
		if (this.getSetting(id, 'isOpeningDone') !== true) {
			this.setSetting(id, 'isOpening', true);
			this.setSetting(id, 'isOpeningDone', true);
		}
		if (this.isOpeningTimeoutHandler !== 0 && mode === 'useClearTimeout') {
			clearTimeout(this.isOpeningTimeoutHandler);
		}
		this.isOpeningTimeoutHandler = setTimeout(() => {
			if (this.idExists(id) === false) {
				return;
			}
			this.setSetting(id, 'isOpening', false);
			this.setSetting(id, 'isOpeningDone', false);
			if (this.openingSameId === true) {
				this.nextModalId = '';
				this.nextModalSettings = {};
				this.openingSameId = false;
			}
		}, this.getConfig('blockClose'));
	},

	/**
	 * Gets the content of the modal.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} id The modal id.
	 * @return {string} The content.
	 */
	getContent(id) {
		let content = false;
		const elementId = this.getSetting(id, 'elementId');
		let elementIdContent = '';
		if (typeof elementId === 'string' && elementId.trim() !== '') {
			const elementIdContentHTML = this.getElementIdContent(
				this.getSetting(id, 'elementId')
			);
			const innerTemplate = this.getSetting(id, 'innerTemplate');
			if (elementIdContentHTML !== false) {
				if (
					typeof innerTemplate === 'string' &&
					innerTemplate.trim() !== '' &&
					innerTemplate.indexOf('{elementIdContent}') !== -1
				) {
					elementIdContent = elementIdContentHTML;
				} else {
					content = elementIdContentHTML;
				}
			}
			/*else{
				@todo: add error.
			}*/
		}
		const innerTemplateContent = this.getSetting(id, 'innerTemplate');
		if (
			content === false &&
			typeof this.getSetting(id, 'content') === 'string'
		) {
			const templateRendered = this.renderTemplate(
				id,
				innerTemplateContent,
				elementIdContent
			);
			content = this.getSetting(id, 'content').replace(
				/\{innerTemplate\}/g,
				templateRendered
			);
		}
		if (content === false) {
			content = this.renderTemplate(
				id,
				innerTemplateContent,
				elementIdContent
			);
		}
		return content;
	},

	/**
	 * Gets the HTML content of an element of id.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} HTMLId The HTML id.
	 * @return {false|string} The content of the HTML id or false if not found.
	 */
	getElementIdContent(HTMLId) {
		if (document.getElementById(HTMLId) === null) {
			return false;
		}
		return document.getElementById(HTMLId).innerHTML;
	},

	/**
	 * Does the in / out animation of the modal.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} id   The id of the modal to do the animation on.
	 * @param {string} mode 'in' or 'out'.
	 * @return {void}
	 */
	zoomAnimation(id, mode) {
		let add = 'Out';
		if (mode === 'in') {
			add = 'In';
		}
		let zoomType = false;
		if (
			this.getSettingList(id, 'animation', 'zoomX') === true ||
			this.getSettingList(id, 'animation' + add, 'zoomX')
		) {
			zoomType = 'zoomX';
		}
		if (
			this.getSettingList(id, 'animation', 'zoomY') === true ||
			this.getSettingList(id, 'animation' + add, 'zoomY')
		) {
			zoomType = 'zoomY';
		}
		if (
			(this.getSettingList(id, 'animation', 'zoomX') === true &&
				this.getSettingList(id, 'animation', 'zoomY') === true) ||
			(this.getSettingList(id, 'animation' + add, 'zoomX') === true &&
				this.getSettingList(id, 'animation' + add, 'zoomY') === true)
		) {
			zoomType = 'zoom';
		}
		if (
			this.getSettingList(id, 'animation', 'zoom') === true ||
			this.getSettingList(id, 'animation' + add, 'zoom') === true
		) {
			zoomType = 'zoom';
		}
		/*
		 * Don't call zoom animation if animation setting has not zoom,
		 * zoomX or zoomY in it's list.
		 */
		if (zoomType === false) {
			return;
		}
		this.doZoomAnimation(id, zoomType, mode);
	},

	/**
	 * Locks keys after opening or closing.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return {void}
	 */
	doLockKeys() {
		const lockKeysConfig = this.getConfig('lockKeys');
		if (!lockKeysConfig > 0) {
			return;
		}
		this.lockKeys = true;
		setTimeout(() => {
			this.lockKeys = false;
		}, lockKeysConfig);
	},

	/**
	 * Lock Keys
	 *
	 * If set to true the keys will be locked.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {boolean}
	 */
	lockKeys: false,

	/**
	 * Gets multi same ids.
	 *
	 * This method gets called when opening a modal with the 'multiSameId'
	 * setting set to true and adds the layer number to the id of the
	 * opening modal.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} id       The id of the opening modal.
	 * @param {Object} settings The settings of the opening modal.
	 * @return {string} The new id added with the layer number.
	 */
	getMultiSameId(id, settings) {
		/*
		 * Gets the layerLevel of the modal. There is 'low',
		 * 'middle' and 'high', which animations the odering
		 * of the modal. Modals with layerLevel 'low' are the
		 * lowest modals.
		 */
		let layerLevel;
		if (typeof settings.layerLevel === 'undefined') {
			layerLevel = 1;
		} else {
			layerLevel = settings.layerLevel;
		}
		return id + '-' + this.getNewLayer(layerLevel);
	},

	/**
	 * Inits close modal after delay.
	 *
	 * Initializes the close timeout if the 'closeDelay' setting is
	 * greater than 0. The 'closeDelay' specifies the number of
	 * milliseconds before the window closes automatically again.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} id The id to delay.
	 * @return {void}
	 */
	initCloseDelay(id) {
		// Handles closing modal after delay.
		if (this.getSetting(id, 'closeDelay') > 0) {
			const timeoutHandler = setTimeout(
				() => {
					// Check if modal has been closed already.
					if (this.idExists(id)) {
						this.setSetting(id, 'closeDelayHandler', 0);
						this.close(id);
					}
				},
				this.getSetting(id, 'closeDelay')
			);
			this.setSetting(id, 'closeDelayHandler', timeoutHandler);
		}
	},

	/**
	 * Do Zoom Animation.
	 *
	 * Does the zooming or zoom x/y animation in or out.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} id            The id to zoom/scale.
	 * @param {string} animationType 'zoom', 'zoomX', 'zoomY'.
	 * @param {string} mode          'in', 'out'
	 * @return {void}
	 */
	doZoomAnimation(id, animationType, mode) {
		const layer = this.getLayerFromId(id);
		let duration = 0;
		if (mode === 'in') {
			duration = this.getSetting(id, 'zoomInDuration');
		} else {
			duration = this.getSetting(id, 'zoomOutDuration');
		}
		let start = 0;
		let end = 1;
		if (mode === 'out') {
			start = 1;
			end = 0;
		}
		let scaleType = 'scale';
		if (animationType === 'zoomX') {
			scaleType = 'scaleX';
		}
		if (animationType === 'zoomY') {
			scaleType = 'scaleY';
		}
		const translate = WPConMultiModals.getSetting(id, 'translate');
		const containerElement = document.getElementById(
			'wpcon-mm-container-' + layer
		);
		containerElement.animate(
			[
				{ transform: `${translate}${scaleType}(${start})` },
				{ transform: `${translate}${scaleType}(${end})` },
			],
			{
				duration,
				fill: 'forwards',
			}
		);
	},

	/**
	 * Init remove tabbing open.
	 *
	 * Initializes the blocking of the tabs of the modal
	 * when modal opens.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} id The id of the opening modal.
	 * @return {void}
	 */
	initBlockTabbing(id) {
		if (this.getSetting(id, 'freeze') > 0) {
			// Block also the opening modal, because it is freezed.
			this.handleTrapFocusTabbing('all');
		}

		if (this.getSetting(id, 'freeze') === 0) {
			this.handleTrapFocusTabbing('trapExceptHighest');
		}
	},

	/**
	 * Handles tabbing.
	 *
	 * Calls the blocking of the tabbing for single or multiple opened
	 * modals, if "removeTabbing" setting is set to true. Gets called
	 * when opening a new modal.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} all If set to 'all', the tabbing of all open modals
	 *                     and the highest modal gets also blocked. 'trapExceptHighest'
	 *                     (default) Tabbing of all open modals, except the
	 *                     highest get turned off.
	 * @return {void}
	 */
	handleTrapFocusTabbing(all = 'trapExceptHighest') {
		const highestLayer = this.getHighestLayer();
		if (this.getSetting(highestLayer, 'trapFocusTabbing') === true) {
			this.doTrapFocusTabbing(all);
		} else {
			this.doTrapFocusTabbing(false);
		}
	},

	/**
	 * Counts open modals.
	 *
	 * Counts how many modals are open, or counts how
	 * many modals are open with a given setting name and
	 * value.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string|null} [settingName]  The setting name to count. Null (default) for
	 *                                     counting all open modals.
	 * @param {*|null}      [settingValue] The setting value to count. Null (default) for
	 *                                     counting all modals.
	 * @return {number} The amount of modals which are open.
	 */
	countModalsOpen(settingName = null, settingValue = null) {
		let counter = 0;
		for (const id in this.settings) {
			if (typeof this.settings[id].id !== 'undefined') {
				if (null !== settingName) {
					if (this.settings[id][settingName] === settingValue) {
						counter++;
					}
				} else {
					counter++;
				}
			}
		}
		return counter;
	},

	/**
	 * There is setting.
	 *
	 * Checks all settings (of all open modals), if a setting of a given
	 * setting name and setting value exists.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} settingName  The name of the setting to check.
	 * @param {*}      settingValue The value of the setting to check.
	 * @param {string} mode         'count' for counting, 'bool' for true of false.
	 *                              'notClosing' to count not closing.
	 * @return {boolean|number} True if there is a setting with the value, else false or
	 *                          number of counts.
	 */
	thereIsSetting(settingName, settingValue, mode = 'bool') {
		let count = 0;
		for (const id in this.settings) {
			if (this.getSetting(id, settingName) === settingValue) {
				if (
					mode === 'count' ||
					(mode === 'notClosing' &&
						this.getSetting(id, 'isClosing') === false)
				) {
					count++;
				} else if (mode === 'bool') {
					return true;
				}
			}
		}
		if (mode === 'count' || mode === 'notClosing') {
			return count;
		}
		return false;
	},

	/**
	 * Gets all iframe documents in an array.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return {Array} An array of all documents of iframes on page.
	 */
	getAllIFrameDocs() {
		const ret = [];
		const iframes = document.querySelectorAll('iframe');
		iframes.forEach((iframe) => {
			const iframeDoc =
				iframe.contentDocument || iframe.contentWindow.document;
			ret.push(iframeDoc);
		});
		return ret;
	},

	/**
	 * Adds event (keypress) for document for focus trap tabbing.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} all 'all' for all modals, 'trapExceptHighest' for all except highest modal.
	 *
	 * @return {void}
	 */
	prepareTrapFocusTabbing(all = 'trapExceptHighest') {
		this.addStartEndTabElements();
		this.trapFocusTabbingState = all;
	},

	/**
	 * Trap focus tabbing state.
	 *
	 * Indicates whether tabbing should be stopped. Possible values
	 * are: false for no tabbing restriction, "trapExceptHighest" to
	 * trap all layers except the highest, and "all" to stop tabbing
	 * entirely.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {false|string}
	 */
	trapFocusTabbingState: false,

	/**
	 * Adds start and end tab elements.
	 *
	 * They are used to focus to the start and the end of
	 * the document.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return {void}
	 */
	addStartEndTabElements() {
		this.removeStartEndTabElements();

		const styles =
			'outline:none;border:none;box-shadow:none;background-color:transparent;';

		// Create the first new element
		const newElement = document.createElement('div');
		newElement.setAttribute('tabindex', '0');
		newElement.setAttribute('id', 'wpcon-mm-starttab');
		newElement.style.cssText = styles;

		// Prepend the first new element to the body
		document.body.prepend(newElement);

		// Create the second new element
		const newElement2 = document.createElement('div');
		newElement2.setAttribute('tabindex', '0');
		newElement2.setAttribute('id', 'wpcon-mm-endtab');
		newElement2.style.cssText = styles;

		// Append the second new element to the body
		document.body.append(newElement2);

		// Function to handle focus event
		function handleFocus() {
			this.scrollPositionIfDisableScrolling();
		}

		// Add event listeners for focus
		document
			.querySelectorAll('#wpcon-mm-starttab, #wpcon-mm-endtab')
			.forEach((el) => {
				el.addEventListener('focus', handleFocus.bind(this));
			});
	},

	/**
	 * Removes the start and end tab elements if exist.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return {void}
	 */
	removeStartEndTabElements() {
		const element1 = document.getElementById('wpcon-mm-starttab');
		if (element1 !== null) {
			element1.remove();
		}

		const element2 = document.getElementById('wpcon-mm-endtab');
		if (element2 !== null) {
			element2.remove();
		}
	},

	/**
	 * Set include and exclude selectors to trap
	 * from tabbing.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string|null} exclude The selectors to exclude {highestLayer} to replace with
	 *                              layer number of the highest layer. Null for exclude
	 *                              highest layer.
	 * @return {void}
	 */
	setExcludeTrapping(exclude = null) {
		this.excludeTabTrapping = exclude;
	},

	/**
	 * Holds the value of selectors to exclude from the tabbing trapping.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {string|null}
	 */
	excludeTabTrapping: null,

	/**
	 * Scrolls to the original position if scrolling is disabled.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return {void}
	 */
	scrollPositionIfDisableScrolling() {
		const highestLayer = this.getHighestLayer();
		if (this.getSetting(highestLayer, 'disableScrolling') === true) {
			this.doScrollPosition();
		}
	},

	/**
	 * Traps focus when tabbing.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {Object} event The event object.
	 * @return {void}
	 */
	trapFocusTabbing(event) {
		if (false === this.trapFocusTabbingState) {
			return;
		}
		const isTabPressed = event.key === 'Tab' || event.keyCode === 9;
		if (!isTabPressed) {
			return;
		}
		const lastBodyFocusSelector = '#wpcon-mm-endtab';
		const firstBodyFocusSelector = '#wpcon-mm-starttab';
		const highestLayer = this.getHighestLayer();
		const trapFocusInBrowser = this.getSetting(
			highestLayer,
			'trapFocusInBrowser'
		);

		// All tabbings are blocked.
		if ('all' === this.trapFocusTabbingState) {
			// No changing of tabbing if trapFocusInBrowser is set to true;
			if (trapFocusInBrowser === true) {
				event.preventDefault();
				return;
			}

			// Focus first tabbing of body if tab + shift to escape the browser.
			if (event.shiftKey) {
				const focusElement = document.querySelector(
					firstBodyFocusSelector
				);
				if (focusElement) {
					focusElement.focus();
				}
				return;
			}

			const focusElement = document.querySelector(lastBodyFocusSelector);
			// Focus last tabbing of body to escape the browser.
			if (focusElement) {
				focusElement.focus();
			}
			return;
		}
		let excludeSelector = '';
		if (typeof this.excludeTabTrapping === 'string') {
			excludeSelector = this.excludeTabTrapping;
		}
		if (this.excludeTabTrapping === null) {
			excludeSelector = '#wpcon-mm-container-' + highestLayer;
		}

		const focusableContent = this.getAllFocusableElements(excludeSelector);
		const firstFocusableElement = focusableContent.at(0);
		const lastFocusableElement = focusableContent.at(-1);

		const bodyElement = document.querySelector('body');

		const activeElement = bodyElement.ownerDocument.activeElement;

		// if shift key pressed for shift + tab combination.
		if (event.shiftKey) {
			// If do not escape browser.
			if (trapFocusInBrowser === true) {
				// If first modal focus element and tabbing to top.
				if (activeElement === firstFocusableElement) {
					event.preventDefault();
					lastFocusableElement.focus();
					return;
				}

				// If focused element is not in exclude selector.
				if (!activeElement.closest(excludeSelector)) {
					event.preventDefault();
					lastFocusableElement.focus();
					return;
				}
			}

			// If first modal focus element and tabbing to top.
			if (activeElement === firstFocusableElement) {
				firstBodyFocusSelector.focus();
				return;
			}

			// If last body focus element and tabbing to top.
			if (activeElement === lastBodyFocusSelector) {
				event.preventDefault();
				lastFocusableElement.focus();
				return;
			}

			// If focused element is not in exclude selector.
			if (!activeElement.closest(excludeSelector)) {
				firstBodyFocusSelector.focus();
			}
			// if tab key is pressed.
		} else {
			// If do not escape browser.
			if (trapFocusInBrowser === true) {
				// If last modal focus element and tabbing down.
				if (activeElement === lastFocusableElement) {
					event.preventDefault();
					firstFocusableElement.focus();
					return;
				}
				// If focused element is not in exclude selector.
				if (!activeElement.closest(excludeSelector)) {
					event.preventDefault();
					firstFocusableElement.focus();
					return;
				}
			}

			// If last modal focus element and tabbing down.
			if (activeElement === lastFocusableElement) {
				document.querySelector(lastBodyFocusSelector).focus();
				return;
			}

			// If first body focus element and tabbing down.
			if (
				activeElement === document.querySelector(firstBodyFocusSelector)
			) {
				event.preventDefault();
				firstFocusableElement.focus();
				return;
			}

			// If focused element is not in exclude selector.
			if (!activeElement.closest(excludeSelector)) {
				firstFocusableElement.focus();
			}
		}
	},

	/**
	 * Removes the stop tabbing.
	 *
	 * After this method has ran the tabbing will work again.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return {void}
	 */
	resetStopTabbing() {
		this.removeStartEndTabElements();
		this.trapFocusTabbingState = false;
	},

	/**
	 * Block the tabbing.
	 *
	 * Blocks all tabbing except the open modal. If 'all' parameter
	 * is set to 'all' the open modal gets blocked aswell. Gets called
	 * when opening a modal without any onther modals open.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 * @param {string} all   If set to 'all', all tabbings get blocked inclusiv
	 *                       the open modal. 'trapExceptHighest' (default) all tabbings get
	 *                       blocked except the open modal. False for not stopping
	 *                       the tabbing.
	 * @param {string} focus 'doFocus' to do focus 'noFocus' for no focus.
	 * @return {void}
	 */
	doTrapFocusTabbing(all = 'trapExceptHighest', focus = 'doFocus') {
		if (false !== all) {
			this.prepareTrapFocusTabbing(all);
		} else {
			this.resetStopTabbing();
		}
		if ('doFocus' === focus) {
			const highestLayer = this.getHighestLayer();
			// Set focus
			this.setDefaultFocus(highestLayer);
		}
	},

	/**
	 * Gets active element.
	 *
	 * Gets active element, the element which is focussed also
	 * in iframe.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {Object} doc The doc object.
	 * @return {Object} The element which is active.
	 */
	getActiveElement(doc = document) {
		let activeElement = doc.activeElement;

		// If the active element is inside a shadow root.
		while (activeElement && activeElement.shadowRoot) {
			activeElement = activeElement.shadowRoot.activeElement;
		}

		// If the active element is an iframe, recursively check inside the iframe.
		if (activeElement && activeElement.tagName === 'IFRAME') {
			try {
				const iframeDoc =
					activeElement.contentDocument ||
					activeElement.contentWindow.document;
				return this.getActiveElement(iframeDoc);
			} catch (e) {
				//Cannot access iframe contents due to cross-origin restrictions.
			}
		}

		return activeElement;
	},

	/**
	 * Focussed element before open.
	 *
	 * This is the element before open of the modal, to
	 * focus again when modal get closed.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {Object} The element which is focused before opening the modal.
	 */
	focussedElBeforeOpen: null,

	/**
	 * Gets new layer.
	 *
	 * Returns the new layer of a layerLevel. Gets new layer over
	 * between 1 and 100, depending on the layerLevel.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {number} layerLevel THe layerLevel between 1 and 10.
	 * @return {number} The new layer.
	 */
	getNewLayer(layerLevel) {
		// Gets lowest layer of a layerLevel.
		let lowestLayer = this.getLowestLayer(layerLevel);

		const highestLayer = layerLevel * 10;

		/*
		 * Handles new layers of a layerLevel.
		 */
		if (lowestLayer === 0) {
			return highestLayer;
		}

		/*
		 * New layer is lowest layer of the layerLevel minus one, that the
		 * first opened modal (of a layerLevel) is on the top.
		 */
		lowestLayer--;

		return lowestLayer;
	},

	/**
	 * Escapes braces.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} subject The subject to replace.
	 * @return {string} The escaped string.
	 */
	escapeBraces(subject) {
		subject = subject.replace(/\{/g, 'xxxabcPOnuceISNOEpaxY1293xxx');
		subject = subject.replace(/\}/g, 'xxxCaeSAxetdfsrEXArpaxY32xxx');
		return subject;
	},

	/**
	 * Renders template.
	 *
	 * Replaces the placeholders of the replace setting and {elementIdContent},
	 * {innerContent}
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} id               The id of the modal.
	 * @param {string} template         The template to render template of outerTemplate.
	 * @param {string} elementIdContent The content to replace with the {elementIdContent} placeholder.
	 * @param {string} innerContent     The content div (.wpcon-mm-outer-content).
	 * @return {string} The renderd template.
	 */
	renderTemplate(id, template, elementIdContent, innerContent = '') {
		template = this.escapeBraces(template);
		if (typeof template === 'string' && template.trim() === '') {
			return '';
		}
		if (typeof template !== 'string') {
			return '';
		}
		const replaceSetting = this.getSetting(id, 'replace');
		let rendered = template;
		rendered = this.replacePlaceHolders(
			'elementIdContent',
			elementIdContent,
			rendered
		);
		rendered = this.replacePlaceHolders(
			'innerContent',
			innerContent,
			rendered
		);
		let buttons = '';
		if (replaceSetting.buttons !== undefined) {
			const buttonSettings = replaceSetting.buttons;
			if (buttonSettings.trim() !== '' && buttonSettings !== false) {
				buttons =
					'<div class="wpcon-mm-buttons-container">' +
					buttonSettings +
					'</div>';
			}
		}
		rendered = this.replacePlaceHolders('buttons', buttons, rendered);

		if (typeof replaceSetting !== 'object') {
			rendered = this.removeUnusedPlaceHolders(rendered);
			return rendered;
		}

		const replaceIds = this.getSetting(id, 'replaceIds');

		if (replaceIds !== false && typeof replaceIds === 'object') {
			// Loops through replace ids setting and replaces the place holders with HTML content of HTML id.
			for (const replaceIdsKey in replaceIds) {
				const element = document.getElementById(
					replaceIds[replaceIdsKey]
				);
				if (element) {
					rendered = this.replacePlaceHolders(
						replaceIdsKey,
						element.innerHTML,
						rendered
					);
				}
			}
		}

		// Loops through replace setting and replaces the place holders.
		for (const replaceKey in replaceSetting) {
			rendered = this.replacePlaceHolders(
				replaceKey,
				replaceSetting[replaceKey],
				rendered
			);
		}
		rendered = this.removeUnusedPlaceHolders(rendered);

		return rendered;
	},

	/**
	 * Removes unused placeholders.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} content The content.
	 * @return {string} The cleaned content.
	 */
	removeUnusedPlaceHolders(content) {
		// Remove unused pre post placeholders.
		content = content.replace(
			/xxxabcPOnuceISNOEpaxY1293xxxxxxabcPOnuceISNOEpaxY1293xxx.*?xxxabcPOnuceISNOEpaxY1293xxx.*?xxxCaeSAxetdfsrEXArpaxY32xxx.*?xxxCaeSAxetdfsrEXArpaxY32xxxxxxCaeSAxetdfsrEXArpaxY32xxx/g,
			''
		);

		// Remove unused simple placeholders.
		content = content.replace(
			/xxxabcPOnuceISNOEpaxY1293xxx.*?xxxCaeSAxetdfsrEXArpaxY32xxx/g,
			''
		);

		return content;
	},

	/**
	 * Replaces placeholders.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} replaceKey  The replace key.
	 * @param {string} replaceWith The content to replace with.
	 * @param {string} subject     The subject of the replacement.
	 * @return {string} The replaced subject.
	 */
	replacePlaceHolders(replaceKey, replaceWith, subject) {
		// Replace placeholder with pre post content.
		subject = this.replacePrePostTemplate(subject, replaceKey, replaceWith);

		// Replace simple place holders.
		const regex = new RegExp(
			`xxxabcPOnuceISNOEpaxY1293xxx${replaceKey}xxxCaeSAxetdfsrEXArpaxY32xxx`,
			'g'
		);
		subject = subject.replace(regex, replaceWith);
		return subject;
	},

	/**
	 * Replaces pre post template.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} content     The content to search.
	 * @param {string} replaceKey  The key to search.
	 * @param {Object} replaceWith The replace value.
	 *
	 * @return {string} The replaced content.
	 */
	replacePrePostTemplate(content, replaceKey, replaceWith) {
		const regex = new RegExp(
			`xxxabcPOnuceISNOEpaxY1293xxxxxxabcPOnuceISNOEpaxY1293xxx(.*?)xxxabcPOnuceISNOEpaxY1293xxx${replaceKey}xxxCaeSAxetdfsrEXArpaxY32xxx(.*?)xxxCaeSAxetdfsrEXArpaxY32xxxxxxCaeSAxetdfsrEXArpaxY32xxx`,
			'g'
		);

		return content.replace(regex, (match, p1, p2) => {
			return p1 + replaceWith + p2;
		});
	},

	/**
	 * Get modal box.
	 *
	 * Gets the modal box and appends it to the
	 * block page.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} HTML The HTML to be added to the modal box.
	 * @param {string} id   The modal id.
	 * @return {void}.
	 */
	addOuterContentContainer(HTML, id) {
		let replaceHTML;
		const layer = this.getSetting(id, 'layer');
		let classId = id;
		if (typeof this.getSetting(id, 'orgId') === 'string') {
			classId = this.getSetting(id, 'orgId');
		}
		let image = this.getSetting(id, 'closeButtonImage');
		if (image === 'closeEllipse') {
			image = `<svg width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
	<circle cx="12" cy="12" r="12" fill="{bgcolor}"/>
    <path d="M8.00386 9.41816C7.61333 9.02763 7.61334 8.39447 8.00386 8.00395C8.39438 7.61342 9.02755 7.61342 9.41807 8.00395L12.0057 10.5916L14.5907 8.00657C14.9813 7.61605 15.6144 7.61605 16.0049 8.00657C16.3955 8.3971 16.3955 9.03026 16.0049 9.42079L13.4199 12.0058L16.0039 14.5897C16.3944 14.9803 16.3944 15.6134 16.0039 16.0039C15.6133 16.3945 14.9802 16.3945 14.5896 16.0039L12.0057 13.42L9.42097 16.0048C9.03045 16.3953 8.39728 16.3953 8.00676 16.0048C7.61624 15.6142 7.61624 14.9811 8.00676 14.5905L10.5915 12.0058L8.00386 9.41816Z" fill="{color}"/>
    <path fill-rule="evenodd" clip-rule="evenodd" d="M23 12C23 18.0751 18.0751 23 12 23C5.92487 23 1 18.0751 1 12C1 5.92487 5.92487 1 12 1C18.0751 1 23 5.92487 23 12ZM3.00683 12C3.00683 16.9668 7.03321 20.9932 12 20.9932C16.9668 20.9932 20.9932 16.9668 20.9932 12C20.9932 7.03321 16.9668 3.00683 12 3.00683C7.03321 3.00683 3.00683 7.03321 3.00683 12Z" fill="{color}"/>
</svg>`;
		}
		if (image === 'closeCircle') {
			image = `<svg width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path opacity="1" d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" fill="{bgcolor}"/>
<path d="M13.0594 12.0001L15.3594 9.70011C15.6494 9.41011 15.6494 8.93011 15.3594 8.64011C15.0694 8.35011 14.5894 8.35011 14.2994 8.64011L11.9994 10.9401L9.69937 8.64011C9.40937 8.35011 8.92937 8.35011 8.63938 8.64011C8.34938 8.93011 8.34938 9.41011 8.63938 9.70011L10.9394 12.0001L8.63938 14.3001C8.34938 14.5901 8.34938 15.0701 8.63938 15.3601C8.78938 15.5101 8.97937 15.5801 9.16937 15.5801C9.35937 15.5801 9.54937 15.5101 9.69937 15.3601L11.9994 13.0601L14.2994 15.3601C14.4494 15.5101 14.6394 15.5801 14.8294 15.5801C15.0194 15.5801 15.2094 15.5101 15.3594 15.3601C15.6494 15.0701 15.6494 14.5901 15.3594 14.3001L13.0594 12.0001Z" fill="{color}"/>
</svg>`;
		}
		let imgHTML = '';
		if (image.indexOf('<') !== -1) {
			imgHTML = image;
			imgHTML = imgHTML.replace(
				/\{size\}/g,
				this.getSetting(id, 'closeButtonSize')
			);
			imgHTML = imgHTML.replace(
				/\{color\}/g,
				this.getSetting(id, 'closeButtonColor')
			);
			imgHTML = imgHTML.replace(
				/\{bgcolor\}/g,
				this.getSetting(id, 'closeButtonBgcolor')
			);
		} else {
			imgHTML =
				'<img src="' + image + '" style="width:100%;height:100%">';
		}
		const modalClass = 'wpcon-mm-' + this.stringToClassName(classId);
		replaceHTML =
			'<div class="wpcon-mm-container ' +
			modalClass +
			'" id="wpcon-mm-container-' +
			layer +
			'"><a tabindex="0" style="cursor:pointer" id="wpcon-mm-close-' +
			layer +
			'" class="wpcon-mm-close" aria-label="Close Modal">' +
			imgHTML +
			'</a>' +
			'<div class="wpcon-mm-content-container" id="wpcon-mm-content-container-' +
			layer +
			'" role="dialog" aria-modal="true" aria-label="' +
			'"><div id="wpcon-mm-outer-content-' +
			layer +
			'" class="wpcon-mm-outer-content">--outerContent--</div></div></div>';
		const outerTemplate = this.getSetting(id, 'outerTemplate');
		const outerContent = this.renderTemplate(
			id,
			outerTemplate,
			'',
			'<div id="wpcon-mm-inner-content-' +
				layer +
				'" class="wpcon-mm-inner-content" style="overflow:auto;">--innerContent--</div>'
		);
		replaceHTML = replaceHTML.replace('--outerContent--', outerContent);
		replaceHTML = replaceHTML.replace('--innerContent--', HTML);
		const parser = new DOMParser();
		const doc = parser.parseFromString(replaceHTML, 'text/html');
		const content = doc.body.firstChild;

		// Remove replace id elements in inner content.
		const replaceIds = this.getSetting(id, 'replaceIds');
		if (replaceIds !== false && typeof replaceIds === 'object') {
			for (const replaceIdsKey in replaceIds) {
				const element = doc.getElementById(replaceIds[replaceIdsKey]);
				if (element) {
					element.remove();
				}
			}
		}

		// @todo check and test solid, transparent.

		// Append the content to the appropriate parent element
		if (this.getSetting(id, 'blockBackground') === 'solid') {
			const element = document.querySelector('.wpcon-mm-block-page');
			if (element) {
				document
					.querySelector('.wpcon-mm-block-page')
					.appendChild(content);
			}
		} else {
			document.body.appendChild(content);
		}
	},

	/**
	 * Wait window is open flag.
	 *
	 * Holds the wait window is open fag, which is true when
	 * wait window is open, else false.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {boolean}
	 */

	waitIsOpen: false,

	/**
	 * Wait timeout delay handler.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {number}
	 */
	waitTimeoutHandler: 0,

	/**
	 * Opens Wait Modal
	 *
	 * Displays a busy GIF in a modal for longer loading and
	 * running time. You can set a title. Gets closed after 30
	 * seconds, which can happen when there was an error.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} title      The title of the wait modal.
	 * @param {number} delay      The delay to open.
	 * @param {number} closeDelay The delay to close.
	 * @return {void}
	 */

	openWait(title = '', userSettings = false, delay = 0, closeDelay = 30000) {
		if (true === this.waitIsOpen) {
			return;
		}
		this.blockAll();
		if (delay > 0) {
			clearTimeout(this.waitTimeoutHandler);
			this.waitTimeoutHandler = setTimeout(() => {
				this.waitTimeoutHandler = 0;
				this.openWait(title, 0, closeDelay);
			}, delay);
			return;
		}

		let innerTemplate = '';
		const img = `<svg width="70px" height="70px" viewBox="0 0 100 100" class="wpcon-spinner"><circle cx="50" cy="50" r="40"></circle></svg>`;
		if ('' !== title) {
			const titleHTML =
				'<h2 style="text-align:center;margin:0;margin-top:5px;margin-bottom:7px;padding:0">' +
				title +
				'</h2>';

			innerTemplate = titleHTML + img;
		} else {
			innerTemplate = img;
		}

		const settings = {
			layerLevel: 10,
			closeDelay,
			height: 'auto',
			width: 'auto',
			closable: false,
			innerTemplate,
			onAfterClose() {
				WPConMultiModals.waitIsOpen = false;
			},
		};
		if (typeof userSettings === 'string') {
			const settingsOverride = this.getUserSettings(userSettings);
			if (settingsOverride !== false) {
				for (const key in settingsOverride) {
					settings[key] = settingsOverride[key];
				}
			}
		}
		this.waitIsOpen = true;
		this.open(settings, 'modalWait');
	},

	/**
	 * Close Wait Modal
	 *
	 * Closes the modal window with a small delay, that the modal pop up
	 * can be created before closing.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return {void}
	 */

	closeWait() {
		if (this.waitTimeoutHandler > 0) {
			this.setBetweenBlockPage('blockLower');
			clearTimeout(this.waitTimeoutHandler);
			this.waitTimeoutHandler = 0;
		}

		// Delay and close waiting modal.
		setTimeout(() => {
			this.close('modalWait');
		}, 600);
	},

	/**
	 * Flag which is set when modal is open.
	 *
	 * It is used to prevent multiple opening of
	 * a modal window. If true the modal window gets
	 * closed before opening new modal window.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {boolean}
	 */
	modalOpen: {},

	/**
	 * Gets layer from id.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} id The modal id.
	 * @return {number|null} The layer of the modal id or null if id does not
	 *						  exist.
	 */
	getLayerFromId(id) {
		if (
			typeof this.settings[id] === 'undefined' ||
			typeof this.settings[id].layer === 'undefined'
		) {
			return null;
		}
		return this.getSetting(id, 'layer');
	},

	/**
	 * Gets id from layer.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {number} layer The layer integer to get id from.
	 * @return {string|null} The modal id, null for id not found.
	 */
	getIdFromLayer(layer) {
		let getLayer;
		for (const id in this.settings) {
			getLayer = this.getSetting(id, 'layer');
			if (getLayer === layer) {
				return id;
			}
		}
		return null;
	},

	/**
	 * Gets lowest layer.
	 *
	 * Gets lowest layer of a given layerLevel.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {number} layerLevel 1 0-10, 2 11-20, 3 21-30... 10 91-100
	 * @return {number} The lowest layer of a layerLevel, 0 if no layer found.
	 */
	getLowestLayer(layerLevel) {
		let lowestLayer = 200;

		// Loop through settings with "id" as key.
		for (const id in this.settings) {
			const layer = this.settings[id].layer;

			if (typeof layer !== 'undefined') {
				if (layer <= layerLevel * 10 && layer > layerLevel * 10 - 9) {
					lowestLayer = layer;
				}
			}
		}
		if (200 === lowestLayer) {
			lowestLayer = 0;
		}
		return lowestLayer;
	},

	/**
	 * Gets highest multi id.
	 *
	 * Gets highest multi id, which is used for multiple modals
	 * with same id.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} checkId The modal id using multiple modals.
	 * @return {string} The highest multi id.
	 */
	getHighestMultiId(checkId) {
		let highestLayer = 0,
			highestId = checkId;

		// Loop through all open modals settings.
		for (const id in this.settings) {
			// Check if multi id of check id.
			if (id.indexOf(checkId + '-') > -1 || id === checkId) {
				if (this.settings[id].layer !== undefined) {
					// Check if layer is higher.
					if (this.getSetting(id, 'layer') > highestLayer) {
						highestLayer = this.getSetting(id, 'layer');
						highestId = id;
					}
				}
			}
		}
		return highestId;
	},

	/**
	 * Gets id or layer
	 *
	 * Gets id or layer from id or layer var. The var
	 * can have numbers (layer) or strings (id).
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {*} idOrLayer
	 * @return {Array} An array with index 0 the id and 1 with the layer.
	 */
	getIdOrLayer(idOrLayer) {
		let layer, id;

		// Gets id and layer from idOrLayer.
		if (typeof idOrLayer === 'string') {
			id = idOrLayer;
			layer = this.getLayerFromId(idOrLayer);
		} else {
			layer = idOrLayer;
			id = this.getIdFromLayer(idOrLayer);
		}
		return [id, layer];
	},

	/**
	 * Gets multi same id layer and id.
	 *
	 * If 'multiSameId' setting is set to true the method returns
	 * the id name adding the layer number to it. For example
	 * 'modal-1'. Does not add layer number if the 'multiSameId'
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} id    The non multi modal id.
	 * @param {number} layer The layer of the modal id.
	 * @return {Array} An array with index 0 the id and index 1 the layer of the
	 */
	getMultiSameIdLayer(id, layer) {
		// Handles mulitple modals with same id.
		const checkId = this.getHighestMultiId(id);

		if (checkId !== id) {
			if (this.getSetting(checkId, 'multiSameId') === true) {
				id = this.getHighestMultiId(id);
				layer = this.getLayerFromId(id);
			}
		}

		return [id, layer];
	},

	/**
	 * String to class name.
	 *
	 * Converts a string to a valid and convenient class name.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} str The string (modal id) to convert.
	 * @return {string} The converted string.
	 */
	stringToClassName(str) {
		// Remove leading and trailing whitespace.
		str = str.trim();

		// Replace invalid characters with hyphens.
		str = str.replace(/[^a-zA-Z0-9-_:\s]/g, '-');

		// Replace whitespace with hyphens.
		str = str.replace(/\s+/g, '-');

		return str;
	},

	/**
	 * Closes Modal.
	 *
	 * Closes the modal and runs 'onClose' setting if set
	 * and removes block page, after fading the modal
	 * and the block page out.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} idOrLayer or layer The layer number of id.
	 * @return {void}
	 */
	close(idOrLayer) {
		const layerIds = this.getIdOrLayer(idOrLayer);
		let id = layerIds[0],
			layer = layerIds[1];

		const multiLayerIds = this.getMultiSameIdLayer(id, layer);
		id = multiLayerIds[0];
		layer = multiLayerIds[1];

		// Don't close it if it's opening.
		if (this.getSetting(id, 'isOpening') === true) {
			if (this.openingSameId === true) {
				this.handleIsOpening(id, 'noClearTimeout');
			}
			return;
		}

		// Return if id or layer not found. (This should not happen)
		if (
			null === id ||
			null === layer ||
			'' === id ||
			0 === layer ||
			typeof id === 'undefined' ||
			typeof layer === 'undefined'
		) {
			return;
		}

		// Modal is already closing.
		if (this.getSetting(id, 'isClosing') === true) {
			return;
		}

		if (this.handleOnClose(id) === false) {
			/*
			 * The closing of the modal has been abborted with the 'doClose'
			 * attribute set to false in the close callback function.
			 */
			return;
		}

		// The modal is getting closed. Sets "isClosing" setting to true.
		this.setSetting(id, 'isClosing', true);

		// Set if modals with block pages are open.
		if (this.getSetting(id, 'blockBackground') === 'solid') {
			this.openModalsWithBlockPage =
				this.thereIsSetting('blockBackground', 'solid', 'count') > 1;
		} else {
			this.openModalsWithBlockPage = this.thereIsSetting(
				'blockBackground',
				'solid'
			);
		}

		this.updateBlockPageWidth('force');

		/*
		 * Resets the "initCloseEventsOnceDone" attribute to the index of the
		 * closing layer number, allowing it to be reinitialized when opening a
		 * new modal with the same layer number in the "initCloseEvents" method.
		 */
		this.initCloseEventsOnceDone[this.getSetting(id, 'layer')] = false;

		// Fades out and closes modal after fading.
		this.closeFadeOut(id, layer);
	},

	/**
	 * Handles tabbing after close.
	 *
	 * Handles the tabbing when closing modal. Calls methods
	 * of restoring focus when
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return {void}
	 */
	handleTrapFocusTabbingCloseModal() {
		// If all modals are closed.
		if (this.countModalsOpen() === 0) {
			this.resetStopTabbing();
			if (
				typeof this.focussedElBeforeOpen !== 'undefined' &&
				null !== this.focussedElBeforeOpen
			) {
				// Focus on the element which was before opening.
				this.focussedElBeforeOpen.focus();
			}
			return;
		}

		// If highest modal has remove tabbing setting set to false.
		if (
			this.getSetting(this.getHighestLayer(), 'trapFocusTabbing') ===
			false
		) {
			this.resetStopTabbing();
		}
		this.resetModalFocus();
	},

	/**
	 * Block Fade Out Timeout handler.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {number}
	 */
	blockFadeOutTimeout: 0,

	/**
	 * Fades out and closes modal.
	 *
	 * Does a animation which fades the modal and the blockpage
	 * out. After that it gets removed from the DOM. Then it ends
	 * the fully closing with removing settings and handling tabbing.
	 *
	 * This has been done because of new modals closing with same
	 * layer number as the closing modal.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} id    The id of the modal to fade out.
	 * @param {number} layer The layer number to fade out and close.
	 * @return {void}
	 */
	closeFadeOut(id, layer) {
		this.setOpenModalsWithBlockPage();
		// Fades block page out if last modal with block page
		if (
			this.openModalsWithBlockPage === false &&
			this.openingSameId === false
		) {
			clearTimeout(this.blockFadeOutTimeout);
			// Waits for zoom out animation.
			let wait =
				this.getMaxAnimationDuration(id, 'out') -
				this.getConfig('blockpageFadeOut');
			if (wait < 0) {
				wait = 0;
			}
			this.blockFadeOutTimeout = setTimeout(() => {
				// Don't fade out block page if same id is getting opened.
				if (this.openingSameId === false) {
					this.setOpenModalsWithBlockPage(false);
					if (this.openModalsWithBlockPage === false) {
						const blockPageElement = document.querySelector(
							'.wpcon-mm-block-page'
						);
						if (this.getConfig('blockPageFade') === false) {
							blockPageElement.style.display = 'none';
						} else {
							this.fade(
								blockPageElement,
								this.getConfig('blockpageFadeOut'),
								'out'
							);
						}
					}
				}
			}, wait);
		}

		this.zoomAnimation(id, 'out');

		// Fade out if animation setting list containing fade.
		if (
			this.getSettingList(id, 'animation', 'fade') === true ||
			this.getSettingList(id, 'animationOut', 'fade') === true
		) {
			this.fade(
				document.getElementById('wpcon-mm-container-' + layer),
				this.getSetting(id, 'fadeOutDuration'),
				'out'
			);
		}
		this.setOpenModalsWithBlockPage(true);
		let wait = this.getMaxAnimationDuration(id, 'out');
		if (
			this.openModalsWithBlockPage === true ||
			this.willOpenValue === true
		) {
			wait = this.getMaxAnimationDuration(id, 'out', 'noBlockPage');
		}
		/*
		 * Removes the modal after fading and finishes the closing with
		 * clearing settings and handling tabbing.
		 */
		this.fadeOutFinishTimeout = setTimeout(() => {
			this.finish(id, layer);
		}, wait + 50);
	},

	/**
	 * Will Open Value.
	 *
	 * Holds the value if a modal will get opened.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {boolean}
	 */
	willOpenValue: false,

	/**
	 * Sets the will open value.
	 *
	 * Set this if a modal with a different id will get opened.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return {void}
	 */
	willOpen() {
		this.willOpenValue = true;
	},

	/**
	 * Open modals with block page.
	 *
	 * Holds the bool value if modals with block page are open.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {boolean}
	 */
	openModalsWithBlockPage: false,

	/**
	 * Sets the modals with block page.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {boolean} mode True for count all, false for only counting not closing.
	 * @return {boolean} True or false.
	 */
	setOpenModalsWithBlockPage(mode = true) {
		let openModalsWithBlockPage = this.thereIsSetting(
			'blockBackground',
			'solid',
			'count'
		);
		if (mode === false) {
			openModalsWithBlockPage = this.thereIsSetting(
				'blockBackground',
				'solid',
				'notClosing'
			);
			this.openModalsWithBlockPage = openModalsWithBlockPage > 0;
			return this.openModalsWithBlockPage;
		}
		if (this.openingSameId === true) {
			this.openModalsWithBlockPage = openModalsWithBlockPage > 0;
		} else {
			this.openModalsWithBlockPage = openModalsWithBlockPage > 1;
		}
		return this.openModalsWithBlockPage;
	},

	/**
	 * Fade out finished.
	 *
	 * Does stuff when fadeout is finished.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} id    The modal id which is getting closed.
	 * @param {number} layer The modal layer which is getting closed.
	 *
	 * @return {void}
	 */
	finish(id, layer) {
		this.setOpenModalsWithBlockPage();
		if (
			this.openModalsWithBlockPage === false &&
			this.openingSameId === false
		) {
			const blockPageElement = document.querySelector(
				'.wpcon-mm-block-page'
			);
			if (blockPageElement !== null) {
				blockPageElement.remove();
			}
			this.blockPageEventDone = false;
			this.enableScrolling();
		}
		const containerElement = document.getElementById(
			'wpcon-mm-container-' + layer
		);
		if (containerElement !== null) {
			containerElement.remove();
		}

		/*
		 * Clears timeout when using 'closeDelay'. Is used when closing
		 * modal before the timeout is fired.
		 */
		const timeoutHandler = this.getSetting(id, 'closeDelayHandler');
		if (this.getSetting(id, 'closeDelay') > 0 && timeoutHandler > 0) {
			const func = this.getSetting(id, 'onClearCloseDelay');
			if (typeof func === 'function') {
				func();
			}
			clearTimeout(timeoutHandler);
		}

		// Do close callback after cloes.
		const onAfterClose = this.getSetting(id, 'onAfterClose');
		if (typeof onAfterClose === 'function') {
			onAfterClose();
		}
		this.clearSettings(id);
		this.openNextModal(id);
		this.setBetweenBlockPage('blockLower');
		this.handleTrapFocusTabbingCloseModal();
		this.willOpenValue = false;
	},

	/**
	 * Handles close callback.
	 *
	 * Handles the close callback function (specified in the "onClose" setting)
	 * and returns false if the callback aborts the closing process.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} id The modal id.
	 * @return {boolean} True to continue closing, false to abbort closing.
	 */
	handleOnClose(id) {
		let onClose = this.getSetting(id, 'onClose');
		if (typeof onClose === 'string' || typeof onClose === 'function') {
			if (typeof onClose === 'string' && onClose.trim() === '') {
				return true;
			}
			if (typeof onClose === 'string') {
				const layer = this.getLayerFromId(id);
				/*
				 * Replaces {this} with the current modal base selector of
				 * the closing modal.
				 */
				onClose = onClose.replace(
					/\{this\}/g,
					'#wpcon-mm-container-' + layer + ' '
				);
				onClose = Function(onClose);
			}

			/*
			 * Resets the "this.doClose" attribute, which can be modified in the
			 * callback to prevent the modal from closing. For example, use this
			 * to confirm closing with a modal if changes have been made.
			 */

			this.doClose = true;
			onClose();

			/*
			 * Prevent closing the modal if the "doClose" attribute is set to false
			 * in the callback function.
			 */
			if (false === this.doClose) {
				return false;
			}
		}

		return true;
	},

	/**
	 * Do Close.
	 *
	 * Prevents closing of modal if true. Gets set in the close
	 * callback function.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {boolean}
	 */
	doClose: true,

	/**
	 * Last opend layer.
	 *
	 * Holds the number of layer which where created last.
	 * Used for "doStopTabbingMultiModals ".
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {number}
	 */
	lastOpendLayer: 0,

	/**
	 * Resets the modal focus.
	 *
	 * Resets the focus when closing a modal, especially when multiple
	 * modals are open. Ensures that the focus returns to the element
	 * that was focused before the modal was opened. This function is
	 * called upon closing a modal.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return {void}
	 */
	resetModalFocus() {
		const highestLayer = this.getHighestLayer();
		const resetObject = this.storeResetFocus[highestLayer];
		if (typeof resetObject !== 'undefined' && null !== resetObject) {
			resetObject.focus();
		} else {
			// Set focus
			this.setDefaultFocus(highestLayer);
		}
	},

	/**
	 * Sets default focus of opened modal.
	 *
	 * Sets focus to the specified selector in "focus" setting when
	 * opening the modal, or to the first focusable element if the
	 * "focus" setting is false.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {number} layer The layer to set focus.
	 * @return {void}
	 */
	setDefaultFocus(layer) {
		const id = this.getIdFromLayer(layer);
		const focusSelector = this.getSetting(id, 'focus');

		let doFirstSelectorFocus = false;

		if (focusSelector === false) {
			doFirstSelectorFocus = true;
		}
		if (
			typeof focusSelector === 'string' &&
			document.querySelector(
				'#wpcon-mm-container-' + layer + ' ' + focusSelector
			) === null
		) {
			doFirstSelectorFocus = true;
		}
		/*
		 * Sets focus to the first focusable element, if 'focus'
		 * setting is not set.
		 */
		if (doFirstSelectorFocus === true) {
			if (
				this.getAllFocusableElements('#wpcon-mm-container-' + layer)
					.length > 0
			) {
				const element = this.getFirstFocusableElement(
					'#wpcon-mm-container-' + layer
				);
				if (element !== false) {
					element.focus();
				}
			}
			return;
		}

		/*
		 * Sets focus to the in the "focus" settings set selector. Must
		 * be a child of "#wpcon-mm-container-[layer]".
		 */
		if (
			document.querySelector(
				'#wpcon-mm-container-' + layer + ' ' + focusSelector
			) !== null
		) {
			document
				.querySelector(
					'#wpcon-mm-container-' + layer + ' ' + focusSelector
				)
				.focus();
		}
	},

	/**
	 * Saves reset focus.
	 *
	 * Saves reset focus of multiple modals when doing
	 * a new modal and multiple modals are open. Gets
	 * called before the new modal is created in the
	 * 'open' method.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return {void}
	 */
	saveModalFocus() {
		const layer = this.getHighestLayer();

		// No modal is open. This should not happen.
		if (0 === layer) {
			return;
		}

		// Save the active element which is focused.
		const bodyElement = document.querySelector('body');
		const focusEl = bodyElement.ownerDocument.activeElement;

		// Stores object to "storeResetFocus".
		this.storeResetFocus[layer] = focusEl;
	},

	/**
	 * Stores reset focus.
	 *
	 * Stores the reset focus of multiple modals that the focus is
	 * there where it was before when closing a modal.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {Object}
	 */
	storeResetFocus: {},

	/**
	 * Clears modal.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} id to clear.
	 * @return {void}
	 */
	clearSettings(id) {
		this.modalOpen[id] = false;
		this.settings[id] = {};
		delete this.settings[id];
	},

	/**
	 * Init event once done.
	 *
	 * Holds the flags if events for the layer have been
	 * done.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {Object}
	 */
	initCloseEventsOnceDone: {},

	/**
	 * Initializes close events of modal.
	 *
	 * Adds functionality of closing the modal when X-button
	 * has been clicked or block page has been clicked. Gets
	 * called when opening modal.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} id The modal id to init events.
	 * @return {void}
	 */

	initCloseEvents(id) {
		if (this.getSetting(id, 'closable') === false) {
			return;
		}

		const layer = this.getLayerFromId(id);

		if (this.initCloseEventsOnceDone[layer] === true) {
			return;
		}
		this.initCloseEventsOnceDone[layer] = true;

		// Closes modal when clicking on close image with cross.
		const closeButton = document.getElementById('wpcon-mm-close-' + layer);

		/**
		 * Handles the closing of the modal when the close button is clicked or a key event occurs.
		 *
		 * This function checks whether the modal close action should be blocked. It also verifies
		 * if the event is a click or if the 'Enter' (keyCode 13) or 'Space' (keyCode 32) keys were pressed.
		 * If valid, it triggers the modal close action for the specified layer.
		 *
		 * @param {Event} event The event object, representing the 'click', 'keydown', or 'keyup' event.
		 *
		 * @return {void} Returns early if blockCloseClicks is set to true or the event type is invalid.
		 */
		function handleModalClose(event) {
			if (this.blockCloseClicks === true) {
				return;
			}

			// Check if the event is a click or if the key pressed is Enter (13) or Space (32)
			if (
				event.keyCode !== 13 &&
				event.keyCode !== 32 &&
				event.type !== 'click'
			) {
				return;
			}

			// Close the modal with the specified layer
			this.close(layer);
		}

		if (closeButton) {
			// Add event listeners for 'click', 'keydown', and 'keyup'
			['click', 'keydown', 'keyup'].forEach((eventType) => {
				closeButton.addEventListener(
					eventType,
					handleModalClose.bind(this)
				);
			});
		}

		// Closes modal when clicking on block page.
		if (this.blockPageEventDone === false) {
			this.blockPageEventDone = true;
			const blockPageElement = document.querySelector(
				'.wpcon-mm-block-page'
			);
			if (blockPageElement) {
				blockPageElement.addEventListener('click', (event) => {
					if (this.blockCloseClicks === true) {
						return;
					}

					// Ensure only the block page (not modal box) has been clicked.
					if (
						event.target.classList.contains('wpcon-mm-block-page')
					) {
						// @todo Maybe close all layers?
						this.closeHighestLayer();
					}
				});
			}
		}
	},

	/**
	 * Set the block page between close event.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return {void}
	 */
	setBlockPageBetweenCloseEvent() {
		// Closes modal when clicking on block page.
		const blockPageBeteweenElement = document.querySelector(
			'.wpcon-mm-block-page-between'
		);
		if (blockPageBeteweenElement) {
			blockPageBeteweenElement.addEventListener('click', (event) => {
				if (true === this.blockCloseClicks) {
					return;
				}

				// Be sure only the block page has been clicked on and not modal box.
				if (
					event.target.classList.contains(
						'wpcon-mm-block-page-between'
					)
				) {
					// @todo Maybe close all layers?
					this.closeHighestLayer();
				}
			});
		}
	},

	/**
	 * Block page event done.
	 *
	 * Prevent adding multiple events on block page.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {boolean}
	 */
	blockPageEventDone: false,

	/**
	 * Adds block page to body.
	 *
	 * Adds block page HTML for blocking page. It gets styled later.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return {void}
	 */

	addBlockPage() {
		// Create a new div element
		const blockPage = document.createElement('div');

		// Add class and tabindex attributes to the div
		blockPage.className = 'wpcon-mm-block-page';
		blockPage.setAttribute('tabindex', '-1');

		// Append the div to the body
		document.body.appendChild(blockPage);
	},

	/**
	 * Gets the min width.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} id   The id of the modal setting.
	 * @param {string} mode 'CSS' for CSS style string or 'value' (default) for just value.
	 * @return {string|undefined} CSS string, value string or undefined.
	 */
	getMinWidth(id, mode = 'value') {
		const minWidth = this.getSetting(id, 'minWidth');
		if (mode === 'CSS') {
			let minWidthCSS = '';
			if (typeof minWidth === 'string') {
				minWidthCSS = 'min-width:' + minWidth;
			}
			return minWidthCSS;
		}
		if (typeof minWidth === 'string') {
			return minWidth;
		}
		return undefined;
	},

	/**
	 * Adds HTML to freeze the modal.
	 *
	 * The freeze modal is a div that feezes the the modal
	 * window when opening. It freezes the modal for set
	 * milli seconds set in the "freeze" setting.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} id The id of the modal.
	 * @return {void}
	 */
	addFreezeModal(id) {
		const layer = this.getLayerFromId(id);
		const height = this.getSetting(id, 'height');
		const zindex = layer * 10 + 600009;
		const minWidth = this.getMinWidth(id, 'CSS');
		const width = this.getSetting(id, 'width');

		// Create the freeze modal div element
		const freezeModal = document.createElement('div');
		freezeModal.id = 'wpcon-mm-freeze-modal-' + layer;
		freezeModal.style.position = 'absolute';
		freezeModal.style.width = width + 'px';
		freezeModal.style.height = height + 'px';
		freezeModal.style.zIndex = zindex;
		freezeModal.style.backgroundColor = '#ffffff';
		freezeModal.style.opacity = '0.5';

		freezeModal.setAttribute('tabIndex', '-1');

		// Apply the minWidth styles if necessary
		freezeModal.style.minWidth = minWidth;

		// Append freezeModal to the container
		const container = document.querySelector(
			'#wpcon-mm-container-' + layer
		);
		if (container) {
			container.appendChild(freezeModal);
		}

		setTimeout(
			() => {
				const freezeElement = document.getElementById(
					'wpcon-mm-freeze-modal-' + layer
				);
				if (!freezeElement) {
					return;
				}
				this.fade(freezeElement, this.freezeFadeDuration, 'out');

				// Wait till freeze has been faded out.
				setTimeout(() => {
					freezeElement.remove();
					this.handleTrapFocusTabbing('trapExceptHighest');
				}, this.freezeFadeDuration);
			},
			this.getSetting(id, 'freeze')
		);
	},

	/**
	 * Halfs the vw and vh values.
	 *
	 * Used if position is left, right, top or bottom.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} inputString The input string (css value).
	 * @return {string} The converted string.
	 */
	halfVhVwValues(inputString) {
		return inputString.replace(
			/(\d+\.?\d*)\s*(vh|vw)/g,
			(match, p1, p2) => {
				return parseFloat(p1) / 2 + p2;
			}
		);
	},

	/**
	 * Sets the start zindex.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @type {number}
	 */
	startZIndex: 600000,

	/**
	 * Gets the zindex of a layer.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {number} layer The layer to get the zindex.
	 * @return {number} The zindex number.
	 */
	getZIndex(layer) {
		return layer * 10 + this.startZIndex;
	},

	/**
	 * Styles the modal box.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} id The modal id.
	 * @return {void}
	 */

	styleModal(id) {
		const layer = this.getLayerFromId(id);

		let width, height;

		if (typeof this.getSetting(id, 'width') === 'number') {
			width = this.getSetting(id, 'width') + 'px';
		} else {
			width = this.getSetting(id, 'width');
		}
		if (typeof this.getSetting(id, 'height') === 'number') {
			height = this.getSetting(id, 'height') + 'px';
		} else {
			height = this.getSetting(id, 'height');
		}
		const minWidth = this.getMinWidth(id, 'value');

		let translateX = '0',
			translateY = '0',
			translate;

		let left = '',
			top = '';
		if (this.getSetting(id, 'position') === 'left') {
			left = '25%';
			translateX = '-50%';
		}
		if (this.getSetting(id, 'position') === 'right') {
			left = '75%';
			translateX = '-50%';
		}
		if (this.getSetting(id, 'position') === 'top') {
			top = '25%';
			translateY = '-50%';
		}
		if (this.getSetting(id, 'position') === 'bottom') {
			top = '75%';
			translateY = '-50%';
		}

		if ('0' !== translateX) {
			translate = 'translateX(' + translateX + ')';
		} else if ('0' !== translateY) {
			translate = 'translateY(' + translateY + ')';
		} else {
			translate = '';
		}
		this.setSetting(id, 'translate', translate);

		let zindex = this.getZIndex(layer);

		const openSameLayerLevelId = this.getSetting(
			id,
			'openSameLayerLevelId'
		);
		if (typeof openSameLayerLevelId === 'string') {
			zindex = this.getZIndexFromId(openSameLayerLevelId);
		}
		//const display = 'none';
		const visibility = 'visible';

		// Select the modal container element
		const modalContainer = document.getElementById(
			'wpcon-mm-container-' + layer
		);

		if (modalContainer) {
			// Apply the styles
			modalContainer.style.position = 'absolute';
			modalContainer.style.left = left;
			modalContainer.style.top = top;
			modalContainer.style.height = height;
			modalContainer.style.width = width;
			modalContainer.style.minWidth = minWidth;
			modalContainer.style.zIndex = zindex;
			modalContainer.style.transform = translate;
			modalContainer.style.maxHeight = this.getSetting(
				id,
				'maxHeightModal'
			);
			modalContainer.style.maxWidth = this.getSetting(
				id,
				'maxWidthModal'
			);
		}

		const borderColor = this.getSetting(id, 'borderColor');

		const border = this.getSetting(id, 'border');
		const borderRadius = this.getSetting(id, 'borderRadius');
		const boxShadow = this.getSetting(id, 'boxShadow');

		// Style modal box.
		const contentContainerElement = document.getElementById(
			'wpcon-mm-content-container-' + layer
		);

		if (contentContainerElement) {
			contentContainerElement.style.height = height;
			contentContainerElement.style.width = width;
			contentContainerElement.style.minWidth = minWidth;
			contentContainerElement.style.maxHeight = '100%';
			contentContainerElement.style.border = border;
			contentContainerElement.style.borderRadius = borderRadius;
			contentContainerElement.style.boxShadow = boxShadow;
			contentContainerElement.style.background = borderColor;
			contentContainerElement.style.visibility = visibility;

			contentContainerElement.style.maxHeight = this.getSetting(
				id,
				'maxHeightModal'
			);
			contentContainerElement.style.maxWidth = this.getSetting(
				id,
				'maxWidthModal'
			);
		}
		const closeButtonSize = this.getSetting(id, 'closeButtonSize');
		let closeTop = Math.round(parseInt(closeButtonSize) / 2) * -1 + 'px';
		if (closeTop === '0px' || closeButtonSize === false) {
			closeTop = '';
		}
		let closeRight =
			Math.round(parseInt(closeButtonSize) * 0.4) * -1 + 'px';
		if (closeRight === '0px' || closeButtonSize === false) {
			closeRight = '';
		}

		// Style modal close button
		const closeButton = document.getElementById('wpcon-mm-close-' + layer);

		if (closeButton) {
			closeButton.style.position = 'absolute';
			closeButton.style.top = closeTop;
			closeButton.style.right = closeRight;
			closeButton.style.display = 'block';
			closeButton.style.height = closeButtonSize;
			closeButton.style.width = closeButtonSize;
			closeButton.style.backgroundColor = 'transparent';
		}

		// Hide close button if not closable.
		if (this.getSetting(id, 'closable') === false) {
			const closeButtonElem = document.getElementById(
				'wpcon-mm-close-' + layer
			);
			if (closeButtonElem) {
				closeButtonElem.style.display = 'none';
			}
		}

		const blockWidth = this.getBlockPageWidth(id);

		this.setOpenModalsWithBlockPage();
		if (this.openModalsWithBlockPage === false) {
			this.styleBlockPage(blockWidth, zindex + 6);
		}

		const borderWidth = this.getSetting(id, 'borderWidth');
		const padding = this.getSetting(id, 'padding');

		let pxWidth =
			'calc(' +
			width.replace(/%/g, 'vw') +
			' - ' +
			(borderWidth + padding) * 2 +
			'px)';
		let pxHeight =
			'calc(' +
			height.replace(/%/g, 'vh') +
			' - ' +
			(borderWidth + padding) * 2 +
			'px)';

		if (typeof this.getSetting(id, 'width') === 'number') {
			pxWidth =
				'calc(' +
				this.getSetting(id, 'width') +
				'px - ' +
				(borderWidth + padding) * 2 +
				'px)';
		}
		if (typeof this.getSetting(id, 'height') === 'number') {
			pxHeight =
				'calc(' +
				this.getSetting(id, 'height') +
				'px - ' +
				(borderWidth + padding) * 2 +
				'px)';
		}

		let minWidthCalc;
		if (minWidth !== undefined) {
			minWidthCalc =
				'calc(' +
				minWidth +
				' - ' +
				(borderWidth + padding) * 2 +
				'px)';
		}

		// Style inner modal box
		const outerContent = document.getElementById(
			'wpcon-mm-outer-content-' + layer
		);

		if (outerContent) {
			outerContent.style.backgroundColor = this.getSetting(
				id,
				'backgroundColor'
			);
			outerContent.style.height = pxHeight;
			outerContent.style.width = pxWidth;
			outerContent.style.padding = padding + 'px';
			outerContent.style.margin = borderWidth + 'px';
			outerContent.style.maxHeight =
				'calc(' +
				this.getSetting(id, 'maxHeight') +
				' - ' +
				(borderWidth + padding) * 2 +
				'px)';
			outerContent.style.maxWidth =
				'calc(' +
				this.getSetting(id, 'maxWidth') +
				' - ' +
				(borderWidth + padding) * 2 +
				'px)';
			outerContent.style.minWidth = minWidthCalc;
			outerContent.style.overflow = 'auto';
			outerContent.style.border = this.getSetting(id, 'innerBorder');
			outerContent.style.borderRadius = this.getSetting(
				id,
				'innerRadius'
			);
		}
	},

	/**
	 * Bloxks all modals.
	 *
	 * Puts the block page between to the top.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return {void}
	 */
	blockAll() {
		this.setBetweenBlockPage('blockAll');
	},

	/**
	 * Styles the block page.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} width  The width of the block page.
	 * @param {number} zindex The zindex of the block page.
	 * @param {string} mode   The mode 'main' for lowest block page when one modal is open.
	 *                        'between' for block page between modals (when more modals are open).
	 * @return {void}
	 */
	styleBlockPage(width, zindex, mode = 'main') {
		const bcolor = this.getConfig('blockPageBackgroundColor');
		// Style block page.
		let selector = '.wpcon-mm-block-page';
		if (mode === 'between') {
			selector = '.wpcon-mm-block-page-between';
		}
		const blockPageElement = document.querySelector(selector);
		if (blockPageElement) {
			blockPageElement.style.display = 'flex';
			blockPageElement.style.justifyContent = 'center';
			blockPageElement.style.alignItems = 'center';
			blockPageElement.style.position = 'fixed';
			blockPageElement.style.top = '0';
			blockPageElement.style.left = '0';
			blockPageElement.style.backgroundColor = bcolor;
			blockPageElement.style.height = '100%';
			blockPageElement.style.width = width;
			blockPageElement.style.zIndex = zindex;
		}
	},
};

/**
 * The definition of the error object module.
 *
 * Here come methods and properties which are used for
 * errors in the console.
 *
 * @version 1.0.0
 * @since 1.0.0
 */
WPConMultiModals.error = {
	/**
	 * Outputs an error to the console.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @param {string} msg The msg of the error.
	 * @return {void}
	 */
	doError(msg) {
		// eslint-disable-next-line
		console.error(msg);
		// eslint-disable-next-line
		console.trace();
	},
};

window.WPConMMHighestVersion = WPConMultiModals.version;

/**
 * Run modals init when all Javascript is loaded.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @return {void}
 */
window.addEventListener('load', function () {
	WPConMultiModals.init();
});

/**
 * Sets current JS path of this script.
 *
 * Sets the the current Javascript path of this script.
 *
 * @version 1.0.0
 * @since 1.0.0
 */
if (document.currentScript) {
	let scriptPath = document.currentScript.src;
	const lastIndex = scriptPath.lastIndexOf('/');
	scriptPath = scriptPath.substring(0, lastIndex);
	WPConMultiModals.scriptPath = WPConMultiModals.addSlashToUrl(scriptPath);
} else {
	WPConMultiModals.error.doError(
		'Could not set the current path of the script. CSS files and Images will not be found. Does you browser not support document.currentScript?!'
	);
}
