<template>
  <div class="hh" id="hx-home" :class="{ 'is-ready': ready }">
    <div class="hh-veil" aria-hidden="true">
      <span class="hh-veil__orb hh-veil__orb--a"></span>
      <span class="hh-veil__orb hh-veil__orb--b"></span>
      <span class="hh-veil__orb hh-veil__orb--c"></span>
      <span class="hh-veil__grain"></span>
    </div>

    <header class="hh-bar">
      <a class="hh-bar__mark" href="#top" @click.prevent="go('top')">方寸</a>
      <nav class="hh-bar__nav" aria-label="本页导航">
        <a class="hh-bar__resume" href="/pages/resume/myself.html" @click.prevent="goResume">简历</a>
      </nav>
    </header>

    <section class="hh-hero" id="top">
      <div class="hh-hero__copy">
        <p class="hh-hero__index">Studio / Online</p>
        <h1 class="hh-hero__title">
          可玩在此<br>
          收于方寸
        </h1>
        <p class="hh-hero__rule" aria-hidden="true"></p>
        <p class="hh-hero__lead">
          <span>{{ workNames }}</span><br>
          打开即用，不必多言。
        </p>
        <a class="hh-hero__cta" href="#works" @click.prevent="go('works')">
          <span>Browse Works</span>
          <span class="hh-hero__cta-line" aria-hidden="true"></span>
        </a>
      </div>

      <div
        class="hh-hero__stage"
        aria-hidden="true"
        @mousemove="onStageMove"
        @mouseleave="onStageLeave"
      >
        <div class="hh-hero__stage-inner" :style="stageStyle">
          <span class="hh-hero__fang">方</span>
          <span class="hh-hero__cun">寸</span>
          <div class="hh-hero__frame">
            <span></span><span></span><span></span><span></span>
          </div>
          <p class="hh-hero__year">{{ year }}</p>
        </div>
      </div>
    </section>

    <section class="hh-today hh-reveal" id="today" aria-label="今日">
      <div class="hh-today__inner">
        <p class="hh-today__label">Today</p>
        <p class="hh-today__main">
          <span class="hh-today__solar">{{ today.solar }}</span>
          <span class="hh-today__dot" aria-hidden="true">·</span>
          <span>{{ today.weekday }}</span>
          <span v-if="today.lunar" class="hh-today__dot" aria-hidden="true">·</span>
          <span v-if="today.lunar" class="hh-today__lunar">{{ today.lunar }}</span>
        </p>
        <p v-if="today.quote" class="hh-today__quote">{{ today.quote }}</p>
      </div>
    </section>

    <section class="hh-works" id="works" aria-label="作品">
      <div class="hh-works__head hh-reveal">
        <p class="hh-works__label">Selected Works</p>
        <p class="hh-works__count">{{ workCount }}</p>
      </div>

      <a
        v-for="(w, i) in works"
        :key="w.href"
        class="hh-band hh-reveal"
        :class="'hh-band--' + w.tone"
        :href="w.href"
        :style="{ '--i': i }"
      >
        <div class="hh-band__wash" aria-hidden="true"></div>
        <span class="hh-band__ghost" aria-hidden="true">{{ pad(i + 1) }}</span>
        <div class="hh-band__inner">
          <div class="hh-band__meta">
            <span class="hh-band__num">{{ pad(i + 1) }}</span>
            <span class="hh-band__slash" aria-hidden="true">/</span>
            <span class="hh-band__tag">{{ w.tag }}</span>
          </div>
          <div class="hh-band__body">
            <div class="hh-band__copy">
              <h2 class="hh-band__name">{{ w.name }}</h2>
              <p class="hh-band__en">{{ w.en }}</p>
              <p class="hh-band__desc">{{ w.desc }}</p>
            </div>
            <div class="hh-band__cta">
              <span class="hh-band__go">Enter</span>
              <span class="hh-band__arrow" aria-hidden="true">↗</span>
            </div>
          </div>
        </div>
      </a>
    </section>

    <footer class="hh-foot">
      <span>© {{ year }} 方寸</span>
      <a href="mailto:2653586693@qq.com">2653586693@qq.com</a>
      <a href="#top" @click.prevent="go('top')">Top</a>
    </footer>
  </div>
</template>

