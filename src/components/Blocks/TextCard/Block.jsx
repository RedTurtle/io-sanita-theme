/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import React from 'react';
import PropTypes from 'prop-types';
import cx from 'classnames';
import { defineMessages, useIntl } from 'react-intl';
import { Card, CardBody, CardTitle, Row, Col } from 'design-react-kit';
import { TextBlockView } from '@plone/volto-slate/blocks/Text';
import { TextEditorWidget } from 'volto-slate-italia';
import { useHandleDetachedBlockFocus } from 'io-sanita-theme/helpers';
import BlockImage, {
  hasBlockImage,
} from 'io-sanita-theme/components/Blocks/TextCard/BlockImage';

const messages = defineMessages({
  card_title: {
    id: 'Type the title…',
    defaultMessage: 'Type the title…',
  },
  card_content: {
    id: 'Type description…',
    defaultMessage: 'Digita la descrizione…',
  },
});

// La colonna dell'immagine è 1/3 (s), 1/2 (m) o 2/3 (l) della card;
// sotto lg la card va in colonna e l'immagine prende tutta la larghezza.
const IMAGE_SIZES = {
  s: '(max-width: 991px) 100vw, 440px',
  m: '(max-width: 991px) 100vw, 660px',
  l: '(max-width: 991px) 100vw, 880px',
};

const TEXT_COL = { s: 'col-8', m: 'col-6', l: 'col-4' };

const FIELDS = { title: 'image_card_title', content: 'image_card_content' };

const Block = (props) => {
  const { data, block, inEditMode, onChange, selected, ...otherProps } = props;
  const intl = useIntl();
  const title = data?.[FIELDS.title];
  const content = data?.[FIELDS.content];
  const sizeImage = data?.sizeImage || 's';
  const hasImage = !!data?.showImage && hasBlockImage(data?.image);
  // Solo nella card con immagine si può nascondere il titolo (e la linea).
  const titleHidden = hasImage && !!data?.hideTitle;

  const { selectedField, setSelectedField } = useHandleDetachedBlockFocus(
    props,
    titleHidden ? FIELDS.content : FIELDS.title,
  );

  const showTitle = !titleHidden && (inEditMode || !!title);

  return (
    <div className="text-card-wrapper">
      <Card
        color="white"
        className="card-bg rounded"
        noWrapper={false}
        spacing
        tag="div"
      >
        <CardBody>
          {showTitle && (
            <>
              <CardTitle tag="h2" className="h4" id={`${block}-title`}>
                {inEditMode ? (
                  <TextEditorWidget
                    {...otherProps}
                    showToolbar={false}
                    data={data}
                    block={block}
                    fieldName={FIELDS.title}
                    selected={selected && selectedField === FIELDS.title}
                    onChangeBlock={(block, data) => onChange(data)}
                    placeholder={intl.formatMessage(messages.card_title)}
                    setSelected={setSelectedField}
                    focusNextField={() => {
                      setSelectedField(FIELDS.content);
                    }}
                  />
                ) : (
                  title
                )}
              </CardTitle>
              <hr />
            </>
          )}
          <Row
            className={cx('card-body-row', {
              'revert-row': hasImage && data?.rightImage,
            })}
          >
            {hasImage && (
              <Col className="my-1 px-0 image-col">
                <div className="img-responsive-wrapper">
                  <div
                    className={cx({ 'img-responsive': !data?.sizeNatural })}
                  >
                    <figure className="img-wrapper">
                      <BlockImage
                        image={data.image}
                        alt={data?.altText ?? ''}
                        aria-hidden={data?.altText ? undefined : 'true'}
                        loading="lazy"
                        sizes={IMAGE_SIZES[sizeImage] ?? IMAGE_SIZES.s}
                      />
                    </figure>
                  </div>
                </div>
              </Col>
            )}
            <div
              className={cx('text-col', {
                'col-12 px-0': !hasImage,
                [`${TEXT_COL[sizeImage] ?? TEXT_COL.s} px-4`]: hasImage,
                'ps-0': hasImage && data?.rightImage,
              })}
            >
              {inEditMode ? (
                <div
                  onClick={() => setSelectedField(FIELDS.content)}
                  onFocus={() => setSelectedField(FIELDS.content)}
                >
                  <TextEditorWidget
                    {...otherProps}
                    showToolbar={true}
                    data={data}
                    block={block}
                    fieldName={FIELDS.content}
                    selected={selected && selectedField === FIELDS.content}
                    onChangeBlock={(block, data) => onChange(data)}
                    placeholder={intl.formatMessage(messages.card_content)}
                    setSelected={setSelectedField}
                    focusPrevField={
                      titleHidden
                        ? undefined
                        : () => {
                            setSelectedField(FIELDS.title);
                          }
                    }
                  />
                </div>
              ) : (
                <TextBlockView data={{ value: content }} />
              )}
            </div>
          </Row>
        </CardBody>
      </Card>
    </div>
  );
};

Block.propTypes = {
  data: PropTypes.objectOf(PropTypes.any).isRequired,
  block: PropTypes.string,
  inEditMode: PropTypes.bool,
  onChange: PropTypes.func,
  selected: PropTypes.bool,
};

export default Block;
