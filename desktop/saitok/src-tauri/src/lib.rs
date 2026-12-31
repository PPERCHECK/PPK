use url::Url;

pub const HOME: &str = "https://www.tiktok.com/foryou";
pub const HEADER: f64 = 126.0;

/// Never allow credentials, non-HTTPS navigation, lookalike domains or custom ports.
pub fn is_official(url: &Url) -> bool {
    let host = url.host_str().unwrap_or_default();
    url.scheme() == "https"
        && url.username().is_empty()
        && url.password().is_none()
        && url.port().is_none()
        && (host == "tiktok.com" || host.ends_with(".tiktok.com"))
}

/// A typed handle, official URL or search term. Searches are URL-encoded.
pub fn destination(input: &str) -> Result<Url, &'static str> {
    let value = input.trim();
    if value.is_empty() || value.len() > 2048 { return Err("Введите запрос или ссылку"); }
    if value.starts_with("https://") || value.starts_with("http://") || value.contains("://") {
        let url = Url::parse(value).map_err(|_| "Некорректная ссылка")?;
        if !is_official(&url) { return Err("Только официальные HTTPS-ссылки TikTok"); }
        return Ok(url)
    }
    if let Some(handle) = value.strip_prefix('@') {
        if handle.is_empty() || handle.len() > 24 || !handle.bytes().all(|c| c.is_ascii_alphanumeric() || c == b'.' || c == b'_') {
            return Err("Некорректное имя профиля");
        }
        return Url::parse(&format!("https://www.tiktok.com/@{handle}")).map_err(|_| "Некорректное имя профиля")
    }
    let mut url = Url::parse("https://www.tiktok.com/search").unwrap();
    url.query_pairs_mut().append_pair("q", value);
    Ok(url)
}

/// Only public profile/video links are bookmarkable; never store login URLs,
/// analytics query parameters or fragments that may include private tokens.
pub fn bookmark(url: &Url) -> Option<Url> {
    if !is_official(url) { return None; }
    let pieces: Vec<_> = url.path_segments()?.collect();
    let handle = pieces.first()?.strip_prefix('@')?;
    if handle.is_empty() || handle.len() > 24 || !handle.bytes().all(|c| c.is_ascii_alphanumeric() || c == b'.' || c == b'_') { return None; }
    let path = match pieces.as_slice() {
        [_] | [_, ""] => format!("/@{handle}"),
        [_, "video", id] if !id.is_empty() && id.bytes().all(|c| c.is_ascii_digit()) => format!("/@{handle}/video/{id}"),
        _ => return None
    };
    Url::parse(&format!("https://www.tiktok.com{path}")).ok()
}

pub fn feed_size(width: f64, height: f64) -> (f64, f64) {
    (width.max(1.0), (height - HEADER).max(1.0))
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn search_encodes_unicode_and_ampersands() {
        let url = destination("музыка & коты").unwrap();
        assert_eq!(url.query_pairs().next().unwrap().1, "музыка & коты");
    }
    #[test]
    fn handles_are_validated() {
        assert_eq!(destination("@sait._").unwrap().as_str(), "https://www.tiktok.com/@sait._");
        for bad in ["@", "@a/b", "@../evil", "@a?b"] { assert!(destination(bad).is_err()); }
    }
    #[test]
    fn unsafe_origins_are_rejected() {
        for bad in ["http://www.tiktok.com", "https://tiktok.com.evil.example", "https://eviltiktok.com", "https://tiktok.com@evil.example", "https://x:t@tiktok.com", "https://tiktok.com:444", "file:///etc/passwd", "javascript://foo"] {
            assert!(destination(bad).is_err(), "{bad}");
        }
        assert!(is_official(&Url::parse("https://m.tiktok.com/").unwrap()));
    }
    #[test]
    fn bookmark_is_clean_and_public() {
        let url = Url::parse("https://www.tiktok.com/@abc/video/123?token=x#secret").unwrap();
        assert_eq!(bookmark(&url).unwrap().as_str(), "https://www.tiktok.com/@abc/video/123");
        assert!(bookmark(&Url::parse("https://www.tiktok.com/login?token=x").unwrap()).is_none());
        assert!(bookmark(&Url::parse("https://www.tiktok.com/@abc/video/nope").unwrap()).is_none())
    }
    #[test]
    fn feed_size_reserves_header() {
        assert_eq!(feed_size(500.0, 800.0), (500.0, 674.0));
        assert_eq!(feed_size(0.0, 10.0), (1.0, 1.0));
    }
}
