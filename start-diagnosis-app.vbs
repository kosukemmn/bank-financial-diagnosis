Set shell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
scriptDir = fso.GetParentFolderName(WScript.ScriptFullName)
batPath = fso.BuildPath(scriptDir, "start-diagnosis-app.bat")

shell.Run """" & batPath & """", 7, False
WScript.Sleep 6000
shell.Run "http://localhost:3000/", 1, False
