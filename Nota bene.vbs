' Nota bene launcher: starts the local server with no console window.
' The server opens the app window itself (or just opens a new window if it's already running).
Set fso = CreateObject("Scripting.FileSystemObject")
Set sh = CreateObject("WScript.Shell")
dir = fso.GetParentFolderName(WScript.ScriptFullName)

' find Node.js: the usual install folders first, then anything on PATH
node = ""
For Each p In Array(sh.ExpandEnvironmentStrings("%ProgramFiles%") & "\nodejs\node.exe", _
                    sh.ExpandEnvironmentStrings("%ProgramFiles(x86)%") & "\nodejs\node.exe", _
                    sh.ExpandEnvironmentStrings("%LOCALAPPDATA%") & "\Programs\nodejs\node.exe")
  If node = "" And fso.FileExists(p) Then node = p
Next
If node = "" Then
  If sh.Run("cmd /c where node >nul 2>nul", 0, True) = 0 Then node = "node"
End If
If node = "" Then
  If MsgBox("Nota bene needs Node.js, which isn't installed on this computer." & vbCrLf & vbCrLf & _
            "Open the Node.js download page now? Install the LTS version, then open Nota bene again.", _
            vbYesNo + vbExclamation, "Nota bene") = vbYes Then sh.Run "https://nodejs.org/en/download"
  WScript.Quit 1
End If

sh.CurrentDirectory = dir
sh.Run """" & node & """ """ & dir & "\server.js""", 0, False
