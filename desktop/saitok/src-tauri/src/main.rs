#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use std::sync::atomic::{AtomicBool, Ordering};
use saitok_desktop::{bookmark, destination, feed_size, is_official, HEADER, HOME};
use tauri::{
    webview::{Color, NewWindowResponse, PageLoadEvent, WebviewBuilder},
    window::WindowBuilder, AppHandle, LogicalPosition, LogicalSize, Manager, Rect, Webview, WebviewUrl, Window, WindowEvent, Theme,
};

type Outcome<T> = Result<T, String>;
fn local_shell(view: &Webview) -> Outcome<()> {
    if view.label() != "shell" { return Err("Local shell only".into()); }
    Ok(())
}
fn feed(view: &Webview) -> Outcome<Webview> {
    local_shell(view)?;
    view.app_handle().get_webview("feed").ok_or("Feed is unavailable".into())
}
fn error(e: impl std::fmt::Display) -> String { e.to_string() }

#[tauri::command]
fn navigate(view: Webview, input: String) -> Outcome<()> {
    feed(&view)?.navigate(destination(&input).map_err(error)?).map_err(error)
}
#[tauri::command]
fn reload(view: Webview) -> Outcome<()> { feed(&view)?.reload().map_err(error) }
#[tauri::command]
fn current_url(view: Webview) -> Outcome<Option<String>> {
    let url = feed(&view)?.url().map_err(error)?;
    Ok(bookmark(&url).map(|u| u.to_string()))
}
#[tauri::command]
fn open_browser(view: Webview) -> Outcome<()> {
    let url = feed(&view)?.url().map_err(error)?;
    let target = bookmark(&url).unwrap_or_else(|| HOME.parse().unwrap());
    open::that_detached(target.as_str()).map_err(error)
}
#[tauri::command]
fn view_mode(view: Webview, compact: bool) -> Outcome<()> {
    local_shell(&view)?;
    let window = view.window();
    window.set_size(LogicalSize::new(if compact { 480.0 } else { 1040.0 }, if compact { 780.0 } else { 820.0 })).map_err(error)
}
#[tauri::command]
fn set_pin(view: Webview, enabled: bool) -> Outcome<()> {
    local_shell(&view)?;
    view.window().set_always_on_top(enabled).map_err(error)
}
#[tauri::command]
fn zoom(view: Webview, scale: f64) -> Outcome<()> {
    if !scale.is_finite() || !(0.75..=1.5).contains(&scale) { return Err("Invalid zoom".into()); }
    feed(&view)?.set_zoom(scale).map_err(error)
}

// The only new bridge accepts a boolean from the trusted local shell.
const STYLE_ON: &str = include_str!("feed_style_enable.js");
const STYLE_OFF: &str = include_str!("feed_style_disable.js");

#[tauri::command]
fn set_feed_style(view: Webview, enabled: bool) -> Outcome<()> {
    local_shell(&view)?;
    view.app_handle().state::<AtomicBool>().store(enabled, Ordering::SeqCst);
    if let Some(remote) = view.app_handle().get_webview("feed") {
        remote.eval(if enabled { STYLE_ON } else { STYLE_OFF }).map_err(error)?;
    }
    Ok(())
}

fn resize_views(app: &AppHandle, window: &Window) -> tauri::Result<()> {
    let size = window.inner_size()?.to_logical::<f64>(window.scale_factor()?);
    let (w,h) = feed_size(size.width, size.height);
    if let Some(view) = app.get_webview("shell") {
        view.set_bounds(Rect { position: LogicalPosition::new(0.0,0.0).into(), size: LogicalSize::new(w,HEADER).into() })?;
    }
    if let Some(view) = app.get_webview("feed") {
        view.set_bounds(Rect { position: LogicalPosition::new(0.0,HEADER).into(), size: LogicalSize::new(w,h).into() })?;
    }
    Ok(())
}

fn main() {
    tauri::Builder::default()
        .manage(AtomicBool::new(false))
        .invoke_handler(tauri::generate_handler![navigate,reload,current_url,open_browser,view_mode,set_pin,zoom,set_feed_style])
        .on_window_event(|window, event| {
            if matches!(event, WindowEvent::Resized(_) | WindowEvent::ScaleFactorChanged {..}) {
                if let Err(e) = resize_views(window.app_handle(), window) { eprintln!("Resize: {e}"); }
            }
        })
        .setup(|app| {
            let window = WindowBuilder::new(app, "main")
                .title("Saitok · SSAIT")
                .theme(Some(Theme::Dark))
                .background_color(Color(0,0,0,255))
                .inner_size(1040.0, 820.0)
                .min_inner_size(470.0, 430.0)
                .build()?;
            window.add_child(
                WebviewBuilder::new("shell", WebviewUrl::App("index.html".into()))
                    .background_color(Color(0,0,0,255))
                    .on_navigation(|url| matches!((url.scheme(), url.host_str()), ("tauri",Some("localhost")) | ("http",Some("tauri.localhost"))))
                    .on_new_window(|_,_| NewWindowResponse::Deny),
                LogicalPosition::new(0.0,0.0), LogicalSize::new(1040.0, HEADER)
            )?;
            window.add_child(
                WebviewBuilder::new("feed", WebviewUrl::External(HOME.parse()?))
                    .background_color(Color(0,0,0,255))
                    .on_navigation(is_official)
                    .on_page_load(|view, payload| {
                        if matches!(payload.event(), PageLoadEvent::Finished) && is_official(payload.url()) && view.app_handle().state::<AtomicBool>().load(Ordering::SeqCst) {
                            if let Err(e) = view.eval(STYLE_ON) { eprintln!("Cosmetic style: {e}"); }
                        }
                    })
                    .on_new_window(|_,_| NewWindowResponse::Deny)
                    .data_directory(app.path().app_data_dir()?.join("tiktok-profile")),
                LogicalPosition::new(0.0,HEADER), LogicalSize::new(1040.0, 820.0-HEADER)
            )?;
            resize_views(app.handle(), &window)?;
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("Saitok desktop failed to start");
}
