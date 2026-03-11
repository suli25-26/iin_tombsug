/*
* File: rhombus.js
* Author: Erős István
* Copyright: 2026, Erős István
* Group: Szoft II-N
* Date: 2026-03-11
* Github: https://github.com/eros12345/
* Licenc: MIT
*/


function calcRadius(side, angle) {
    const rad = angle * Math.PI / 180
    return 1.0/2.0*side*Math.sin(rad)
}

export { calcRadius }