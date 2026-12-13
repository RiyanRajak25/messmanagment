Output "assets/readme/smoke-demo.gif"
Set Shell "powershell"
Set FontSize 16
Set Width 1200
Set Height 640
Set Padding 22
Set TypingSpeed 28ms
Set Theme "TokyoNight"

Hide
Type "function global:prompt { 'himrasad> ' }; clear"
Enter
Sleep 400ms
Show

Type "npm.cmd test"
Enter
Wait+Screen@60s /38 passed/
Sleep 1600ms

Type "npm.cmd run build"
Enter
Wait+Screen@60s /built in/
Sleep 2600ms
