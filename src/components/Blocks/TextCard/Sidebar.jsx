import React from 'react';
import PropTypes from 'prop-types';
import { Segment, Accordion } from 'semantic-ui-react';
import { defineMessages, useIntl } from 'react-intl';
import {
  CheckboxWidget,
  FormFieldWrapper,
  TextWidget,
} from '@plone/volto/components';
import ImageSizeWidget from '@plone/volto/components/manage/Widgets/ImageSizeWidget';
import ImageWidget from '@plone/volto/components/manage/Widgets/ImageWidget';
import {
  getImageItem,
  toImageValue,
  LegacyImageNotice,
} from 'io-sanita-theme/components/Blocks/TextCard/BlockImage';

const messages = defineMessages({
  card: {
    id: 'text_card_block',
    defaultMessage: 'Card',
  },
  cardImage: {
    id: 'cardImage',
    defaultMessage: "Seleziona l'immagine da mostrare",
  },
  cardImageEnable: {
    id: 'cardImageEnable',
    defaultMessage: "Mostra l'immagine",
  },
  CardImageRight: {
    id: 'CardImageRight',
    defaultMessage: 'Allinea immagine a destra',
  },
  CardImageSize: {
    id: 'CardImageSize',
    defaultMessage: 'Dimensione immagine',
  },
  hideTitle: {
    id: 'text_card_hide_title',
    defaultMessage: 'Nascondi il titolo',
  },
  natural_image_size: {
    id: 'natural_image_size',
    defaultMessage: "Non alterare le dimensioni naturali dell'immagine",
  },
  altText: {
    id: 'altText',
    defaultMessage: "Testo alternativo per l'immagine",
  },
});

const Sidebar = ({ data, block, onChange }) => {
  const intl = useIntl();
  const hasImage = !!data.showImage;

  return (
    <Segment.Group raised>
      <header className="header pulled">
        <h2>{intl.formatMessage(messages.card)}</h2>
      </header>
      <Accordion className="form">
        <Accordion.Content active={true}>
          <LegacyImageNotice image={data.image} />
          <ImageWidget
            id="image"
            block={block}
            title={intl.formatMessage(messages.cardImage)}
            value={getImageItem(data.image)?.['@id']}
            hideLinkPicker={true}
            onChange={(name, url, extra) => {
              onChange({
                image: toImageValue(url, extra),
                showImage: !!url,
              });
            }}
          />
          <CheckboxWidget
            id="showImage"
            title={intl.formatMessage(messages.cardImageEnable)}
            value={hasImage}
            onChange={(name, value) => {
              onChange({ showImage: value });
            }}
          />
          {hasImage && (
            <>
              <CheckboxWidget
                id="hideTitle"
                title={intl.formatMessage(messages.hideTitle)}
                value={data.hideTitle || false}
                onChange={(name, value) => {
                  onChange({ hideTitle: value });
                }}
              />
              <CheckboxWidget
                id="sizeNatural"
                title={intl.formatMessage(messages.natural_image_size)}
                value={data.sizeNatural || false}
                onChange={(name, value) => {
                  onChange({ sizeNatural: value });
                }}
              />
              <CheckboxWidget
                id="rightImage"
                title={intl.formatMessage(messages.CardImageRight)}
                value={data.rightImage || false}
                onChange={(name, value) => {
                  onChange({ rightImage: value });
                }}
              />
              <FormFieldWrapper
                id="sizeImage"
                title={intl.formatMessage(messages.CardImageSize)}
              >
                <ImageSizeWidget
                  id="sizeImage"
                  value={data.sizeImage || 's'}
                  onChange={(name, value) => {
                    onChange({ [name]: value });
                  }}
                />
              </FormFieldWrapper>
              <TextWidget
                id="altText"
                title={intl.formatMessage(messages.altText)}
                value={data.altText}
                onChange={(name, value) => {
                  onChange({ altText: value });
                }}
              />
            </>
          )}
        </Accordion.Content>
      </Accordion>
    </Segment.Group>
  );
};

Sidebar.propTypes = {
  data: PropTypes.objectOf(PropTypes.any).isRequired,
  block: PropTypes.string,
  onChange: PropTypes.func.isRequired,
};

export default Sidebar;
