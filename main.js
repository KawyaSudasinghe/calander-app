const {app, BrowserWindow} = require("electron");

function CreateWindow(){
    const calender = new BrowserWindow({
        height: 300,
        width:300,
        resizable: false,
        maximizable: false,
        fullscreen: false,
        transparent: true,
        frame: false,
        webPreferences: {
            contextIsolation: true
        }

    });
    
        calender.loadFile("index.html");
}

app.whenReady().then(CreateWindow);

app.on("window-all-closed", ()=>{
    if(process.platform !== "darwin")
        app.quit();
})