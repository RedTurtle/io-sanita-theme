import React from 'react';
import PropTypes from 'prop-types';
import { getBaseUrl } from '@plone/volto/helpers/Url/Url';
import Body from 'io-sanita-theme/components/Blocks/Calendar/Body';
import './calendar.scss';

const View = ({ data, path, id }) => (
  <div className="block calendar-block full-width">
    <div className="calendar my-5">
      <Body data={data} path={getBaseUrl(path)} block={id} />
    </div>
  </div>
);

View.propTypes = {
  data: PropTypes.objectOf(PropTypes.any).isRequired,
  id: PropTypes.string.isRequired,
  path: PropTypes.string.isRequired,
};

export default View;
