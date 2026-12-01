' Adds a "Nota bene" shortcut (with the Nota bene icon) to your Desktop.
' Run it again if you ever move the Nota bene folder.
Set fso = CreateObject("Scripting.FileSystemObject")
Set sh = CreateObject("WScript.Shell")
dir = fso.GetParentFolderName(WScript.ScriptFullName)
Set s = sh.CreateShortcut(sh.SpecialFolders("Desktop") & "\Nota bene.lnk")
s.TargetPath = sh.ExpandEnvironmentStrings("%SystemRoot%") & "\System32\wscript.exe"
s.Arguments = """" & dir & "\Nota bene.vbs"""
s.WorkingDirectory = dir
s.IconLocation = dir & "\nota-bene.ico,0"
s.Description = "Open Nota bene"
s.Save
MsgBox "A Nota bene shortcut has been added to your Desktop." & vbCrLf & "Double-click it to open Nota bene.", vbInformation, "Nota bene"
