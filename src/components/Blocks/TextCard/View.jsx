/**
 * View del blocco card (con o senza immagine).
 * @module components/Blocks/TextCard/View
 */
import React from 'react';
import PropTypes from 'prop-types';
import Block from 'io-sanita-theme/components/Blocks/TextCard/Block';
import './textCard.scss';

const View = ({ data, id }) => {
  return (
    <div className="block text-card-block">
      <Block data={data} block={id} inEditMode={false} />
    </div>
  );
};

View.propTypes = {
  data: PropTypes.objectOf(PropTypes.any).isRequired,
  id: PropTypes.string.isRequired,
};

export default View;