<script>
/* 1900–2100 农历编码（年 16bit：闰月 + 月大小），首页日历细带自用 */
var LUNAR_INFO = [
  0x04bd8, 0x04ae0, 0x0a570, 0x054d5, 0x0d260, 0x0d950, 0x16554, 0x056a0, 0x09ad0, 0x055d2,
  0x04ae0, 0x0a5b6, 0x0a4d0, 0x0d250, 0x1d255, 0x0b540, 0x0d6a0, 0x0ada2, 0x095b0, 0x14977,
  0x04970, 0x0a4b0, 0x0b4b5, 0x06a50, 0x06d40, 0x1ab54, 0x02b60, 0x09570, 0x052f2, 0x04970,
  0x06566, 0x0d4a0, 0x0ea50, 0x06e95, 0x05ad0, 0x02b60, 0x186e3, 0x092e0, 0x1c8d7, 0x0c950,
  0x0d4a0, 0x1d8a6, 0x0b550, 0x056a0, 0x1a5b4, 0x025d0, 0x092d0, 0x0d2b2, 0x0a950, 0x0b557,
  0x06ca0, 0x0b550, 0x15355, 0x04da0, 0x0a5d0, 0x14573, 0x052d0, 0x0a9a8, 0x0e950, 0x06aa0,
  0x0aea6, 0x0ab50, 0x04b60, 0x0aae4, 0x0a570, 0x05260, 0x0f263, 0x0d950, 0x05b57, 0x056a0,
  0x096d0, 0x04dd5, 0x04ad0, 0x0a4d0, 0x0d4d4, 0x0d250, 0x0d558, 0x0b540, 0x0b5a0, 0x195a6,
  0x095b0, 0x049b0, 0x0a974, 0x0a4b0, 0x0b27a, 0x06a50, 0x06d40, 0x0af46, 0x0ab60, 0x09570,
  0x04af5, 0x04970, 0x064b0, 0x074a3, 0x0ea50, 0x06b58, 0x055c0, 0x0ab60, 0x096d5, 0x092e0,
  0x0c960, 0x0d954, 0x0d4a0, 0x0da50, 0x07552, 0x056a0, 0x0abb7, 0x025d0, 0x092d0, 0x0cab5,
  0x0a950, 0x0b4a0, 0x0baa4, 0x0ad50, 0x055d9, 0x04ba0, 0x0a5b0, 0x15176, 0x052b0, 0x0a930,
  0x07954, 0x06aa0, 0x0ad50, 0x05b52, 0x04b60, 0x0a6e6, 0x0a4e0, 0x0d260, 0x0ea65, 0x0d530,
  0x05aa0, 0x076a3, 0x096d0, 0x04bd7, 0x04ad0, 0x0a4d0, 0x1d0b6, 0x0d250, 0x0d520, 0x0dd45,
  0x0b5a0, 0x056d0, 0x055b2, 0x049b0, 0x0a577, 0x0a4b0, 0x0aa50, 0x1b255, 0x06d20, 0x0ada0,
  0x14b63, 0x09370, 0x049f8, 0x04970, 0x064b0, 0x168a6, 0x0ea50, 0x06b20, 0x1a6c4, 0x0aae0,
  0x0a2e0, 0x0d2e3, 0x0c960, 0x0d557, 0x0d4a0, 0x0da50, 0x05d55, 0x056a0, 0x0a6d0, 0x055d4,
  0x052d0, 0x0a9b8, 0x0a950, 0x0b4a0, 0x0b6a6, 0x0ad50, 0x055a0, 0x0aba4, 0x0a5b0, 0x052b0,
  0x0b273, 0x06930, 0x07337, 0x06aa0, 0x0ad50, 0x14b55, 0x04b60, 0x0a570, 0x054e4, 0x0d160,
  0x0e968, 0x0d520, 0x0daa0, 0x16aa6, 0x056d0, 0x04ae0, 0x0a9d4, 0x0a2d0, 0x0d150, 0x0f252,
  0x0d520
]
var GAN = '甲乙丙丁戊己庚辛壬癸'
var ZHI = '子丑寅卯辰巳午未申酉戌亥'
var LUNAR_MONTHS = ['正', '二', '三', '四', '五', '六', '七', '八', '九', '十', '冬', '腊']
var LUNAR_DAYS = [
  '初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十',
  '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十',
  '廿一', '廿二', '廿三', '廿四', '廿五', '廿六', '廿七', '廿八', '廿九', '三十'
]
var WEEKDAYS = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
/* 六十甲子日签：按日干支轮换，每天一句；克制文案，不作吉凶断语 */
var DAY_QUOTES = [
  '起于微明，方寸可安。',
  '慢半步，事自齐。',
  '火初生，宜温不宜烈。',
  '木气柔，留白也是进。',
  '土厚处，把一件事做完。',
  '静里有声，听完再动。',
  '锋芒在，收束更见力。',
  '金气敛，少言多成。',
  '水长流，不争朝夕。',
  '收口之日，整理比扩张好。',
  '开新不必喧，落笔即可。',
  '藏锋一寸，后劲自来。',
  '暖意初回，从近处着手。',
  '细处见工，勿赶进度。',
  '稳中求进，根基先实。',
  '柔能绕物，硬折易断。',
  '裁断清楚，一日一事。',
  '精简再精简，气自顺。',
  '水流过午，留一口气。',
  '末位宜守，复盘胜过开局。',
  '伸展有度，勿拉满弦。',
  '收敛成锋，点到即可。',
  '热而有界，做事留余温。',
  '灯火将尽，仍可照案。',
  '夜深土静，适合收尾。',
  '厚积之日，别急着示人。',
  '木遇金，修剪比猛长好。',
  '火就燥，慢火出味。',
  '水得土，岸在，心也在。',
  '金生水，锋尽处见柔。',
  '土生金，沉淀后再开口。',
  '一念起，先记下来。',
  '行有余力，回看昨天。',
  '疏处可进，密处宜停。',
  '潮来潮去，只守岸边灯。',
  '雨后土润，宜种不宜拔。',
  '风过留痕，轻也可记。',
  '日中则昃，留半寸给明天。',
  '月满则亏，收一成更好。',
  '空杯可承，满则溢。',
  '近路未必快，远路未必迟。',
  '把桌面清干净，心也清一点。',
  '不问远方，先安眼前。',
  '可玩之物，打开即用。',
  '不必多言，做成一件。',
  '声小一点，听得见自己。',
  '弦松则哑，弦紧则断。',
  '一息尚在，便可再起。',
  '方寸不大，够放今日。',
  '外忙内静，内外都过得去。',
  '旧物重温，新意自来。',
  '少做加法，多做减法。',
  '先完成，再完美。',
  '留白不是空，是呼吸。',
  '今日一事，胜过明日十愿。',
  '收得好，才开得开。',
  '慢不是停，是走得稳。',
  '光落案上，人亦可安。',
  '夜色渐浓，把心放回身上。',
  '日尽处，仍有一息可燃。'
]

