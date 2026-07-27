// ==UserScript==
// @name         Youtube 2
// @namespace    https://github.com/
// @version      0.1
// @description  Youtube 2 🤯🤯🤯
// @author       ElliNet13
// @match        https://www.youtube.com/*
// @grant        none
// @downloadURL  https://ellinet13.github.io/userscripts/youtube2.user.js
// @updateURL    https://ellinet13.github.io/userscripts/youtube2.user.js
// @homepageURL  https://ellinet13.github.io/userscripts/
// ==/UserScript==

(function() {
    'use strict';

    function addTwo() {
        const logo = document.getElementById("logo-icon");

        if (logo && !document.getElementById("youtube-two")) {
            const two = document.createElement("span");
            two.id = "youtube-two";
            two.textContent = "2";

            two.style.fontSize = "3em";
            two.style.fontWeight = "bold";
            two.style.position = "relative";
            two.style.left = "-12px";
            two.style.top = "7px";

            logo.insertAdjacentElement("afterend", two);
        }
    }

    // Run immediately
    addTwo();

    // YouTube is a SPA, so watch for page changes
    const observer = new MutationObserver(() => {
        addTwo();
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
})();