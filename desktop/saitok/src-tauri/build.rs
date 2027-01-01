fn main() {
    #[cfg(feature = "desktop")]
    tauri_build::try_build(tauri_build::Attributes::new().app_manifest(
        tauri_build::AppManifest::new().commands(&[
            "navigate", "reload", "current_url", "open_browser", "view_mode", "set_pin", "zoom", "set_feed_style"
        ])
    )).expect("Tauri build");
}
