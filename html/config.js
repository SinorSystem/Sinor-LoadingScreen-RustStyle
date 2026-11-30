const Config = {
    // {name} is replaced with the connecting player's name so leave it
    welcomeMessage: '{name}, WELCOME TO OUR SERVER!',

    // messages that rotate in the same strip after the welcome.
    // Leave empty to only show the welcome.
    messages: [
        'READ THE RULES BEFORE YOU START PLAYING',
        'USE /REPORT IF YOU NEED HELP FROM STAFF',
        'RESPECT OTHER PLAYERS AND STAY IN CHARACTER'
    ],
    messageDuration: 6000,
    // Show the orange CANCEL button (disconnects / quits back to the menu)
    showCancel: true,
    // Background images (put the files in html/img/)
    images: [
        'img/1.jpg',
        'img/2.jpg',
        'img/3.jpg',
        'img/4.jpg',
        'img/5.jpg'
    ],
    imageDuration: 9000,      // in ms each image is shown
    imageFade: 1000,          // in ms crossfade

    // background music (put the file in html/music/). space = mute/unmute.
    music: {
        enabled: true,
        file: 'music/music.mp3',
        volume: 0.10
    }
};
