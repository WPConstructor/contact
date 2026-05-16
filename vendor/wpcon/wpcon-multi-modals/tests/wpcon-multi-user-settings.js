/* global QUnit, WPConMultiModals, jQuery */
QUnit.module('WPConMultiModals.user-settings', function () {
	QUnit.test('Test getNameSpace function', function (assert) {
		const result = WPConMultiModals.getNameSpace(
			'mainGroup.childGroup1.childGroup2',
			'',
			true
		);
		const expected = ['mainGroup', ['childGroup1', 'childGroup2']];
		assert.deepEqual(
			result,
			expected,
			'The return value should be: ["mainGroup",["childGeoup1","childGroup2"]]'
		);
	});
	QUnit.test(
		'Open modal with user settings wiht direct defining the child.',
		function (assert) {
			WPConMultiModals.userSettings('group.childGroup', {
				borderColor: '#ff0000',
			});
			const done = assert.async();
			WPConMultiModals.open(
				{
					userSettings: 'group.childGroup',
					content: 'This is the content of the modal.',
					animationDuration: 100,
				},
				'testModal'
			);
			setTimeout(
				function () {
					const result = jQuery(
						'.wpcon-mm-testModal .wpcon-mm-content-container'
					).css('background-color');
					assert.ok(
						result === 'rgb(255, 0, 0)',
						'The modal should have a red background.'
					);
					setTimeout(function () {
						WPConMultiModals.close('testModal');
						setTimeout(
							function () {
								done();
							},
							WPConMultiModals.getMaxAnimationDuration(
								'testModal',
								'out'
							) + 300
						);
					}, 1500);
				},
				WPConMultiModals.getMaxAnimationDuration('testModal', 'in')
			);
		}
	);
	QUnit.test(
		'Open modal with user settings with defining two child and using two childs.',
		function (assert) {
			WPConMultiModals.userSettings('group2.childGroup', {
				borderColor: '#00ff00',
			});
			WPConMultiModals.userSettings('group2.childGroup2', {
				borderColor: '#0000ff',
			});
			const done = assert.async();
			WPConMultiModals.open(
				{
					userSettings: 'group2.childGroup.childGroup2',
					content: 'This is the content of the modal.',
					animationDuration: 100,
				},
				'testModal'
			);
			setTimeout(
				function () {
					const result = jQuery(
						'.wpcon-mm-testModal .wpcon-mm-content-container'
					).css('background-color');
					assert.ok(
						result === 'rgb(0, 0, 255)',
						'The modal should have a blue border.'
					);
					setTimeout(function () {
						WPConMultiModals.close('testModal');
						setTimeout(
							function () {
								done();
							},
							WPConMultiModals.getMaxAnimationDuration(
								'testModal',
								'out'
							) + 300
						);
					}, 1500);
				},
				WPConMultiModals.getMaxAnimationDuration('testModal', 'in')
			);
		}
	);
	QUnit.test(
		'Open modal with user settings with defining three childs and using three childs.',
		function (assert) {
			WPConMultiModals.userSettings('group3.childGroup', {
				borderColor: '#ff0000',
				backgroundColor: '#00ff00',
			});
			WPConMultiModals.userSettings('group3.childGroup2', {
				borderColor: '#0000ff',
			});
			WPConMultiModals.userSettings('group3.childGroup3', {
				borderColor: '#ff00ff',
			});
			const done = assert.async();
			WPConMultiModals.open(
				{
					userSettings: 'group3.childGroup2.childGroup3.childGroup',
					content: 'This is the content of the modal.',
					animationDuration: 100,
				},
				'testModal'
			);
			setTimeout(
				function () {
					const result = jQuery(
						'.wpcon-mm-testModal .wpcon-mm-content-container'
					).css('background-color');
					assert.ok(
						result === 'rgb(255, 0, 0)',
						'The modal should have a red border.'
					);
					const result2 = jQuery(
						'.wpcon-mm-testModal .wpcon-mm-outer-content'
					).css('background-color');
					assert.ok(
						result2 === 'rgb(0, 255, 0)',
						'The modal should have a green background.'
					);
					setTimeout(function () {
						WPConMultiModals.close('testModal');
						setTimeout(
							function () {
								done();
							},
							WPConMultiModals.getMaxAnimationDuration(
								'testModal',
								'out'
							) + 300
						);
					}, 1500);
				},
				WPConMultiModals.getMaxAnimationDuration('testModal', 'in')
			);
		}
	);
	QUnit.test(
		'Open modal with user settings of two groupos seperated with comma.',
		function (assert) {
			WPConMultiModals.userSettings('group4.childGroup', {
				borderColor: '#ff0000',
			});
			WPConMultiModals.userSettings('group4.childGroup2', {
				borderColor: '#0000ff',
			});
			WPConMultiModals.userSettings('group4.childGroup3', {
				borderColor: '#ff00ff',
			});
			WPConMultiModals.userSettings('group5.childGroup', {
				borderColor: '#010101',
			});
			WPConMultiModals.userSettings('group5.childGroup2', {
				borderColor: '#020202',
			});
			WPConMultiModals.userSettings('group5.childGroup3', {
				borderColor: '#030303',
			});
			const done = assert.async();
			WPConMultiModals.open(
				{
					userSettings:
						'group4.childGroup2.childGroup,group5.childGroup3',
					content: 'This is the content of the modal.',
					animationDuration: 100,
				},
				'testModal'
			);
			setTimeout(
				function () {
					const result = jQuery(
						'.wpcon-mm-testModal .wpcon-mm-content-container'
					).css('background-color');
					assert.ok(
						result === 'rgb(3, 3, 3)',
						'The modal should have a black border.'
					);
					const result2 = jQuery(
						'.wpcon-mm-testModal .wpcon-mm-outer-content'
					).css('background-color');
					assert.ok(
						result2 === 'rgb(255, 255, 255)',
						'The modal should have a white background.'
					);
					setTimeout(function () {
						WPConMultiModals.close('testModal');
						setTimeout(
							function () {
								done();
							},
							WPConMultiModals.getMaxAnimationDuration(
								'testModal',
								'out'
							) + 300
						);
					}, 1500);
				},
				WPConMultiModals.getMaxAnimationDuration('testModal', 'in')
			);
		}
	);
	QUnit.test(
		'Test2: Open modal with user settings of two groups seperated with comma.',
		function (assert) {
			WPConMultiModals.userSettings('group4.childGroup', {
				borderColor: '#ff0000',
				backgroundColor: '#ff0000',
			});
			WPConMultiModals.userSettings('group4.childGroup2', {
				borderColor: '#0000ff',
			});
			WPConMultiModals.userSettings('group4.childGroup3', {
				borderColor: '#ff00ff',
			});
			WPConMultiModals.userSettings('group5.childGroup', {
				borderColor: '#010101',
			});
			WPConMultiModals.userSettings('group5.childGroup2', {
				borderColor: '#020202',
			});
			WPConMultiModals.userSettings('group5.childGroup3', {
				borderColor: '#030303',
			});
			const done = assert.async();
			WPConMultiModals.open(
				{
					userSettings:
						'group4.childGroup2.childGroup,group5.childGroup3, group5.childGroup2',
					content: 'This is the content of the modal.',
					animationDuration: 100,
				},
				'testModal'
			);
			setTimeout(
				function () {
					const result = jQuery(
						'.wpcon-mm-testModal .wpcon-mm-content-container'
					).css('background-color');
					assert.ok(
						result === 'rgb(2, 2, 2)',
						'The modal should have a black border.'
					);
					const result2 = jQuery(
						'.wpcon-mm-testModal .wpcon-mm-outer-content'
					).css('background-color');
					assert.ok(
						result2 === 'rgb(255, 0, 0)',
						'The modal should have a red background.'
					);
					setTimeout(function () {
						WPConMultiModals.close('testModal');
						setTimeout(
							function () {
								done();
							},
							WPConMultiModals.getMaxAnimationDuration(
								'testModal',
								'out'
							) + 300
						);
					}, 1500);
				},
				WPConMultiModals.getMaxAnimationDuration('testModal', 'in')
			);
		}
	);
});
