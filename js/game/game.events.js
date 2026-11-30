/*
 * Game Events
 *
 * A basic input system for keyboard controls
 */

window.game = window.game || {};

window.game.events = function() {
	var _events = {
		// Attributes
		keyboard: {
			// Attributes

			// Will be used in game.core.player.controlKeys
			keyCodes: {
				32: "space",
				65: "a",
				68: "d",
				83: "s",
				87: "w"
			},
			// This object will contain the pressed key states in real-time
			pressed: {
				// Pressed key states
			},

			// Methods
			onKeyDown: function(event) {
				// Set the pressed state for a key if registered
				var key = _events.keyboard.keyCodes[event.keyCode];
				if (key) {
					_events.keyboard.pressed[key] = true;
				}
				// Fire common onKeyDown event which can be set from outside
				_events.onKeyDown();
			},
			onKeyUp: function(event) {
				// Unset the pressed state for a key if registered
				var key = _events.keyboard.keyCodes[event.keyCode];
				if (key) {
					_events.keyboard.pressed[key] = false;
				}
			},
			onBlur: function() {
				// Clear all active keys when window loses focus (e.g. alt-tab)
				_events.keyboard.pressed = {};
			}
		},

		// Methods
		init: function() {
			// Add the listeners
			document.addEventListener("keydown", _events.keyboard.onKeyDown, false);
			document.addEventListener("keyup", _events.keyboard.onKeyUp, false);
			window.addEventListener("blur", _events.keyboard.onBlur, false);
		},
		destroy: function() {
			// Remove the listeners
			document.removeEventListener("keydown", _events.keyboard.onKeyDown, false);
			document.removeEventListener("keyup", _events.keyboard.onKeyUp, false);
			window.removeEventListener("blur", _events.keyboard.onBlur, false);
			_events.keyboard.pressed = {};
		},
		onKeyDown: function() {
			// No specific actions by default
		}
	};

	return _events;
};