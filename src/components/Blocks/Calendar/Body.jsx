import React, { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { defineMessages, useIntl } from 'react-intl';
import useDeepCompareEffect from 'use-deep-compare-effect';
import cx from 'classnames';
import { Card, Col, Container, Row } from 'design-react-kit';
import { injectLazyLibs } from '@plone/volto/helpers/Loadable/Loadable';
import {
  CarouselWrapper,
  LinkMore,
  NextArrow,
  PrevArrow,
  SingleSlideWrapper,
  SliderContainer,
} from 'io-sanita-theme/components';
import { viewDate } from 'io-sanita-theme/helpers';
import { getCalendarResults } from 'io-sanita-theme/actions';
import Item from 'io-sanita-theme/components/Blocks/Calendar/Item';
import {
  buildCalendarQuery,
  dayToISO,
} from 'io-sanita-theme/components/Blocks/Calendar/utils';

import { ListingContainer } from 'io-sanita-theme/components/Blocks';

const messages = defineMessages({
  insert_filter: {
    id: 'calendar_insert_filter',
    defaultMessage:
      'Inserire un filtro dal menù laterale per visualizzare i relativi risultati',
  },
  calendar_no_results: {
    id: 'calendar_no_results',
    defaultMessage: 'Nessun evento disponibile al momento',
  },
});

const SLIDES_TO_SHOW = 4;

const Body = ({ data, block, inEditMode, path, reactSlick }) => {
  const intl = useIntl();
  const dispatch = useDispatch();
  const Slider = reactSlick.default;

  const [activeSlide, setActiveSlide] = useState(0);

  const days = useSelector(
    (state) => state.calendarSearch?.subrequests?.[block]?.items,
  );

  const query = useMemo(() => buildCalendarQuery(data), [data]);

  useDeepCompareEffect(() => {
    dispatch(getCalendarResults(path, query, block));
  }, [path, query, block, dispatch]);

  const monthName = useMemo(() => {
    const months = (days ?? [])
      .slice(activeSlide, activeSlide + SLIDES_TO_SHOW)
      .reduce((acc, day) => {
        const month = viewDate(intl.locale, dayToISO(day), 'MMMM');
        return acc.includes(month) ? acc : [...acc, month];
      }, []);
    return months
      .map((m) => m.charAt(0).toUpperCase() + m.slice(1))
      .join(' / ');
  }, [days, activeSlide, intl.locale]);

  const settings = {
    dots: true,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    speed: 500,
    slidesToShow: SLIDES_TO_SHOW,
    slidesToScroll: SLIDES_TO_SHOW,
    infinite: false,
    initialSlide: 0,
    lazyLoad: true,
    afterChange: (current) => setActiveSlide(current),
    responsive: [
      {
        breakpoint: 1025,
        settings: { slidesToShow: 3, slidesToScroll: 3 },
      },
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2, slidesToScroll: 2 },
      },
      {
        breakpoint: 600,
        settings: { dots: false, slidesToShow: 1, slidesToScroll: 1 },
      },
    ],
  };

  return (
    <div id={`outside-slider-${block}`}>
      <div
        className={cx('full-width', {
          'bg-primary-lightest py-3 py-md-5': data.show_block_bg,
        })}
      >
        <Container className="px-4">
          {data.title && (
            <Row className="template-header">
              <Col>
                <h2
                  className={cx('mb-4', { 'mt-5': !data.show_block_bg })}
                  id={`${block}-title`}
                >
                  {data.title}
                </h2>
              </Col>
            </Row>
          )}

          <SliderContainer className="px-4 px-md-0" id={'slider_' + block}>
            <Card className="card-bg rounded no-after">
              <div className="text-center calendar-header rounded-top p-2">
                <h3 className="m-0" aria-live="polite">
                  {monthName || <span>&nbsp;</span>}
                </h3>
              </div>
              <div className="calendar-body">
                {days?.length > 0 ? (
                  <CarouselWrapper>
                    <Slider {...settings}>
                      {days.map((day, index) => (
                        <SingleSlideWrapper
                          index={index}
                          key={day}
                          className="body"
                        >
                          <Item
                            data={data}
                            day={day}
                            query={query}
                            path={path}
                            block={block}
                            inEditMode={inEditMode}
                          />
                        </SingleSlideWrapper>
                      ))}
                    </Slider>
                  </CarouselWrapper>
                ) : (
                  <span className="no-results">
                    {intl.formatMessage(
                      inEditMode
                        ? messages.insert_filter
                        : messages.calendar_no_results,
                    )}
                  </span>
                )}
              </div>
            </Card>
          </SliderContainer>
          <div className="link-more-container mt-4">
            <LinkMore
              title={data.linkTitle}
              href={data.linkHref}
              className="my-4"
            />
          </div>
        </Container>
      </div>
    </div>
  );
};

export default injectLazyLibs(['reactSlick'])(Body);
