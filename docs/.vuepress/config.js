module.exports = {
  base: '/vue-virtual-sortable/',
  lang: 'en-US',
  title: 'vue-virtual-sortable',
  description: 'A virtual scrolling list component that can be sorted by dragging',

  themeConfig: {
    repo: 'mfuu/vue-virtual-sortable',

    footer: {
      message: 'Released under the MIT License.',
      copyright: `Copyright © 2019-${new Date().getFullYear()} mfuu`,
    },

    nav: [
      {
        text: 'Guide',
        link: '/guide/start',
        activeMatch: '/guide/',
      },
      {
        text: 'Demo',
        link: '/demo/basic',
        activeMatch: '/demo/',
      },
    ],

    sidebar: {
      '/guide/': ['start', 'props', 'emits', 'methods'],
      '/demo/': [
        { title: 'Basic', path: '/demo/basic' },
        { title: 'Group', path: '/demo/group' },
        { title: 'Infinity', path: '/demo/infinity' },
        { title: 'Horizontal', path: '/demo/horizontal' },
        { title: 'Scrollto', path: '/demo/scrollto' },
        { title: 'Scroller', path: '/demo/scroller' },
        { title: 'Table', path: '/demo/table' },
        { title: 'Chatroom', path: '/demo/chatroom' },
      ],
    },
  },

  configureWebpack: {
    module: {
      rules: [
        {
          test: /\.ts|\.tsx$/,
          loader: 'babel-loader',
        },
      ],
    },
    resolve: {
      extensions: ['.ts', '.tsx'],
    },
  },
};
