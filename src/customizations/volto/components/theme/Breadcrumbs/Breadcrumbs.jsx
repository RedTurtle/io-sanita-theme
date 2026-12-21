/**
 * Breadcrumbs components.
 * @module components/theme/Breadcrumbs/Breadcrumbs
 */

import React from 'react';
import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';
import config from '@plone/volto/registry';

import { Breadcrumbs as ItaliaBreadcrumbs } from 'io-sanita-theme/components';

const Breadcrumbs = ({ pathname }) => {
  let brdc = ItaliaBreadcrumbs({ pathname: pathname });

  const content = useSelector((state) => state.content?.data);

  // Don't display the breadcrumbs for these content types: their view
  // renders them if needed (config.settings.customBreadcrumbsContentTypes)
  const CT_CustomBreadcrumbs =
    config.settings.customBreadcrumbsContentTypes ?? [];
  if (CT_CustomBreadcrumbs?.indexOf(content?.['@type']) >= 0) {
    return null;
  }
  return (
    <div className="public-ui">
      <section id="briciole" className="container px-4 mt-4">
        <div className="">{brdc}</div>
      </section>
    </div>
  );
};

Breadcrumbs.propTypes = {
  pathname: PropTypes.string.isRequired,
};

export default Breadcrumbs;
