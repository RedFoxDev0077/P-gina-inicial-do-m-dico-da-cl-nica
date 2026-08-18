import { useState } from 'react'
import { video } from '../../data/home'
import './VideoSection.css'

/**
 * Facade for the presentation video.
 * Until the visitor clicks, the page ships a local WebP poster instead of the
 * YouTube player - that keeps roughly a megabyte of third-party JavaScript out
 * of the first load, which is what protects the mobile Lighthouse score.
 */
export default function VideoSection() {
  const [playing, setPlaying] = useState(false)

  return (
    <section className="section section--tight video" aria-labelledby="video-title">
      <div className="container container--narrow">
        <h2 className="sr-only" id="video-title">
          {video.title}
        </h2>

        <div className="video__frame">
          {playing ? (
            <iframe
              className="video__embed"
              src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1`}
              title={video.title}
              width="1120"
              height="630"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button type="button" className="video__poster" onClick={() => setPlaying(true)}>
              <img
                src="/images/video-poster-768.webp"
                srcSet="/images/video-poster-480.webp 480w, /images/video-poster-768.webp 768w, /images/video-poster-1120.webp 1120w"
                sizes="(max-width: 767px) 92vw, (max-width: 1024px) 88vw, 900px"
                alt=""
                width="1120"
                height="630"
                loading="lazy"
                decoding="async"
              />
              <span className="video__play" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="30" height="30" focusable="false">
                  <path fill="currentColor" d="M8 5v14l11-7z" />
                </svg>
              </span>
              <span className="sr-only">{video.label}</span>
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