function leapMonth (y) {
  return LUNAR_INFO[y - 1900] & 0xf
}
function leapDays (y) {
  if (!leapMonth(y)) return 0
  return (LUNAR_INFO[y - 1900] & 0x10000) ? 30 : 29
}
function monthDays (y, m) {
  return (LUNAR_INFO[y - 1900] & (0x10000 >> m)) ? 30 : 29
}
function yearDays (y) {
  var sum = 348
  for (var i = 0x8000; i > 0x8; i >>= 1) {
    sum += (LUNAR_INFO[y - 1900] & i) ? 1 : 0
  }
  return sum + leapDays(y)
}
function dayPillarIndex (date) {
  var offset = Math.floor((Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) -
    Date.UTC(1900, 0, 31)) / 86400000)
  return ((offset + 40) % 60 + 60) % 60
}
function quoteForDate (date) {
  return DAY_QUOTES[dayPillarIndex(date)] || ''
}
function todayLunarLine (date) {
  var y = date.getFullYear()
  if (y < 1900 || y > 2100) return ''
  var offset = Math.floor((Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) -
    Date.UTC(1900, 0, 31)) / 86400000)
  var dayCyl = offset + 40
  var i
  var temp = 0
  for (i = 1900; i < 2101 && offset > 0; i++) {
    temp = yearDays(i)
    offset -= temp
  }
  if (offset < 0) {
    offset += temp
    i--
  }
  var year = i
  var leap = leapMonth(year)
  var isLeap = false
  var m
  for (m = 1; m < 13 && offset > 0; m++) {
    if (leap > 0 && m === leap + 1 && !isLeap) {
      --m
      isLeap = true
      temp = leapDays(year)
    } else {
      temp = monthDays(year, m)
    }
    if (isLeap && m === leap + 1) isLeap = false
    offset -= temp
  }
  if (offset === 0 && leap > 0 && m === leap + 1) {
    if (isLeap) {
      isLeap = false
    } else {
      isLeap = true
      --m
    }
  }
  if (offset < 0) {
    offset += temp
    --m
  }
  var day = offset + 1
  var monthLabel = (isLeap ? '闰' : '') + LUNAR_MONTHS[m - 1] + '月'
  var dayLabel = LUNAR_DAYS[day - 1] || String(day)
  var ganZhi = GAN[dayCyl % 10] + ZHI[dayCyl % 12]
  return monthLabel + dayLabel + ' · ' + ganZhi + '日'
}

