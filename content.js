"use strict";


const LOAD_INTERVAL = 0;
const SPEEDS = [0.5, 1, 1.25, 1.5, 1.75, 2, 3, 4, 8, 16];
const TICK_SVG = '<div class="svg-tick MuiListItemIcon-root css-19e1foa css-1f8bwsm"><svg viewBox="0 0 24 24" role="presentation"><path d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z" style="fill: currentcolor;"></path></svg></div>'

// Wait for settings button exist and then add our event listener
const intervalId = setInterval(() => {
    const settingsButton = document.querySelector("#reactCaptionsSettingsButton > button");
    if (settingsButton) {
        addSettingButtonListener();
        clearInterval(intervalId);
    }
}
, 50);


function addSettingButtonListener() {
    const settingsButton = document.querySelector("#reactCaptionsSettingsButton > button");
    settingsButton.addEventListener("click", () => {
        // Wait for the settings to load and query the "speed" option and do the same
        setTimeout(() => {
            const speedOption = document.querySelector("#captionSettings > div.MuiPaper-root.MuiPaper-elevation.MuiPaper-rounded.MuiPaper-elevation8.MuiPopover-paper.css-mzwxm > ul > li:nth-child(2)");
            
            let curerntSpeed = document.querySelector("#captionSettings > div.MuiPaper-root.MuiPaper-elevation.MuiPaper-rounded.MuiPaper-elevation8.MuiPopover-paper.css-mzwxm > ul > li:nth-child(2) > div.MuiListItemText-root.css-1xzonvq.css-1tsvksn");
            const actualSpeed = document.querySelector(".video-js").playbackRate;
            curerntSpeed.innerText = `${actualSpeed}x`;

            speedOption.addEventListener("click", () => {
                // Wait for the speed slider to load and add our options
                setTimeout(() => loadExtraSpeedOptions(), LOAD_INTERVAL);
            });
        }, LOAD_INTERVAL);
    });
}

function loadExtraSpeedOptions() {
    const speedList = document.querySelector("#captionSettings > div.MuiPaper-root.MuiPaper-elevation.MuiPaper-rounded.MuiPaper-elevation8.MuiPopover-paper.css-mzwxm > ul");
    // remove all speed options except the first one
    const speedOptions = speedList.querySelectorAll("li");
    speedOptions.forEach((speedOption, index) => {
        if (index > 0) {
            speedOption.remove();
        }
    });

    // dupe first child, edit text and append to the speedList <ul> element
    SPEEDS.forEach((speed) => {
        const newSpeedOption = speedList.firstChild.cloneNode(true);
        newSpeedOption.querySelector("div").innerText = `${speed}x`;
        // append child to the top of the list
        speedList.insertBefore(newSpeedOption, speedList.firstChild);
    });

    // remove the last child (the original speed option)
    speedList.lastChild.remove();

    speedList.querySelectorAll("li").forEach((speedElement) => {
        speedElement.addEventListener("click", () => {
            const speed = parseFloat(speedElement.querySelector("div").innerText.replace("x", ""));
            setTimeout(() => {
                const videos = document.querySelectorAll(".video-js");
                videos.forEach((video) => {
                    video.playbackRate = speed;
                });

                // remove tick svg to all speed options
                speedList.querySelectorAll("li").forEach((speedElement) => {
                    const elem = speedElement.querySelector(".svg-tick")
                    if (elem) {
                        elem.remove();
                    }
                });

                speedElement.insertAdjacentHTML("beforeend", TICK_SVG);
            }, LOAD_INTERVAL);
        });
    })
}