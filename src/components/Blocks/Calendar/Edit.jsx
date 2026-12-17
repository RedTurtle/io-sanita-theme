import React from 'react';
import PropTypes from 'prop-types';
import { useIntl } from 'react-intl';
import { getBaseUrl } from '@plone/volto/helpers/Url/Url';
import SidebarPortal from '@plone/volto/components/manage/Sidebar/SidebarPortal';
import { BlockDataForm } from '@plone/volto/components/manage/Form';
import Body from 'io-sanita-theme/components/Blocks/Calendar/Body';
import { CalendarSchema } from 'io-sanita-theme/components/Blocks/Calendar/schema';
import './calendar.scss';

const Edit = ({ data, block, onChangeBlock, selected, pathname }) => {
  const intl = useIntl();
  const schema = CalendarSchema({ intl });

  return (
    <div className="calendar public-ui my-5">
      <Body
        data={data}
        block={block}
        path={getBaseUrl(pathname)}
        inEditMode={true}
      />
      <SidebarPortal selected={selected}>
        <BlockDataForm
          schema={schema}
          title={schema.title}
          block={block}
          formData={data}
          onChangeField={(id, value) => {
            onChangeBlock(block, { ...data, [id]: value });
          }}
          onChangeBlock={onChangeBlock}
        />
      </SidebarPortal>
    </div>
  );
};

Edit.propTypes = {
  data: PropTypes.objectOf(PropTypes.any).isRequired,
  block: PropTypes.string.isRequired,
  selected: PropTypes.bool,
  pathname: PropTypes.string,
  onChangeBlock: PropTypes.func.isRequired,
};

export default Edit;
