; SignSwitch for OBS. GPL-2.0; see LICENSE and README.
; NSIS Installer Script

!define PRODUCT_NAME "SignSwitch for OBS"
!define PRODUCT_VERSION "1.8.2"
!define PRODUCT_PUBLISHER "Private build"
!define PRODUCT_WEB_SITE "https://signswitch.signreachapp.cc/"
!define PRODUCT_UNINST_KEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\StageSources-OBS"

; Modern UI
!include "MUI2.nsh"
!include "LogicLib.nsh"

Name "${PRODUCT_NAME} ${PRODUCT_VERSION}"
OutFile "SignSwitch-Setup.exe"
InstallDir "$PROGRAMFILES64\obs-studio"
InstallDirRegKey HKLM "SOFTWARE\OBS Studio" ""
RequestExecutionLevel admin
SetCompressor /SOLID lzma

; UI Settings
!define MUI_ABORTWARNING
!define MUI_ICON "${NSISDIR}\Contrib\Graphics\Icons\modern-install.ico"
!define MUI_UNICON "${NSISDIR}\Contrib\Graphics\Icons\modern-uninstall.ico"
!define MUI_WELCOMEPAGE_TITLE "Welcome to SignSwitch Setup"
!define MUI_WELCOMEPAGE_TEXT "This will install SignSwitch for OBS. $\r$\n$\r$\nSignSwitch brings individual Zoom participants into OBS as separate video sources, for sign-language meetings.$\r$\n$\r$\nClick Next to continue."
!define MUI_FINISHPAGE_TITLE "SignSwitch Installation Complete"
!define MUI_FINISHPAGE_TEXT "SignSwitch has been installed successfully.$\r$\n$\r$\nStart OBS and look for the SignSwitch menu in the menu bar to get started."

; Pages
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_LICENSE "${ROOT_DIR}\LICENSE"
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH

!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES

!insertmacro MUI_LANGUAGE "English"

; ---------------------------------------------------------------------------
; VC++ REDISTRIBUTABLE INSTALL
; Always runs the bundled MSVC runtime installer. We do NOT skip on a
; registry-presence check: the old check only confirmed *some* v14 runtime
; was present, which could leave a machine below the 14.50 floor that
; v145-built binaries require. The bundled redist is 14.50, and Microsoft's
; bootstrapper no-ops when an equal-or-newer runtime is already installed,
; so unconditional execution is safe.
; The redist installer is bundled in the installer package.
; ---------------------------------------------------------------------------
Section "-VCRedist" SecVCRedist
    SetOutPath "$TEMP"
    File "${ROOT_DIR}\installer\VC_redist.x64.exe"
    ExecWait '"$TEMP\VC_redist.x64.exe" /install /quiet /norestart'
    Delete "$TEMP\VC_redist.x64.exe"
SectionEnd

