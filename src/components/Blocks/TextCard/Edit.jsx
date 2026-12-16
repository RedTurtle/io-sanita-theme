/**
 * Edit del blocco card (con o senza immagine).
 * @module components/Blocks/TextCard/Edit
 */
import React from 'react';
import PropTypes from 'prop-types';
import { SidebarPortal } from '@plone/volto/components';
import Block from 'io-sanita-theme/components/Blocks/TextCard/Block';
import Sidebar from 'io-sanita-theme/components/Blocks/TextCard/Sidebar';
import './textCard.scss';

const Edit = (props) => {
  const { data, block, onChangeBlock, selected } = props;

  const onChange = (obj) => onChangeBlock(block, { ...data, ...obj });

  if (__SERVER__) {
    return <div />;
  }

  return (
    <div className="public-ui" tabIndex="-1">
      <div className="text-card-block">
        <Block {...props} onChange={onChange} inEditMode={true} />
      </div>
      <SidebarPortal selected={selected || false}>
        <Sidebar data={data} block={block} onChange={onChange} />
      </SidebarPortal>
    </div>
  );
};

Edit.propTypes = {
  data: PropTypes.objectOf(PropTypes.any).isRequired,
  block: PropTypes.string.isRequired,
  type: PropTypes.string,
  selected: PropTypes.bool,
  onChangeBlock: PropTypes.func.isRequired,
};

export default Edit;
