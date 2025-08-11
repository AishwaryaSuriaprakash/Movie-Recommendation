import React, { useEffect, useState } from 'react';
import './TrailerModal.css';
import { getMovieDetails } from '../services/movieService';

const TrailerModal = ({ movie, onClose }) => {
  const [trailerKey, setTrailerKey] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTrailer = async () => {
      setLoading(true);
      setError(null);
      setTrailerKey(null);
      try {
        const details = await getMovieDetails(movie.id, movie.media_type);
        const videos = details.videos && details.videos.results ? details.videos.results : [];
        const trailer = videos.find(
          (vid) =>
            vid.type === 'Trailer' &&
            vid.site === 'YouTube' &&
            vid.official === true
        ) || videos.find(
          (vid) => vid.type === 'Trailer' && vid.site === 'YouTube'
        );
        if (trailer) {
          setTrailerKey(trailer.key);
        } else {
          setError('No trailer available.');
        }
      } catch (err) {
        setError('Failed to load trailer.');
      } finally {
        setLoading(false);
      }
    };
    fetchTrailer();
  }, [movie]);

  return (
    <div className="trailer-modal-overlay" onClick={onClose}>
      <div className="trailer-modal" onClick={e => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose} aria-label="Close trailer">✕</button>
        <h2 className="trailer-title">{movie.title || movie.name || movie.original_title}</h2>
        {loading && <div className="trailer-loading">Loading trailer...</div>}
        {error && <div className="trailer-error">{error}</div>}
        {!loading && !error && trailerKey && (
          <div className="trailer-video-wrapper">
            <iframe
              title="Trailer"
              width="100%"
              height="360"
              src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&rel=0`}
              frameBorder="0"
              allow="autoplay; encrypted-media"
              allowFullScreen
            ></iframe>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrailerModal; 