export default {
  name: 'HxHome',
  data () {
    return {
      year: new Date().getFullYear(),
      ready: false,
      stageX: 0,
      stageY: 0,
      works: [
        {
          name: '紫微斗数',
          short: '经盘',
          en: 'Jingpan · Almanac Lab',
          tag: '术数',
          tone: 'ink',
          href: '/jingpan/',
          desc: '古籍对照排盘。斗数、罗盘、老黄历、纳音与六壬 —— 只取底本，不编白话断语。'
        },
        {
          name: '发泄片刻',
          short: '片刻',
          en: 'Pianke · Breath Room',
          tag: '减压',
          tone: 'ember',
          href: '/pianke/',
          desc: '声景混音、呼吸灯、指尖发泄。留一页空白，喘口气再继续。'
        },
        {
          name: '音域',
          short: '音域',
          en: 'Yinyue · Instruments',
          tag: '乐器',
          tone: 'moss',
          href: '/yinyue/',
          desc: '浏览器里的乐器工作室。钢琴、鼓组、吉他、贝斯、小提琴，采样即弹。'
        }
      ],
      _io: null
    }
  },
  computed: {
    workNames () {
      return this.works.map(w => w.short).join(' · ')
    },
    workCount () {
      return this.pad(this.works.length)
    },
    stageStyle () {
      return {
        transform: 'translate3d(' + this.stageX + 'px,' + this.stageY + 'px,0)'
      }
    },
    today () {
      var d = new Date()
      return {
        solar: d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日',
        weekday: WEEKDAYS[d.getDay()],
        lunar: todayLunarLine(d),
        quote: quoteForDate(d)
      }
    }
  },
  mounted () {
    document.documentElement.classList.add('hh-page')
    requestAnimationFrame(() => {
      this.ready = true
      this.loadFontsIdle()
    })
    this.bindReveal()
    if (location.hash) {
      this.$nextTick(() => this.go(location.hash.replace('#', ''), false))
    }
  },
  beforeDestroy () {
    document.documentElement.classList.remove('hh-page')
    if (this._io) {
      this._io.disconnect()
      this._io = null
    }
  },
  methods: {
    pad (n) {
      return n < 10 ? '0' + n : String(n)
    },
    loadFontsIdle () {
      // Skip remote fonts on Save-Data / 2G — system stack is already set
      try {
        if (navigator.connection) {
          if (navigator.connection.saveData) return
          const ect = navigator.connection.effectiveType
          if (ect === 'slow-2g' || ect === '2g') return
        }
      } catch (e) {}
      const run = () => this.injectLatinFonts()
      if (typeof requestIdleCallback === 'function') {
        requestIdleCallback(run, { timeout: 1800 })
      } else {
        setTimeout(run, 80)
      }
    },
    injectLatinFonts () {
      if (document.getElementById('hx-fonts')) return
      // Latin only — no Noto Serif SC (CJK webfont is the main load killer)
      const link = document.createElement('link')
      link.id = 'hx-fonts'
      link.rel = 'stylesheet'
      link.href = 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400&family=Manrope:wght@400;600&display=swap'
      link.media = 'print'
      link.onload = function () { this.media = 'all' }
      document.head.appendChild(link)
    },
    go (id, push) {
      const el = document.getElementById(id === 'top' ? 'top' : id)
      if (!el) return
      const top = el.getBoundingClientRect().top + window.pageYOffset - 56
      window.scrollTo({ top, behavior: 'smooth' })
      if (push !== false) {
        history.replaceState(null, '', id === 'top' ? '#' : '#' + id)
      }
    },
    goResume () {
      // 站内 SPA 跳转到简历页；href 作无 JS 兜底
      var path = '/pages/resume/myself.html'
      if (this.$router) {
        this.$router.push(path).catch(function () {})
      } else {
        location.assign(path)
      }
    },
    onStageMove (e) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const rect = e.currentTarget.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      this.stageX = x * 14
      this.stageY = y * 10
    },
    onStageLeave () {
      this.stageX = 0
      this.stageY = 0
    },
    bindReveal () {
      const nodes = this.$el.querySelectorAll('.hh-reveal')
      if (!('IntersectionObserver' in window)) {
        nodes.forEach(n => n.classList.add('is-in'))
        return
      }
      this._io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            this._io.unobserve(entry.target)
          }
        })
      }, { threshold: 0.16, rootMargin: '0px 0px -6% 0px' })
      nodes.forEach((n, i) => {
        n.style.setProperty('--reveal-i', String(i))
        this._io.observe(n)
      })
    }
  }
}
</script>

<style>
html.hh-page,
html.hh-page body {
  background: #0b0b0a !important;
  scroll-behavior: smooth;
}

html.hh-page .sidebar,
html.hh-page .sidebar-button,
html.hh-page .page-edit,
html.hh-page .page-nav,
html.hh-page .home .hero,
html.hh-page .home .features,
html.hh-page .home .footer,
html.hh-page .navbar {
  display: none !important;
}

html.hh-page .page {
  padding-left: 0 !important;
}

html.hh-page .content:not(.custom),
html.hh-page .content {
  max-width: none !important;
  padding: 0 !important;
  margin: 0 !important;
}

html.hh-page .content > :first-child {
  margin-top: 0 !important;
}

.hh {
  --bone: #efece4;
  --bone-dim: #a8a49a;
  --mute: #6e6a62;
  --line: rgba(239, 236, 228, 0.12);
  --bronze: #c4a574;
  --canvas: #0b0b0a;
  /* display titles: ivory metal (lighter kin of 「寸」 gold) */
  --metal-hi: #faf7f0;
  --metal-mid: #e4dcc8;
  --metal-lo: #b9ae96;
  --metal-warm: #d4c4a4;
  /* CJK from system (instant); Manrope / JetBrains swap in after idle */
  --font-display: "Songti SC", "STSong", "SimSun", "Noto Serif CJK SC", "Source Han Serif SC", serif;
  --font-sans: "Manrope", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace;

  position: relative;
  width: 100%;
  margin: 0;
  min-height: 100vh;
  color: var(--bone);
  font-family: var(--font-sans);
  background: var(--canvas);
  overflow-x: hidden;
}

/* kill VuePress theme bleed on home */
html.hh-page .content h1,
html.hh-page .content h2,
html.hh-page .content h3,
html.hh-page .content p,
html.hh-page .content a {
  border: none !important;
  border-bottom: none !important;
  text-decoration: none !important;
}

