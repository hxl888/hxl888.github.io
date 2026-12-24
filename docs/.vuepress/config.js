module.exports = {
    base: '/',
    title: '方寸',
    description: '方寸 · 可玩在此 · 经盘 · 片刻 · 音域',
    dest: 'dist',
    // VuePress 0.12: stop idle-prefetch of every page chunk (resume/blog) on first visit
    shouldPrefetch: () => false,
    head: [
        ['link', { rel: 'icon', href: '/favicon.png' }],
        ['meta', { name: 'theme-color', content: '#ebe8e2' }],
        // first paint: paper bg + kill VuePress chrome when custom home (.hh) is in SSR HTML
        // no Google Fonts — CN access hangs; system stacks only
        // :has(.hh) works without waiting for hh-page class (inline script often stripped in VP 0.12)
        ['style', {}, [
            'html,body{background:#ebe8e2;margin:0;-webkit-tap-highlight-color:rgba(0,0,0,0);touch-action:manipulation}',
            '*,*::before,*::after{-webkit-tap-highlight-color:rgba(0,0,0,0)}',
            'a,button,input,label,[role=button],.clickable{-webkit-tap-highlight-color:rgba(0,0,0,0)}',
            'a,a:link,a:visited,a:hover,a:focus,a:active,a:focus-visible{text-decoration:none!important}',
            ':focus:not(:focus-visible){outline:none}',
            '.content>.hh,.content>.hx{margin-top:0!important;padding-top:0!important}',
            'body:has(.hh) .navbar,body:has(.hh) .sidebar,body:has(.hh) .sidebar-button,body:has(.hh) .page-edit,body:has(.hh) .page-nav,',
            'body:has(.hx) .navbar,body:has(.hx) .sidebar,body:has(.hx) .sidebar-button,body:has(.hx) .page-edit,body:has(.hx) .page-nav{display:none!important}',
            'body:has(.hh) .page,body:has(.hx) .page{padding:0!important}',
            'body:has(.hh) .content,body:has(.hx) .content{max-width:none!important;padding:0!important;margin:0!important}'
        ].join('')],
        // backup class mark (src script survives VP 0.12 head; inline often dropped)
        ['script', { src: '/hh-boot.js' }]
    ],
    themeConfig: {
        activeHeaderLinks: true,
        search: true,
        searchMaxSuggestions: 10,
        nav: [
            {
                text: '主页',
                link: '/'
            },
            {
                text: '作品',
                items: [
                    { text: '紫微斗数', link: '/jingpan/' },
                    { text: '发泄片刻', link: '/pianke/' },
                    { text: '音域', link: '/yinyue/' }
                ]
            },
            {
                text: '简历',
                link: '/pages/resume/myself'
            }
        ],
        sidebar: false
    }
}
