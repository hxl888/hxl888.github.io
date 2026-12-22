module.exports = {
    base: '/',
    title: '方寸',
    description: '方寸 · 可玩在此 · 经盘 · 片刻 · 音域',
    dest: 'dist',
    // VuePress 0.12: stop idle-prefetch of every page chunk (resume/blog) on first visit
    shouldPrefetch: () => false,
    head: [
        ['link', { rel: 'icon', href: '/favicon.png' }],
        ['meta', { name: 'theme-color', content: '#0b0b0a' }],
        // first paint: dark canvas before JS/CSS (avoids white flash)
        ['style', {}, 'html,body{background:#0b0b0a;margin:0}'],
        // latin display fonts only (CJK uses system); warm connections early
        ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
        ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
        ['link', {
            rel: 'dns-prefetch',
            href: 'https://fonts.gstatic.com'
        }]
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
