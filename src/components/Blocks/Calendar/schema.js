import { defineMessages } from 'react-intl';

const messages = defineMessages({
  calendar: {
    id: 'calendar_block',
    defaultMessage: 'Calendario',
  },
  title: {
    id: 'calendar_title',
    defaultMessage: 'Titolo',
  },
  show_block_bg: {
    id: 'calendar_show_block_bg',
    defaultMessage: 'Mostra lo sfondo del blocco',
  },
  show_preview_img: {
    id: 'calendar_show_preview_img',
    defaultMessage: 'Mostra le immagini di anteprima',
  },
  content: {
    id: 'calendar_content',
    defaultMessage: 'Contenuto',
  },
  querystring: {
    id: 'calendar_querystring',
    defaultMessage: 'Criteri',
  },
  linkMore: {
    id: 'calendar_link_more',
    defaultMessage: 'Link ad altro',
  },
  linkTitle: {
    id: 'calendar_link_title',
    defaultMessage: 'Titolo del link',
  },
  linkHref: {
    id: 'calendar_link_href',
    defaultMessage: 'Link',
  },
});

export const CalendarSchema = ({ intl }) => ({
  title: intl.formatMessage(messages.calendar),
  fieldsets: [
    {
      id: 'default',
      title: 'Default',
      fields: ['title', 'show_block_bg', 'show_preview_img'],
    },
    {
      id: 'content',
      title: intl.formatMessage(messages.content),
      fields: ['querystring'],
    },
    {
      id: 'linkmore',
      title: intl.formatMessage(messages.linkMore),
      fields: ['linkTitle', 'linkHref'],
    },
  ],
  properties: {
    title: { title: intl.formatMessage(messages.title) },
    show_block_bg: {
      title: intl.formatMessage(messages.show_block_bg),
      type: 'boolean',
    },
    show_preview_img: {
      title: intl.formatMessage(messages.show_preview_img),
      type: 'boolean',
    },
    querystring: {
      title: intl.formatMessage(messages.querystring),
      widget: 'querystring',
    },
    linkTitle: { title: intl.formatMessage(messages.linkTitle) },
    linkHref: {
      title: intl.formatMessage(messages.linkHref),
      widget: 'object_browser',
      mode: 'link',
      selectedItemAttrs: ['Title', 'Description'],
      allowExternals: true,
    },
  },
  required: [],
});