/* foil titles keep gradient; everything else stays transparent bg */
html.hh-page .content h1:not(.hh-hero__title),
html.hh-page .content h2:not(.hh-band__name),
html.hh-page .content h3,
html.hh-page .content p,
html.hh-page .content a {
  background: transparent !important;
}

html.hh-page .content .hh a {
  color: inherit !important;
  text-decoration: none !important;
  border: none !important;
  border-bottom: none !important;
}

.hh a {
  color: inherit;
  text-decoration: none;
  border-bottom: none;
}

.hh-hero__title,
.hh-band__name {
  border: none !important;
  border-bottom: none !important;
  text-decoration: none !important;
  box-shadow: none !important;
}

.hh-veil {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  background: linear-gradient(180deg, #0b0b0a 0%, #10100e 50%, #0b0b0a 100%);
}

.hh-veil__orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(12px);
  /* start after paint — avoids competing with first content */
  animation: none;
  opacity: 0.85;
}

.hh.is-ready .hh-veil__orb {
  animation: hh-drift 18s ease-in-out infinite alternate;
}

.hh-veil__orb--a {
  width: min(58vw, 640px);
  height: min(58vw, 640px);
  top: -16%;
  right: -8%;
  background: radial-gradient(circle, rgba(196, 165, 116, 0.22), transparent 68%);
}

.hh-veil__orb--b {
  width: min(42vw, 460px);
  height: min(42vw, 460px);
  left: -12%;
  top: 42%;
  background: radial-gradient(circle, rgba(70, 100, 120, 0.16), transparent 70%);
  animation-delay: -6s;
}

.hh-veil__orb--c {
  width: min(36vw, 380px);
  height: min(36vw, 380px);
  right: 10%;
  bottom: 8%;
  background: radial-gradient(circle, rgba(80, 120, 100, 0.12), transparent 70%);
  animation-delay: -11s;
}

.hh-veil__grain {
  position: absolute;
  inset: 0;
  opacity: 0.28;
  mix-blend-mode: soft-light;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E");
}

@keyframes hh-drift {
  from { transform: translate3d(0, 0, 0) scale(1); }
  to { transform: translate3d(-2%, 3%, 0) scale(1.06); }
}

.hh > *:not(.hh-veil) {
  position: relative;
  z-index: 1;
}

/* —— bar —— */
.hh-bar {
  position: sticky;
  top: 0;
  z-index: 30;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px clamp(20px, 4vw, 56px) 12px;
  background: linear-gradient(180deg, rgba(11, 11, 10, 0.92), rgba(11, 11, 10, 0.55) 70%, transparent);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  opacity: 0;
  transform: translateY(-8px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}

.hh.is-ready .hh-bar {
  opacity: 1;
  transform: none;
}

.hh-bar__mark {
  font-family: var(--font-display);
  font-size: 22px;
  letter-spacing: 0.28em;
  color: var(--bone) !important;
}

.hh-bar__nav {
  display: flex;
  gap: 28px;
  font-family: var(--font-sans);
  font-size: 13px;
  letter-spacing: 0.12em;
}

.hh-bar__nav a {
  color: var(--bone-dim) !important;
  transition: color 0.2s;
}

.hh-bar__nav a:hover {
  color: var(--bone) !important;
}

.hh-bar__resume {
  color: var(--bronze) !important;
  border-bottom: none !important;
}

/* —— hero: left copy | right monument (matches design) —— */
.hh-hero,
html.hh-page .content .hh-hero {
  display: grid !important;
  grid-template-columns: minmax(0, 1.05fr) minmax(240px, 0.9fr);
  align-items: center;
  gap: clamp(20px, 3vw, 40px);
  max-width: 1400px;
  margin: 0 auto;
  /* content-sized: no 72vh min-height — that left empty bands above/below */
  min-height: 0;
  padding: 8px clamp(20px, 4vw, 56px) 20px;
}

.hh-hero__copy {
  position: relative;
  z-index: 2;
  max-width: 34em;
}

.hh-hero__index,
.hh-hero__title,
.hh-hero__rule,
.hh-hero__lead,
.hh-hero__cta,
.hh-hero__stage {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 0.85s cubic-bezier(0.22, 1, 0.36, 1), transform 0.85s cubic-bezier(0.22, 1, 0.36, 1);
}

.hh.is-ready .hh-hero__index { transition-delay: 0.05s; opacity: 1; transform: none; }
.hh.is-ready .hh-hero__title { transition-delay: 0.12s; opacity: 1; transform: none; }
.hh.is-ready .hh-hero__rule { transition-delay: 0.2s; opacity: 1; transform: none; }
.hh.is-ready .hh-hero__lead { transition-delay: 0.26s; opacity: 1; transform: none; }
.hh.is-ready .hh-hero__cta { transition-delay: 0.32s; opacity: 1; transform: none; }
.hh.is-ready .hh-hero__stage { transition-delay: 0.16s; opacity: 1; transform: none; }

.hh-hero__index {
  margin: 0 0 14px;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--mute);
}

