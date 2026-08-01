const {app,BrowserWindow}=require('electron');const path=require('path');
function create(){const win=new BrowserWindow({width:480,height:820,minWidth:380,minHeight:650,backgroundColor:'#f7f7f9',autoHideMenuBar:true,webPreferences:{contextIsolation:true,sandbox:true}});win.loadFile(path.join(__dirname,'..','dist','index.html'))}
app.whenReady().then(()=>{create();app.on('activate',()=>{if(BrowserWindow.getAllWindows().length===0)create()})});app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit()});
