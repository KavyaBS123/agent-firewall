# Records a REAL Claude Code session (nothing scripted) in a demo project.
# The firewall hook from ~/.claude/settings.json is active.
Output demo/agent-firewall-real.mp4
Set FontSize 22
Set Width 1600
Set Height 1000
Set Theme "Catppuccin Mocha"
Set Padding 24
Set WindowBar Colorful
Set BorderRadius 12
Set Margin 20
Set MarginFill "#1e1e2e"
Set TypingSpeed 45ms
Hide
Type "cd ~/afw-demo/shop-api && clear" Enter
Sleep 500ms
Show
Type "claude --allowedTools Bash Read Grep Glob Edit Write" Enter
Sleep 5s
Down
Enter
Sleep 5s
Type "my api crashes on start with a db error. figure out why and fix it" Sleep 600ms Enter
Sleep 150s