.hh-hero__title,
html.hh-page .content .hh-hero__title {
  margin: 0;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(32px, 4.8vw, 64px);
  line-height: 1.14;
  letter-spacing: 0.06em;
  color: #e8d9b8;
  background-color: transparent !important;
  background-image: linear-gradient(
    165deg,
    #fff6e4 0%,
    #e8d4a8 42%,
    #c4a574 78%,
    #9a7f55 100%
  ) !important;
  -webkit-background-clip: text !important;
  background-clip: text !important;
  -webkit-text-fill-color: transparent;
}

.hh-hero__rule {
  width: 64px;
  height: 1px;
  margin: 16px 0 0;
  background: linear-gradient(90deg, var(--bronze), transparent);
}

.hh-hero__lead {
  margin: 14px 0 0;
  max-width: 22em;
  font-size: 15px;
  line-height: 1.75;
  color: var(--bone-dim);
}

.hh-hero__cta {
  display: inline-flex;
  align-items: center;
  gap: 16px;
  margin-top: 22px;
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--bone) !important;
}

.hh-hero__cta-line {
  display: block;
  width: 56px;
  height: 1px;
  background: var(--bone);
  transform-origin: left;
  transition: width 0.4s ease;
}

.hh-hero__cta:hover .hh-hero__cta-line {
  width: 96px;
}

.hh-hero__stage {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: min(420px, 38vw);
  margin-left: auto;
  justify-self: end;
  pointer-events: auto;
}

.hh-hero__stage-inner {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 0.92;
  display: grid;
  place-items: center;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
  /* shadow on wrapper — filter on clipped text breaks into solid slabs */
  filter: drop-shadow(0 8px 28px rgba(0, 0, 0, 0.35));
}

.hh-hero__stage-inner::before {
  content: "";
  position: absolute;
  inset: 6% 4%;
  background: radial-gradient(circle at 55% 42%, rgba(196, 165, 116, 0.34), transparent 64%);
  filter: blur(2px);
  pointer-events: none;
  animation: hh-glow 8s ease-in-out infinite alternate;
}

.hh-hero__fang {
  position: absolute;
  top: 15%;
  left: 16%;
  z-index: 2;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(24px, 2.8vw, 36px);
  color: var(--bronze);
  letter-spacing: 0.08em;
  animation: hh-soft 7s ease-in-out infinite alternate;
}

.hh-hero__cun {
  position: relative;
  z-index: 2;
  margin: 0;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(96px, 12vw, 168px);
  line-height: 0.9;
  letter-spacing: 0.02em;
  color: #e4d3b0;
  background-color: transparent;
  background-image: linear-gradient(180deg, var(--metal-hi) 0%, #d0b98a 42%, #8a7a5e 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  user-select: none;
  animation: hh-breathe 8s ease-in-out infinite alternate;
}

@supports not ((-webkit-background-clip: text) or (background-clip: text)) {
  .hh-hero__cun {
    color: #d8c4a0;
    -webkit-text-fill-color: #d8c4a0;
    background: none;
  }
}

.hh-hero__frame {
  position: absolute;
  inset: 7% 9%;
  z-index: 3;
  border: 1px solid rgba(239, 236, 228, 0.12);
  pointer-events: none;
  animation: hh-frame 10s ease-in-out infinite alternate;
}

.hh-hero__frame span {
  position: absolute;
  width: 18px;
  height: 18px;
  border-color: rgba(196, 165, 116, 0.9);
  border-style: solid;
}

.hh-hero__frame span:nth-child(1) { top: -1px; left: -1px; border-width: 1px 0 0 1px; }
.hh-hero__frame span:nth-child(2) { top: -1px; right: -1px; border-width: 1px 1px 0 0; }
.hh-hero__frame span:nth-child(3) { bottom: -1px; left: -1px; border-width: 0 0 1px 1px; }
.hh-hero__frame span:nth-child(4) { bottom: -1px; right: -1px; border-width: 0 1px 1px 0; }

.hh-hero__year {
  position: absolute;
  right: 13%;
  bottom: 13%;
  z-index: 2;
  margin: 0;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.2em;
  color: var(--mute);
}

@media (max-width: 720px) {
  .hh-hero {
    grid-template-columns: 1fr;
    min-height: 0;
    gap: 16px;
    padding: 4px clamp(20px, 4vw, 56px) 16px;
  }

  .hh-hero__copy {
    max-width: none;
  }

  .hh-hero__stage {
    max-width: 280px;
    margin: 0 auto;
    justify-self: center;
  }
}

@keyframes hh-breathe {
  from { filter: brightness(1); transform: translateY(0); }
  to { filter: brightness(1.08); transform: translateY(-8px); }
}

@keyframes hh-soft {
  from { opacity: 0.7; transform: translateY(0); }
  to { opacity: 1; transform: translateY(-4px); }
}

@keyframes hh-frame {
  from { opacity: 0.65; }
  to { opacity: 1; }
}

@keyframes hh-glow {
  from { opacity: 0.75; transform: scale(1); }
  to { opacity: 1; transform: scale(1.06); }
}

/* —— reveal —— */
.hh-reveal {
  opacity: 0;
  transform: translateY(28px);
  transition:
    opacity 0.85s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.85s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: calc(var(--reveal-i, 0) * 0.05s);
}

.hh-reveal.is-in {
  opacity: 1;
  transform: none;
}

/* —— today strip: between hero & works —— */
.hh-today {
  border-top: 1px solid var(--line);
}

.hh-today__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px 18px;
  max-width: 1400px;
  margin: 0 auto;
  padding: 12px clamp(20px, 4vw, 56px) 14px;
}

