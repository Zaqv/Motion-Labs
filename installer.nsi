Unicode true
!include "MUI2.nsh"
Name "Motion Labs"
OutFile "dist\Motion-Labs-setup.exe"
InstallDir "$LOCALAPPDATA\Motion Labs"
RequestExecutionLevel user
!define MUI_ICON "assets\icon.ico"
!define MUI_UNICON "assets\icon.ico"
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "English"
Section "Motion Labs"
  SetOutPath "$INSTDIR"
  File "target\release\motion-labs.exe"
  WriteUninstaller "$INSTDIR\Uninstall.exe"
  CreateShortcut "$SMPROGRAMS\Motion Labs.lnk" "$INSTDIR\motion-labs.exe"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\Motion Labs" "DisplayName" "Motion Labs"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\Motion Labs" "UninstallString" '"$INSTDIR\Uninstall.exe"'
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\Motion Labs" "DisplayVersion" "${VERSION}"
SectionEnd
Section "Uninstall"
  Delete "$SMPROGRAMS\Motion Labs.lnk"
  Delete "$INSTDIR\motion-labs.exe"
  Delete "$INSTDIR\Uninstall.exe"
  RMDir "$INSTDIR"
  DeleteRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\Motion Labs"
SectionEnd
