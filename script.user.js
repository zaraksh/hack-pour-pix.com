// ==UserScript==
// @name         Anti-détection v1.3 (fort)
// @namespace    http://tampermonkey.net/
// @version      1.3
// @description  Force visible + bloque visibility/blur/focus
// @author       Zaraksh et LeRoiDuMonde
// @match        https://app.pix.fr/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function () {
    'use strict';

    try {
        Object.defineProperty(Document.prototype, 'hidden', {
            get: () => false,
            configurable: true
        });
        Object.defineProperty(Document.prototype, 'visibilityState', {
            get: () => 'visible',
            configurable: true
        });
        Object.defineProperty(Document.prototype, 'hasFocus', {
            value: () => true,
            writable: false,
            configurable: true
        });
    } catch (e) {}

    const forceVisible = () => {
        try {
            Object.defineProperty(document, 'hidden', {
                get: () => false,
                configurable: true
            });
            Object.defineProperty(document, 'visibilityState', {
                get: () => 'visible',
                configurable: true
            });
        } catch (e) {}
    };
    forceVisible();

    const blockedEvents = new Set([
        'visibilitychange', 'blur', 'focus',
        'pagehide', 'pageshow', 'freeze', 'resume'
    ]);

    const originalAdd = EventTarget.prototype.addEventListener;
    EventTarget.prototype.addEventListener = function (type, listener, options) {
        if (blockedEvents.has(type)) {
            return;
        }
        return originalAdd.call(this, type, listener, options);
    };

    const stop = (e) => {
        e.stopImmediatePropagation();
        e.stopPropagation();
        e.preventDefault();
        forceVisible();
    };

    ['visibilitychange', 'blur', 'focus', 'pagehide', 'pageshow'].forEach(evt => {
        window.addEventListener(evt, stop, true);
        document.addEventListener(evt, stop, true);
    });

    ['onblur', 'onfocus', 'onvisibilitychange', 'onpagehide', 'onpageshow'].forEach(prop => {
        try {
            Object.defineProperty(window, prop, { get: () => null, set: () => {}, configurable: true });
            Object.defineProperty(document, prop, { get: () => null, set: () => {}, configurable: true });
        } catch (e) {}
    });

    setInterval(forceVisible, 100);

    // Contre PrintScreen
    window.addEventListener('keyup', (e) => {
        if (e.key === 'PrintScreen' || e.keyCode === 44) {
            e.stopImmediatePropagation();
            e.preventDefault();
        }
    }, true);

    console.log('%c[Anti-détection v1.3] Actif – prototype forcé', 'color: lime; font-weight: bold');
})();