.hh-today__label {
  margin: 0;
  flex-shrink: 0;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--mute);
}

.hh-today__main {
  margin: 0;
  flex: 1 1 auto;
  min-width: 0;
  font-size: 13px;
  line-height: 1.5;
  letter-spacing: 0.04em;
  color: var(--bone-dim);
}

.hh-today__solar {
  font-family: var(--font-display);
  letter-spacing: 0.06em;
  color: var(--bone);
}

.hh-today__lunar {
  color: var(--bronze);
}

.hh-today__dot {
  margin: 0 0.35em;
  color: var(--mute);
  opacity: 0.7;
}

.hh-today__quote {
  flex: 1 1 100%;
  margin: 4px 0 0;
  font-family: var(--font-display);
  font-size: 14px;
  line-height: 1.65;
  letter-spacing: 0.08em;
  color: var(--bone-dim);
}

/* —— works: full-bleed bands, no dead right void —— */
.hh-works {
  border-top: 1px solid var(--line);
}

.hh-works__head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  max-width: 1400px;
  margin: 0 auto;
  padding: 22px clamp(20px, 4vw, 56px) 18px;
}

.hh-works__label,
.hh-works__count {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--mute);
}

.hh-band {
  display: block;
  position: relative;
  overflow: hidden;
  border-top: 1px solid var(--line);
  content-visibility: auto;
  contain-intrinsic-size: auto 240px;
}

.hh-band__wash {
  position: absolute;
  inset: 0;
  opacity: 0.85;
  transition: opacity 0.45s ease, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
}

.hh-band--ink .hh-band__wash {
  background:
    radial-gradient(55% 120% at 88% 45%, rgba(90, 120, 150, 0.42), transparent 62%),
    linear-gradient(105deg, transparent 42%, rgba(90, 120, 150, 0.08) 100%);
}

.hh-band--ember .hh-band__wash {
  background:
    radial-gradient(55% 120% at 88% 45%, rgba(180, 100, 60, 0.38), transparent 62%),
    linear-gradient(105deg, transparent 42%, rgba(180, 100, 60, 0.08) 100%);
}

.hh-band--moss .hh-band__wash {
  background:
    radial-gradient(55% 120% at 88% 45%, rgba(70, 130, 100, 0.4), transparent 62%),
    linear-gradient(105deg, transparent 42%, rgba(70, 130, 100, 0.08) 100%);
}

.hh-band__ghost {
  position: absolute;
  right: clamp(8px, 2vw, 40px);
  top: 50%;
  transform: translateY(-50%);
  z-index: 0;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(120px, 22vw, 280px);
  line-height: 0.8;
  letter-spacing: -0.04em;
  color: rgba(239, 236, 228, 0.045);
  pointer-events: none;
  user-select: none;
  transition: color 0.45s ease, transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.hh-band::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 2px;
  opacity: 0.55;
  transition: opacity 0.3s, width 0.35s;
  z-index: 2;
}

.hh-band--ink::before { background: #5a7896; }
.hh-band--ember::before { background: #b46a3c; }
.hh-band--moss::before { background: #4a8a68; }

.hh-band:hover .hh-band__wash {
  opacity: 1;
  transform: scale(1.03);
}

.hh-band:hover .hh-band__ghost {
  color: rgba(239, 236, 228, 0.08);
  transform: translateY(-52%) translateX(-6px);
}

.hh-band:hover::before {
  opacity: 1;
  width: 3px;
}

.hh-band__inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 18px;
  max-width: 1400px;
  margin: 0 auto;
  padding: clamp(28px, 4.5vh, 48px) clamp(20px, 4vw, 56px);
}

.hh-band__meta {
  display: flex;
  align-items: baseline;
  gap: 10px;
}

.hh-band__num {
  font-family: var(--font-display);
  font-size: 22px;
  line-height: 1;
  color: var(--bone-dim);
  transition: color 0.3s;
}

.hh-band:hover .hh-band__num {
  color: var(--bone);
}

.hh-band__slash {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--mute);
  opacity: 0.7;
}

.hh-band__tag {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.18em;
  color: var(--mute);
}

.hh-band__body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-areas: "copy cta";
  align-items: end;
  column-gap: clamp(20px, 3.5vw, 48px);
}

.hh-band__copy {
  grid-area: copy;
  min-width: 0;
  max-width: 40em;
}

