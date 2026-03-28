import React from 'react';
import PropTypes from 'prop-types';
import { VideoContainer, ResponsiveIframe } from './styles';

function VideoIframeResponsive({ youtubeID }) {
  return (
    <VideoContainer>
      <ResponsiveIframe
        title="Video do YouTube"
        src={`https://www.youtube.com/embed/${youtubeID}?autoplay=0&mute=1`}
        frameBorder="0"
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </VideoContainer>
  );
}

VideoIframeResponsive.propTypes = {
  youtubeID: PropTypes.string.isRequired,
};

export default VideoIframeResponsive;
