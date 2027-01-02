!macro customUnInstall
  ; Remove the per-user login startup entry created by app.setLoginItemSettings()
  DeleteRegValue HKCU "Software\Microsoft\Windows\CurrentVersion\Run" "Dishylink"
  DeleteRegValue HKCU "Software\Microsoft\Windows\CurrentVersion\Run" "com.dishylink.app"
!macroend