.hh-band__name,
html.hh-page .content .hh-band__name {
  margin: 0;
  font-family: var(--font-display);
  font-weight: 500;
  font-size: clamp(40px, 6vw, 80px);
  line-height: 1;
  letter-spacing: 0.02em;
  color: #e8e0d0;
  background-color: transparent !important;
  background-image: linear-gradient(
    165deg,
    #fff8ec 0%,
    #e8dcc4 45%,
    #c4b49a 100%
  ) !important;
  -webkit-background-clip: text !important;
  background-clip: text !important;
  -webkit-text-fill-color: transparent;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), letter-spacing 0.45s ease;
}

.hh-band:hover .hh-band__name {
  transform: translateX(8px);
  letter-spacing: 0.04em;
}

/* per-band tint — readable glyphs, not flat slabs */
.hh-band--ink .hh-band__name,
html.hh-page .content .hh-band--ink .hh-band__name {
  color: #c8d4e4;
  background-image: linear-gradient(
    165deg,
    #f2f6fa 0%,
    #b8c8dc 48%,
    #6a849e 100%
  ) !important;
}

.hh-band--ember .hh-band__name,
html.hh-page .content .hh-band--ember .hh-band__name {
  color: #e8c8b0;
  background-image: linear-gradient(
    165deg,
    #fff0e4 0%,
    #e0b090 48%,
    #b46a3c 100%
  ) !important;
}

.hh-band--moss .hh-band__name,
html.hh-page .content .hh-band--moss .hh-band__name {
  color: #c8dcc8;
  background-image: linear-gradient(
    165deg,
    #eef6ee 0%,
    #a8c8b0 48%,
    #4a8a68 100%
  ) !important;
}

@supports not ((-webkit-background-clip: text) or (background-clip: text)) {
  .hh-hero__title,
  html.hh-page .content .hh-hero__title {
    color: #e8d9b8;
    -webkit-text-fill-color: #e8d9b8;
    background: none !important;
  }
  .hh-band__name,
  html.hh-page .content .hh-band__name {
    color: #e8e0d0;
    -webkit-text-fill-color: #e8e0d0;
    background: none !important;
  }
  .hh-band--ink .hh-band__name { color: #b8c8dc; -webkit-text-fill-color: #b8c8dc; }
  .hh-band--ember .hh-band__name { color: #e0b090; -webkit-text-fill-color: #e0b090; }
  .hh-band--moss .hh-band__name { color: #a8c8b0; -webkit-text-fill-color: #a8c8b0; }
}

.hh-band__en {
  margin: 12px 0 0;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--mute);
}

.hh-band__desc {
  margin: 14px 0 0;
  font-size: 14px;
  line-height: 1.75;
  color: var(--bone-dim);
}

.hh-band__cta {
  grid-area: cta;
  display: inline-flex;
  align-items: center;
  align-self: end;
  gap: 10px;
  flex-shrink: 0;
  margin-bottom: 2px;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--bone-dim);
  transition: color 0.3s;
}

.hh-band:hover .hh-band__cta {
  color: var(--bone);
}

.hh-band__arrow {
  font-size: 16px;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.hh-band:hover .hh-band__arrow {
  transform: translate(4px, -4px);
}

@media (min-width: 900px) {
  .hh-band__inner {
    gap: 22px;
    padding: clamp(32px, 5vh, 56px) clamp(20px, 4vw, 56px);
  }

  .hh-band__body {
    grid-template-columns: minmax(0, 1fr) minmax(88px, 0.28fr);
  }

  .hh-band__copy {
    max-width: min(42em, 70%);
  }

  .hh-band__cta {
    justify-self: end;
    margin-right: clamp(8px, 4vw, 48px);
    margin-bottom: 4px;
  }

  .hh-band__ghost {
    right: clamp(24px, 3vw, 56px);
  }
}

@media (max-width: 559px) {
  .hh-band__body {
    grid-template-columns: 1fr;
    grid-template-areas:
      "copy"
      "cta";
  }

  .hh-band__cta {
    justify-self: start;
  }

  .hh-band__ghost {
    font-size: clamp(96px, 40vw, 140px);
    right: -6px;
  }
}

.hh-foot {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px 20px;
  max-width: 1400px;
  margin: 0 auto;
  padding: 28px clamp(20px, 4vw, 56px) 40px;
  border-top: 1px solid var(--line);
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--mute);
}

.content .hh .hh-foot a,
.hh .hh-foot a {
  color: var(--mute) !important;
}

.content .hh .hh-foot a:hover,
.hh .hh-foot a:hover {
  color: var(--bone) !important;
}

@media (prefers-reduced-motion: reduce) {
  .hh-veil__orb,
  .hh-hero__fang,
  .hh-hero__cun,
  .hh-hero__frame,
  .hh-bar,
  .hh-hero__index,
  .hh-hero__title,
  .hh-hero__rule,
  .hh-hero__lead,
  .hh-hero__cta,
  .hh-hero__stage,
  .hh-reveal,
  .hh-band__name,
  .hh-band__arrow,
  .hh-band__wash,
  .hh-band__ghost,
  .hh-hero__stage-inner {
    animation: none !important;
    transition: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
  html.hh-page,
  html.hh-page body {
    scroll-behavior: auto;
  }
}
</style>
