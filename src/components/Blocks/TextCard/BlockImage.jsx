/**
 * Image helpers for the card block, that stores in its `image` field a list
 * with a reference to a Plone Image content:
 * `[{ '@id', image_field, image_scales }]`
 */
import React from 'react';
import PropTypes from 'prop-types';
import { flattenToAppURL } from '@plone/volto/helpers/Url/Url';
import config from '@plone/volto/registry';

export const getImageItem = (image) =>
  Array.isArray(image) && image.length > 0 ? image[0] : null;

export const hasBlockImage = (image) => !!getImageItem(image);

/**
 * Converts the arguments of the ImageWidget onChange
 * (`onChange(id, url, { image_field, image_scales })`)
 * to the value stored in the block.
 */
export const toImageValue = (url, extra) => {
  if (!url) return null;
  const item = {
    '@id': flattenToAppURL(url),
    image_field: extra?.image_field || 'image',
    image_scales: extra?.image_scales,
  };
  Object.keys(item).forEach((key) => {
    if (item[key] === undefined) delete item[key];
  });
  return [item];
};

const BlockImage = ({
  image,
  className,
  alt = '',
  sizes,
  loading = 'lazy',
  responsive = true,
  ...imgProps
}) => {
  const item = getImageItem(image);
  if (!item) return null;

  const ImageComponent = config.getComponent({ name: 'Image' }).component;
  return (
    <ImageComponent
      item={item}
      alt={alt}
      className={className}
      sizes={sizes}
      loading={loading}
      responsive={responsive}
      {...imgProps}
    />
  );
};

BlockImage.propTypes = {
  image: PropTypes.arrayOf(PropTypes.object),
  className: PropTypes.string,
  alt: PropTypes.string,
  sizes: PropTypes.string,
  loading: PropTypes.string,
  responsive: PropTypes.bool,
};

export default BlockImage;
