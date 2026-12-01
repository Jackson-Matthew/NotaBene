' Nota bene launcher: starts the local server with no console window.
' The server opens the app window itself (or just opens a new window if it's already running).
Set fso = CreateObject("Scripting.FileSystemObject")
Set sh = CreateObject("WScript.Shell")
dir = fso.GetParentFolderName(WScript.ScriptFullName)
node = "C:\Program Files\nodejs\node.exe"
If Not fso.FileExists(node) Then node = "node"
sh.CurrentDirectory = dir
sh.Run """" & node & """ """ & dir & "\server.js""", 0, False
