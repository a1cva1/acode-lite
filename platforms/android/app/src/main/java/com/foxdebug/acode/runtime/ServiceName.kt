package com.foxdebug.acode.runtime

/** Transport keys the JavaScript bridge uses to address native services. */
enum class ServiceName(val key: String) {
    AUTHENTICATOR("Authenticator"),
    BROWSER("Browser"),
    CLIPBOARD("Clipboard"),
    NATIVE_HTTP("NativeHttpPlugin"),
    BUILD_INFO("BuildInfo"),
    CRASH_HANDLER("CrashHandler"),
    CURSOR_CONTROLLER("CursorController"),
    CUSTOM_TABS("CustomTabs"),
    DEVICE("Device"),
    FILE("File"),
    TEE("Tee"),
    SD_CARD("SDcard"),
    SERVER("Server"),
    SYSTEM("System"),
    WEB_SOCKET("WebSocketPlugin"),
    ACODE_WEB_VIEW("AcodeWebView"),
    APP("App"),
    SYSTEM_BAR("SystemBarPlugin");

}
