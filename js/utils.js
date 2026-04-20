'use strict'

function getRandomInt(min, max) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled); // The maximum is exclusive and the minimum is inclusive
}

function generateId() {
    const allChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz1234567890'
    var resId = ''

    for (var i = 0; i < 6; i++) {
        var newIdx = getRandomInt(0, allChars.length)

        resId += allChars.charAt(newIdx)
    }

    return resId   
}

