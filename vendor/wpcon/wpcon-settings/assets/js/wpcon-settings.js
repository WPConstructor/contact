/* global jQuery, WPConMultiModals, WPConCSettings, WPConJSHTML */

/**
 * @file This is the WPConstructor Comments Settings JavaScript file and
 * is used for settings page of this plugin.
 *
 * @version 1.0.0
 * @since 1.0.0
 *
 * @author WPConstructor
 * @copyright © 2024 by WPConstructor
 * @see https://WPConstructor.com/plugins/wpcon-comments-documentation/
 * @license
 * GNU General Public License v3.0
 * https://www.gnu.org/licenses/gpl-3.0.txt
 *
 * This file is part of WPConstructor Comments.
 *
 * WPConstructor Comments is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * WPConstructor Comments is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with WPConstructor Comments. If not, see <https://www.gnu.org/licenses/>.
 */

// Enforce strict mode to catch common coding errors and unsafe actions.
'use strict';

(function ($) {
	// Main settings object for WPConstructor Comments Settings page.
	window.WPConCSettings = {
		/**
		 * Initializes all settings page features and event handlers.
		 * Calls all other init methods in the correct order.
		 */
		init() {
			// Initialize tooltips for info icons.
			this.initToolTips();
			// Initialize modal dialogs for user settings.
			this.initModalUserSettings();
			// Initialize leave site warning.
			this.initLeaveSite();
			// Initialize tab navigation.
			this.initTabs();
			// Fix scrolling for tabbed content.
			this.fixScrolling();
			// Fix submit input button styling.
			this.initFixSubmitInput();
			// Fix input and select heights/widths on resize.
			this.initResize();
			// Set 0.5 indents for checkboxes/radios before fixing input heights/widths.
			this.set05Indents();
			// Store settings before leaving site.
			this.storeSettings('leaveSite');
			// Enable/disable additional fields based on checkboxes/radios.
			this.initEnableDisableAdd();
			// Handle form submission.
			this.initSubmitForm();
			// Move admin notices to custom container.
			this.doMoveNotices();
		},

		/**
		 * Initializes window resize event to fix scrolling and input sizes.
		 */
		initResize() {
			$(window).on('resize', () => {
				this.fixScrolling();
				this.set05Indents();
			});
		},

		/**
		 * Handles form submission: hides form, shows saving spinner, enables all fields, scrolls to top.
		 */
		initSubmitForm() {
			$('#wpcon-s-form').on('submit', () => {
				$('#wpcon-s-form').css('display', 'none');
				$('#wpcon-s-notices').css('display', 'none');
				$('#wpcon-s-main-title').css('display', 'none');
				$('#wpcon-s-saving').css('display', '');
				$(window).scrollTop(0);
				// Enable all disabled fields before submit so values are sent.
				$(':disabled').each(function () {
					$(this).prop('disabled', false);
				});
				// Start animated dots for saving indicator.
				this.startDotAnim();
			});
		},

		/**
		 * Moves admin notices to the custom notices container and shows them after a delay.
		 */
		doMoveNotices() {
			if ($('.notice').length > 0) {
				$('.notice').appendTo('#wpcon-s-notices');
				setTimeout(() => {
					$('#wpcon-s-notices,.notice').css('display', '');
				}, 200);
			}
		},

		/**
		 * Initializes enable/disable logic for additional fields based on checkboxes/radios.
		 */
		initEnableDisableAdd() {
			const that = this;
			$('input[type="radio"],input[type="checkbox"]').each(function () {
				$(this).on('click', function () {
					that.updateEnableDisableAdd();
				});
			});
			// Initial update after DOM is ready.
			setTimeout(() => {
				this.updateEnableDisableAdd();
			}, 500);
		},

		/**
		 * Updates enable/disable state of additional fields based on checkboxes/radios.
		 * Handles color picker fields and disables/enables related inputs.
		 */
		updateEnableDisableAdd() {
			$('.wpcon-s-add[type="radio"],.wpcon-s-add[type="checkbox"]').each(
				function () {
					const inputElem = $(this)
						.parents('td')
						.siblings('td.wpcon-s-td-right')
						.find('input');
					if ($(this).is(':checked')) {
						// If color picker, show and enable related input.
						if ($(inputElem).hasClass('wp-color-picker-field')) {
							const containerId = $(this)
								.parents('.wpcon-s-color-picker-container')
								.attr('id');
							$('#' + containerId + ' .wp-picker-container').css(
								'visibility',
								''
							);
							$(inputElem).prop('disabled', false);
						} else {
							// Otherwise, just enable the input.
							$(inputElem).prop('disabled', false);
						}
					} else if ($(inputElem).hasClass('wp-color-picker-field')) {
						// If not checked and color picker, hide and disable input.
						const containerId = $(this)
							.parents('.wpcon-s-color-picker-container')
							.attr('id');
						$('#' + containerId + ' .wp-picker-container').css(
							'visibility',
							'hidden'
						);
						$(inputElem).prop('disabled', true);
					} else {
						// Otherwise, just disable the input.
						$(inputElem).prop('disabled', true);
					}
				}
			);
		},

		/**
		 * Sets left padding for elements with .wpcon-s-indent-0-5 class to align with checkboxes.
		 */
		set05Indents() {
			if ($('input[type="checkbox"]').length === 0) {
				return;
			}
			if ($('.wpcon-s-indent-0-5').length === 0) {
				return;
			}
			const width = $('input[type="checkbox"]').outerWidth(true);

			$('.wpcon-s-indent-0-5').each(function () {
				$(this).css('padding-left', width + 'px');
			});
		},

		/**
		 * Fixes scrolling.
		 *
		 * Sets a minimum height for the wrapper to ensure smooth scrolling when
		 * switching tabs, especially when the new tab's content is smaller.
		 *
		 * @version 1.0.0
		 * @since 1.0.0
		 *
		 * @return {void}
		 */
		fixScrolling() {
			if ($('#adminmenu').height() > 0) {
				$('.wpcon-s-wrapper').css(
					'min-height',
					$('#adminmenu').height() + 'px'
				);
			} else {
				$('.wpcon-s-wrapper').css('min-height', '');
			}
		},

		/**
		 * Fix submit input elements.
		 *
		 * Fixes the issue where pressing the Enter key while focused on a
		 * checkbox or radio button triggered form submission.
		 *
		 * @version 1.0.0
		 * @since 1.0.0
		 *
		 * @return {void}
		 */
		initFixSubmitInput() {
			$(document).on('keydown', function (event) {
				/*
				 * Checks if the focused element is a checkbox or radio and the
				 * pressed key is Enter.
				 */
				if (
					($(event.target).is(':checkbox') ||
						$(event.target).is(':radio')) &&
					event.key === 'Enter'
				) {
					event.preventDefault(); // Prevent form submission.
				}
			});
		},

		/**
		 * Sets the modal settings group.
		 *
		 * @version 1.0.0
		 * @since 1.0.0
		 *
		 * @return {void}
		 */
		initModalUserSettings() {
			WPConMultiModals.userSettings('wpcon-s-settings', {
				trapFocusInBrowser: true,
				cursorFocusButtons: true,
				width: 'auto',
				height: 'auto',
				closable: true,
				borderRadius: '15px',
				boxShadow: '#000 0 5px 10px',
				animation: 'zoom,fade',
				zoomInDuration: 300,
				zoomOutDuration: 300,
				fadeInDuration: 300,
				fadeOutDuration: 300,
			});
			WPConMultiModals.userSettings('wpcon-s-settings.messageWindow', {
				minWidth: 'min(300px, 90vw)',
				maxWidth: 'min(450px, 90vw)',
				outerTemplate:
					'<div style="overflow:hidden;">{{<div style="float:left;">{svg}</div>}}{{<div style="display:flex; align-items: center;margin:0;padding:0;height:40px"><h2 class="wpcon-mm-title" style="margin:0;margin-left:5px;padding:0;">{title}</h2></div>}}</div>{{<p class="wpcon-mm-title-text">{titleText}</p>}}{innerContent}{buttons}',
				closable: true,
			});
			WPConMultiModals.userSettings('wpcon-s-settings.message', {
				minWidth: 'min(300px, 90vw)',
				maxWidth: 'min(450px, 90vw)',
				outerTemplate:
					'<div style="overflow:hidden;">{{<div style="float:left;">{svg}</div>}}{{<div style="display:flex; align-items: center;margin:0;padding:0;height:40px"><h2 class="wpcon-mm-title" style="margin:0;margin-left:5px;padding:0;">{title}</h2></div>}}</div>{{<p class="wpcon-mm-title-text">{titleText}</p>}}{innerContent}{buttons}',
				closable: true,
			});
			WPConMultiModals.userSettings('wpcon-s-settings.confirm', {
				replace: {
					svg: `<?xml version="1.0" ?><!-- Uploaded to: SVG Repo, www.svgrepo.com, Generator: SVG Repo Mixer Tools -->
<svg width="40px" height="40px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="9" stroke="#292929" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/><rect height="0.01" stroke="#292929" stroke-linejoin="round" stroke-width="3" width="0.01" x="12" y="16"/><path d="M10.5858 7.58572C10.9754 7.1961 11.4858 7.00083 11.9965 6.99994C12.5095 6.99904 13.0228 7.1943 13.4142 7.58572C13.8047 7.97625 14 8.48809 14 8.99994C14 9.51178 13.8047 10.0236 13.4142 10.4141C13.0228 10.8056 12.5095 11.0008 11.9965 10.9999L12 11.9999" stroke="#292929" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/></svg>`,
				},
			});
			WPConMultiModals.userSettings('wpcon-s-settings.message', {
				replace: {
					svg: `<!-- Uploaded to: SVG Repo, www.svgrepo.com, Generator: SVG Repo Mixer Tools -->
<svg fill="#000000" width="40px" height="40px" viewBox="-2 -2.5 24 24" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMinYMin" class="jam jam-message"><path d='M9.378 12H17a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1 1 1 0 0 1 1 1v3.013L9.378 12zM3 0h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-6.958l-6.444 4.808A1 1 0 0 1 2 18.006V14a2 2 0 0 1-2-2V3a3 3 0 0 1 3-3z'/></svg>`,
				},
			});
			WPConMultiModals.userSettings('wpcon-s-settings.info-details', {
				innerTemplate: '{elementIdContent}',
				maxWidth: 'min(500px, 90vw)',
			});
		},

		/**
		 * Holds the value if form has changed.
		 *
		 * @version 1.0.0
		 * @since 1.0.0
		 *
		 * @type {boolean}
		 */
		formChanged: false,

		/**
		 * Does the resetting of the settings.
		 *
		 * @version 1.0.0
		 * @since 1.0.0
		 *
		 * @return {void}
		 */
		doResetSettings() {
			const defaultSettings = JSON.parse(this.defaultSettings);
			$('input').each(function () {
				if ($(this).is(':checkbox') || $(this).is(':radio')) {
					const name = $(this).attr('name');
					const value = $(this).val();
					if (
						defaultSettings[name] !== undefined &&
						defaultSettings[name].includes(value)
					) {
						$(this).prop('checked', true);
					} else {
						$(this).prop('checked', false);
					}
				}
			});
		},

		/**
		 * Handles the "Reset" button.
		 *
		 * @version 1.0.0
		 * @since 1.0.0
		 */
		resetSettings() {
			// Check if settings are default.
			this.storeSettings('settings');
			if (
				JSON.stringify(this.storedSettings.settings) ===
				this.defaultSettings
			) {
				const buttonsObj = {};
				buttonsObj[WPConCSettings.getTranslation('OK')] = {
					onclick: "WPConMultiModals.close('wpcon-s-message');",
					addClass: 'button-primary',
				};
				const buttons = WPConJSHTML.getButtonsHTML(buttonsObj);
				const title = WPConCSettings.getTranslation(
					'Settings are in default state!'
				);
				const content =
					'<p>' +
					WPConCSettings.getTranslation(
						'There are no settings to reset, as they appear to be in their default state.'
					) +
					'</p>';
				WPConMultiModals.open(
					{
						content,
						userSettings: 'wpcon-s-settings.message.confirm',
						replace: {
							title,
							buttons,
						},
					},
					'wpcon-s-message'
				);
				return;
			}
			const buttonsObj = {};
			buttonsObj[WPConCSettings.getTranslation('Yes')] = {
				onclick:
					"WPConCSettings.doResetSettings();WPConMultiModals.close('wpcon-s-message');",
				addClass: 'button-primary',
			};
			buttonsObj[WPConCSettings.getTranslation('No')] = {
				onclick: "WPConMultiModals.close('wpcon-s-message');",
				addClass: 'button-secondary',
			};
			const buttons = WPConJSHTML.getButtonsHTML(buttonsObj);
			const title = WPConCSettings.getTranslation('Reset settings?');
			const content =
				'<p>' +
				WPConCSettings.getTranslation(
					'Are you sure you want to reset the settings to their default values? This will reset only the settings, leaving the assigned images unchanged.'
				) +
				'</p>';
			WPConMultiModals.open(
				{
					content,
					userSettings: 'wpcon-s-settings.message.confirm',
					replace: {
						title,
						buttons,
					},
				},
				'wpcon-s-message'
			);
		},

		/**
		 * Holds the settings.
		 *
		 * @version 1.0.0
		 * @since 1.0.0
		 *
		 * @type {Object}
		 */
		storedSettings: {},

		/**
		 * Default settings.
		 *
		 * Holds the default settings to check when resetting settings.
		 *
		 * @version 1.0.0
		 * @since 1.0.0
		 *
		 * @type {Object}
		 */
		defaultSettings:
			'{"wpcon_dfi_image_update[]":["retain-update","prompt-publish","always-draft"],"wpcon_dfi_conflict[]":["select"]}',

		/**
		 * Stores the settings to an object.
		 *
		 * @version 1.0.0
		 * @since 1.0.0
		 *
		 * @param {string} type 'leaveSite' for storing all settings, 'settings' for only storing settings,
		 *                      'assign' for storing assigns or 'assignSearchText' for storing assigns to search
		 *                      text.
		 * @return {void}
		 */
		storeSettings(type = 'settings') {
			const settings = {};
			$('input').each(function () {
				if (type === 'settings' || type === 'leaveSite') {
					if ($(this).is(':checkbox')) {
						if ($(this).is(':checked')) {
							const name = $(this).attr('name');
							if (settings[name] === undefined) {
								settings[name] = [];
							}
							settings[name].push($(this).val());
						}
					}
					if ($(this).is(':radio')) {
						if ($(this).is(':checked')) {
							const name = $(this).attr('name');
							if (settings[name] === undefined) {
								settings[name] = [];
							}
							settings[name].push($(this).val());
						}
					}
				}
				if (type !== 'settings') {
					let checkAll = false;
					if (type === 'leaveSite') {
						checkAll = true;
					}
					if ($(this).attr('type') === 'hidden') {
						const name = $(this).attr('name');
						if (
							name === 'wpcon_dfi_assign_images[]' &&
							(type === 'assign' || checkAll === true)
						) {
							if (settings[name] === undefined) {
								settings[name] = [];
							}
							settings[name].push($(this).val());
						}
						if (
							name === 'wpcon_dfi_assign_images[]' &&
							(type === 'assignText' || checkAll === true)
						) {
							if (settings[name] === undefined) {
								settings[name] = [];
							}
							settings[name].push($(this).val());
						}
					}
				}
			});
			if (this.storedSettings[type] === undefined) {
				this.storedSettings[type] = {};
			}
			this.storedSettings[type] = settings;
			// To get the JSON String use: alert(JSON.stringify(settings));
		},

		/**
		 * Initializes the tabs.
		 *
		 * @version 1.0.0
		 * @since 1.0.0
		 *
		 * @return {void}
		 */
		initTabs() {
			const that = this;
			// Handle tab click event
			$('.nav-tab').on('click', function (e) {
				e.preventDefault();

				// Remove active class from all tabs and panes.
				$('.nav-tab').removeClass('nav-tab-active');
				$('.tab-pane').removeClass('active');

				// Add active class to clicked tab and corresponding pane.
				$(this).addClass('nav-tab-active');
				const tabId = $(this).attr('href');
				$(tabId).addClass('active');
				that.fixScrolling();
			});
		},

		/**
		 * Inits the leave site.
		 *
		 * @version 1.0.0
		 * @since 1.0.0
		 *
		 * @return {void}
		 */
		initLeaveSite() {
			/**
			 * Handles the "Leave site?" message when form has been changed.
			 *
			 * @version 1.0.0
			 * @since 1.0.0
			 */

			// Detect changes in form fields.
			$('form input').on('change input', () => {
				this.formChanged = true;
			});

			// Prompt the user when leaving the page if changes are unsaved.
			$(window).on('beforeunload', () => {
				if (this.formChanged) {
					return 'You have unsaved changes. Do you really want to leave?';
				}
			});

			// Reset this.formChanged flag when the form is submitted (since changes will be saved).
			$('form').on('submit', () => {
				this.formChanged = false;
			});
		},

		/**
		 * Starts saving your changes dot animation.
		 *
		 * @version 1.0.0
		 * @since 1.0.0
		 *
		 * @return {void}
		 */
		startDotAnim() {
			const $span = $('#wpcon-s-saving-dot-anim');
			const dots = [
				'.<span style="visibility:hidden">.</span><span style="visibility:hidden">.</span>',
				'..<span style="visibility:hidden">.</span>',
				'...',
				'<span style="visibility:hidden">.</span><span style="visibility:hidden">.</span><span style="visibility:hidden">.</span>',
			];
			let dotIndex = 0;

			setInterval(function () {
				$span.html(dots[dotIndex]);
				dotIndex = (dotIndex + 1) % dots.length;
			}, 400);
		},

		/**
		 * Initializes JQuery Tool Tips.
		 *
		 * @version 1.0.0
		 * @since 1.0.0
		 *
		 * @return {void}
		 */
		initToolTips() {
			// Initialize the tooltip.
			$('.wpcon-image-info').tooltip({
				content() {
					return $(this).attr('title'); // Use the title attribute for the tooltip content.
				},
				track: true, // Makes the tooltip follow the cursor (good for mobile).
			});

			// Open the tooltip on focus (for keyboard navigation).
			$('.wpcon-image-info').on('focus', function () {
				$(this).tooltip('open'); // Opens the tooltip when the element gets focus.
			});

			// Close the tooltip when focus is lost (blur event).
			$('.wpcon-image-info').on('blur', function () {
				$(this).tooltip('close'); // Closes the tooltip when the element loses focus.
			});
		},

		/**
		 * Gets translation.
		 *
		 * @version 1.0.0
		 * @since 1.0.0
		 *
		 * @param {string} org The original english text.
		 * @return {string} The translation.
		 */
		getTranslation(org) {
			return org;
		},

		/**
		 * Open details modal of information.
		 *
		 * @version 1.0.0
		 * @since 1.0.0
		 *
		 * @param {string} infoType The type of information 'missing', 'not-assigned'.
		 * @return {void}
		 */
		openInfoDetails(infoType) {
			let minWidth = 'min(450px, 90vw)';
			let elementId = 'wpcon-info-missing-modal-content';
			let idPrefix = 'wpcon-info-missing';
			if (infoType === 'not-assigned') {
				minWidth = 'min(450px, 90vw)';
				elementId = 'wpcon-info-not-assigned-modal-content';
				idPrefix = 'wpcon-info-assign';
			}
			const buttonsObj = {};
			buttonsObj[WPConCSettings.getTranslation('Close')] = {
				onclick: "WPConMultiModals.close('wpcon-s-info-details');",
				addClass: 'button-primary',
			};
			const buttons = WPConJSHTML.getButtonsHTML(buttonsObj);
			WPConMultiModals.open(
				{
					minWidth,
					elementId,
					userSettings: 'wpcon-s-settings.info-details',
					replace: {
						buttons,
					},
					replaceIds: {
						title: idPrefix + '-title',
						titleText: idPrefix + '-title-text',
					},
				},
				'wpcon-s-info-details'
			);
		},
	};
})(jQuery);

(function ($) {
	if ($('.notice').length > 0) {
		$('.notice').css('display', 'none');
	}
	/**
	 * Does the events.
	 *
	 * @version 1.0.0
	 * @since 1.0.0
	 *
	 * @return {void}
	 */
	$(document).ready(function () {
		WPConCSettings.init();
	});
})(jQuery);
