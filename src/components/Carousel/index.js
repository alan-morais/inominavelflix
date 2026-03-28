import React from 'react';
import PropTypes from 'prop-types';
import {
  VideoCardGroupContainer,
  Title,
  ExtraLink,
} from './styles';
import VideoCard from './components/VideoCard';
import Slider, { SliderItem } from './components/Slider';

function Carousel({
  ignoreFirstVideo,
  category,
}) {
  if (!category) return null;

  const {
    titulo: categoryTitle,
    cor: categoryColor,
    link_extra: categoryExtraLink,
    videos,
  } = category;

  return (
    <VideoCardGroupContainer>
      {categoryTitle && (
        <>
          <Title style={{ backgroundColor: categoryColor || 'red' }}>
            {categoryTitle}
          </Title>
          {categoryExtraLink
            && categoryExtraLink.url
            && categoryExtraLink.text && (
            <ExtraLink
              href={categoryExtraLink.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {categoryExtraLink.text}
            </ExtraLink>
          )}
        </>
      )}
      <Slider>
        {videos
          && videos.map((video, index) => {
            if (ignoreFirstVideo && index === 0) return null;

            return (
              <SliderItem key={video.titulo || index}>
                <VideoCard
                  videoTitle={video.titulo}
                  videoURL={video.url}
                  categoryColor={categoryColor}
                />
              </SliderItem>
            );
          })}
      </Slider>
    </VideoCardGroupContainer>
  );
}

Carousel.propTypes = {
  ignoreFirstVideo: PropTypes.bool,
  category: PropTypes.shape({
    titulo: PropTypes.string,
    cor: PropTypes.string,
    link_extra: PropTypes.shape({
      url: PropTypes.string,
      text: PropTypes.string,
    }),
    videos: PropTypes.arrayOf(
      PropTypes.shape({
        titulo: PropTypes.string,
        url: PropTypes.string,
      }),
    ),
  }).isRequired,
};

Carousel.defaultProps = {
  ignoreFirstVideo: false,
};

export default Carousel;