; ---------------------------------------------------------------------------
; INSTALLER SECTIONS
; ---------------------------------------------------------------------------
Section "SignSwitch Plugin" SecMain
    SectionIn RO  ; Required, cannot be deselected

    SetOverwrite on

    ; Remove the files earlier builds installed under their old names. Two
    ; copies of the plugin must never load together.
    Delete "$INSTDIR\obs-plugins\64bit\feeds.dll"
    Delete "$INSTDIR\obs-plugins\64bit\feeds.pdb"
    RMDir /r "$INSTDIR\data\obs-plugins\feeds"
    Delete "$INSTDIR\bin\64bit\zoom-sdk\FeedsEngine.exe"

    ; Plugin DLL -> obs-plugins/64bit/
    SetOutPath "$INSTDIR\obs-plugins\64bit"
    File "${ROOT_DIR}\dist\obs-plugins\64bit\signswitch.dll"

    ; Locale -> data/obs-plugins/signswitch/locale/
    SetOutPath "$INSTDIR\data\obs-plugins\signswitch\locale"
    File "${ROOT_DIR}\dist\data\obs-plugins\signswitch\locale\en-US.ini"

    ; Plugin logo (About dialog + fallback avatar) -> data/obs-plugins/signswitch/
    SetOutPath "$INSTDIR\data\obs-plugins\signswitch"
    File "${ROOT_DIR}\dist\data\obs-plugins\signswitch\signswitch-logo.png"

    ; OBS plugin manifest -> data/obs-plugins/signswitch/
    File "${ROOT_DIR}\dist\data\obs-plugins\signswitch\manifest.json"

    ; Connect-chooser icons -> data/obs-plugins/signswitch/icons/
    SetOutPath "$INSTDIR\data\obs-plugins\signswitch\icons"
    File "${ROOT_DIR}\dist\data\obs-plugins\signswitch\icons\*.svg"

    ; Zoom SDK + SignSwitchEngine.exe -> bin/64bit/zoom-sdk/
    SetOutPath "$INSTDIR\bin\64bit\zoom-sdk"
    File "${ROOT_DIR}\dist\bin\64bit\zoom-sdk\*.dll"
    File "${ROOT_DIR}\dist\bin\64bit\zoom-sdk\*.exe"

    ; Zoom SDK language files -> bin/64bit/zoom-sdk/language/
    SetOutPath "$INSTDIR\bin\64bit\zoom-sdk\language"
    File "${ROOT_DIR}\dist\bin\64bit\zoom-sdk\language\*.*"

    ; Zoom SDK ringtone files -> bin/64bit/zoom-sdk/ringtone/
    SetOutPath "$INSTDIR\bin\64bit\zoom-sdk\ringtone"
    File "${ROOT_DIR}\dist\bin\64bit\zoom-sdk\ringtone\*.*"

    ; Write uninstaller
    WriteUninstaller "$INSTDIR\StageSources-Uninstall.exe"

    ; Write registry for Add/Remove Programs
    WriteRegStr HKLM "${PRODUCT_UNINST_KEY}" "DisplayName" "${PRODUCT_NAME}"
    WriteRegStr HKLM "${PRODUCT_UNINST_KEY}" "DisplayVersion" "${PRODUCT_VERSION}"
    WriteRegStr HKLM "${PRODUCT_UNINST_KEY}" "Publisher" "${PRODUCT_PUBLISHER}"
    WriteRegStr HKLM "${PRODUCT_UNINST_KEY}" "URLInfoAbout" "${PRODUCT_WEB_SITE}"
    WriteRegStr HKLM "${PRODUCT_UNINST_KEY}" "UninstallString" "$INSTDIR\StageSources-Uninstall.exe"
    WriteRegStr HKLM "${PRODUCT_UNINST_KEY}" "InstallLocation" "$INSTDIR"
    WriteRegDWORD HKLM "${PRODUCT_UNINST_KEY}" "NoModify" 1
    WriteRegDWORD HKLM "${PRODUCT_UNINST_KEY}" "NoRepair" 1

SectionEnd

; ---------------------------------------------------------------------------
; UNINSTALLER
; ---------------------------------------------------------------------------
Section "Uninstall"

    ; Remove plugin files
    Delete "$INSTDIR\obs-plugins\64bit\signswitch.dll"
    Delete "$INSTDIR\data\obs-plugins\signswitch\locale\en-US.ini"
    RMDir "$INSTDIR\data\obs-plugins\signswitch\locale"
    Delete "$INSTDIR\data\obs-plugins\signswitch\icons\*.svg"
    RMDir "$INSTDIR\data\obs-plugins\signswitch\icons"
    Delete "$INSTDIR\data\obs-plugins\signswitch\signswitch-logo.png"
    Delete "$INSTDIR\data\obs-plugins\signswitch\manifest.json"
    RMDir "$INSTDIR\data\obs-plugins\signswitch"

    Delete "$INSTDIR\bin\64bit\zoom-sdk\SignSwitchEngine.exe"

    ; Remove uninstaller
    Delete "$INSTDIR\StageSources-Uninstall.exe"

    ; Remove registry entries
    DeleteRegKey HKLM "${PRODUCT_UNINST_KEY}"
    DeleteRegKey HKCU "Software\Classes\feeds"

    ; Remove stored tokens from Windows Credential Manager
        ; (credentials are stored as StageSources_AccessToken and StageSources_RefreshToken)

    ; Note: We do NOT remove Zoom SDK DLLs from bin/64bit as other
    ; apps may depend on them

    MessageBox MB_OK "SignSwitch has been uninstalled successfully."

SectionEnd

; ---------------------------------------------------------------------------
; DIRECTORY PAGE CUSTOMIZATION
; Show a warning if the selected directory doesn't look like OBS
; ---------------------------------------------------------------------------
Function .onVerifyInstDir
    IfFileExists "$INSTDIR\obs64.exe" DirOK
    IfFileExists "$INSTDIR\bin\64bit\obs64.exe" DirOK
        MessageBox MB_YESNO \
            "The selected folder does not appear to be an OBS installation.$\r$\n$\r$\nInstall here anyway?" \
            IDYES DirOK
        Abort
    DirOK:
FunctionEnd
