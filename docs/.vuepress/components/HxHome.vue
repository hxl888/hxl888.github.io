<template>
  <div class="hh" id="hx-home" :class="{ 'is-ready': ready, 'is-h5': isH5 }">
    <div class="hh-veil" aria-hidden="true"></div>

    <header class="hh-bar">
      <a class="hh-bar__mark" href="#top" @click.prevent="go('top')">方寸</a>
      <a
        v-if="isH5"
        class="hh-bar__about"
        href="/pages/resume/myself.html"
        @click.prevent="goResume"
      >关于我</a>
    </header>

    <section class="hh-hero" id="top">
      <p class="hh-hero__index">Studio / Online</p>
      <div class="hh-hero__today" id="today" aria-label="今日">
        <p v-if="today.quote" class="hh-hero__epigraph">{{ today.quote }}</p>
        <p class="hh-hero__date">
          <span>{{ today.compact }}</span>
          <template v-if="today.lunar">
            <span class="hh-hero__date-dot" aria-hidden="true">·</span>
            <span>{{ today.lunar }}</span>
          </template>
        </p>
      </div>
      <h1 class="hh-hero__title">
        <span class="hh-hero__title-a">可玩在此</span>
        <br class="hh-hero__title-br" />
        <span class="hh-hero__title-b">收于方寸</span>
      </h1>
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
      <p class="hh-hero__rule" aria-hidden="true"></p>
      <p class="hh-hero__lead">
        <span class="hh-hero__lead-names">{{ workNames }}</span>
        <span class="hh-hero__lead-more">打开即用，不必多言。</span>
      </p>
      <div v-if="!isH5" class="hh-hero__actions">
        <a class="hh-hero__cta" href="#works" @click.prevent="go('works')">
          <span>Browse Works</span>
          <span class="hh-hero__cta-line" aria-hidden="true"></span>
        </a>
        <a
          class="hh-hero__about"
          href="/pages/resume/myself.html"
          @click.prevent="goResume"
        >
          <span>关于我</span>
          <span class="hh-hero__about-arrow" aria-hidden="true">↗</span>
        </a>
      </div>
    </section>

    <section class="hh-works" id="works" aria-label="作品">
      <div class="hh-works__head hh-reveal">
        <p class="hh-works__label">{{ isH5 ? '作品' : 'Selected Works' }}</p>
        <p v-if="!isH5" class="hh-works__count">{{ workCount }}</p>
      </div>

      <a
        v-for="(w, i) in works"
        :key="w.href"
        class="hh-band hh-reveal"
        :class="'hh-band--' + w.tone"
        :href="w.href"
        target="_blank"
        rel="noopener noreferrer"
        :style="{ '--i': i }"
        @click.prevent="openWork(w.href)"
      >
        <div class="hh-band__rail">
          <div class="hh-band__wash" aria-hidden="true"></div>
          <div class="hh-band__inner">
            <span class="hh-band__seal" aria-hidden="true">
              <small>{{ pad(i + 1) }}</small>{{ w.seal }}
            </span>
            <div class="hh-band__meta">
              <span class="hh-band__num">{{ pad(i + 1) }}</span>
              <span class="hh-band__slash" aria-hidden="true">/</span>
              <span class="hh-band__tag">{{ w.tag }}</span>
            </div>
            <div class="hh-band__body">
              <div class="hh-band__copy">
                <h2 class="hh-band__name">{{ w.name }}</h2>
                <p class="hh-band__en">{{ isH5 ? w.h5En : w.en }}</p>
                <p class="hh-band__desc">{{ isH5 ? w.h5Desc : w.desc }}</p>
              </div>
              <div class="hh-band__aside">
                <span class="hh-band__short" aria-hidden="true">{{ w.short }}</span>
                <div class="hh-band__cta">
                  <span class="hh-band__go">{{ isH5 ? '进入' : 'Enter' }}</span>
                  <span class="hh-band__arrow" aria-hidden="true">↗</span>
                </div>
              </div>
            </div>
            <span class="hh-band__mark" aria-hidden="true">{{ w.mark }}</span>
          </div>
        </div>
      </a>
    </section>

    <footer class="hh-foot">
      <p class="hh-foot__line">
        <template v-if="visit.enabled && !visit.failed">
          <span>访客 <span class="hh-foot__num">{{ formatVisit(visit.uv) }}</span></span>
          <span class="hh-foot__sep" aria-hidden="true">·</span>
          <span>访问 <span class="hh-foot__num">{{ formatVisit(visit.pv) }}</span></span>
          <span class="hh-foot__sep" aria-hidden="true">·</span>
        </template>
        <span class="hh-foot__copy">© {{ year }} 方寸</span>
      </p>
      <a
        class="hh-foot__link"
        href="/pages/resume/myself.html"
        @click.prevent="goResume"
      >关于我 <span aria-hidden="true">↗</span></a>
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
      isH5: false,
      stageX: 0,
      stageY: 0,
      works: [
        {
          name: '紫微斗数',
          short: '经盘',
          seal: '经',
          mark: '术',
          en: 'Jingpan · Almanac Lab',
          h5En: 'Jingpan · Almanac',
          tag: '术数',
          tone: 'ink',
          href: '/jingpan/',
          desc: '古籍对照排盘。斗数、罗盘、老黄历、纳音与六壬 —— 只取底本，不编白话断语。',
          h5Desc: '古籍对照排盘，只取底本'
        },
        {
          name: '发泄片刻',
          short: '片刻',
          seal: '片',
          mark: '息',
          en: 'Pianke · Breath Room',
          h5En: 'Pianke · Breath',
          tag: '减压',
          tone: 'ember',
          href: '/pianke/',
          desc: '声景混音、呼吸灯、指尖发泄。留一页空白，喘口气再继续。',
          h5Desc: '声景、呼吸灯，喘口气'
        },
        {
          name: '音域',
          short: '音域',
          seal: '音',
          mark: '乐',
          en: 'Yinyue · Instruments',
          h5En: 'Yinyue · Studio',
          tag: '乐器',
          tone: 'moss',
          href: '/yinyue/',
          desc: '浏览器里的乐器工作室。钢琴、鼓组、吉他、贝斯、小提琴，采样即弹。',
          h5Desc: '钢琴鼓组吉他，采样即弹'
        }
      ],
      visit: {
        enabled: false,
        failed: false,
        uv: null,
        pv: null
      },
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
        compact: (d.getMonth() + 1) + '月' + d.getDate() + '日 · ' + WEEKDAYS[d.getDay()],
        lunar: todayLunarLine(d),
        quote: quoteForDate(d)
      }
    }
  },
  mounted () {
    document.documentElement.classList.add('hh-page')
    this.bindH5()
    this.bindVisitCount()
    requestAnimationFrame(() => {
      this.ready = true
    })
    this.bindReveal()
    if (location.hash) {
      this.$nextTick(() => this.go(location.hash.replace('#', ''), false))
    }
  },
  beforeDestroy () {
    document.documentElement.classList.remove('hh-page')
    if (this._mq) {
      if (this._mq.removeEventListener) this._mq.removeEventListener('change', this._onMq)
      else this._mq.removeListener(this._onMq)
      this._mq = null
    }
    if (this._io) {
      this._io.disconnect()
      this._io = null
    }
  },
  methods: {
    pad (n) {
      return n < 10 ? '0' + n : String(n)
    },
    formatVisit (n) {
      if (n == null) return '—'
      return Number(n).toLocaleString('zh-Hans')
    },
    /* Vercount：虚拟 host 独立桶，不与 jingpan / pianke 同域串数 */
    isVisitCountHost () {
      if (typeof location === 'undefined') return false
      var host = location.hostname
      if (!host) return false
      if (host === 'localhost' || host === '127.0.0.1' || host === '::1') return false
      if (host.endsWith('.local')) return false
      return location.protocol === 'http:' || location.protocol === 'https:'
    },
    visitStatsUrl () {
      var path = location.pathname || '/'
      return 'https://fangcun.hxl888.stats' + path + (location.search || '')
    },
    visitCacheKey () {
      return 'hx_visit_count_' + ((location && location.host) || 'unknown')
    },
    visitCookieName () {
      var host = (location && location.host) || 'unknown-host'
      return 'hx_vercount_uv_' + host.replace(/[^a-zA-Z0-9_-]/g, '_')
    },
    parseVisitPayload (raw) {
      if (!raw || typeof raw !== 'object') return null
      var data = (raw.status === 'success' || raw.status === 'error')
        ? (raw.data || {})
        : raw
      if (!data || typeof data !== 'object') return null
      if (data.site_pv == null && data.site_uv == null) return null
      var sitePv = Number(data.site_pv)
      var siteUv = Number(data.site_uv)
      return {
        sitePv: Number.isFinite(sitePv) ? sitePv : 0,
        siteUv: Number.isFinite(siteUv) ? siteUv : 0
      }
    },
    applyVisit (v) {
      if (!v) return
      this.visit.uv = v.siteUv
      this.visit.pv = v.sitePv
      this.visit.failed = false
    },
    bindVisitCount () {
      var self = this
      if (!this.isVisitCountHost()) {
        this.visit.enabled = false
        this.visit.failed = true
        return
      }
      this.visit.enabled = true
      try {
        localStorage.removeItem('visitorCountData')
        var cached = localStorage.getItem(this.visitCacheKey())
        if (cached) {
          var parsed = this.parseVisitPayload(JSON.parse(cached))
          if (parsed) this.applyVisit(parsed)
        }
      } catch (e) { /* ignore */ }

      var cookie = this.visitCookieName()
      var isNewUv = !document.cookie.split('; ').some(function (c) {
        return c.indexOf(cookie + '=') === 0
      })
      if (isNewUv) {
        document.cookie = cookie + '=1; path=/; max-age=31536000; samesite=lax'
      }

      var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null
      var timer = window.setTimeout(function () {
        if (ctrl) ctrl.abort()
      }, 5000)
      fetch('https://events.vercount.one/api/v2/log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: this.visitStatsUrl(), isNewUv: isNewUv }),
        signal: ctrl ? ctrl.signal : undefined
      }).then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status)
        return res.json()
      }).then(function (json) {
        var v = self.parseVisitPayload(json)
        if (!v) throw new Error('bad payload')
        self.applyVisit(v)
        try {
          localStorage.setItem(self.visitCacheKey(), JSON.stringify({
            site_pv: v.sitePv,
            site_uv: v.siteUv
          }))
        } catch (e) { /* ignore */ }
      }).catch(function () {
        if (self.visit.uv == null) self.visit.failed = true
      }).then(function () {
        window.clearTimeout(timer)
      }, function () {
        window.clearTimeout(timer)
      })
    },
    bindH5 () {
      if (typeof window === 'undefined' || !window.matchMedia) return
      var self = this
      this._mq = window.matchMedia('(max-width: 720px)')
      this._onMq = function () {
        self.isH5 = self._mq.matches
        if (self.isH5) {
          self.stageX = 0
          self.stageY = 0
        }
      }
      this._onMq()
      if (this._mq.addEventListener) this._mq.addEventListener('change', this._onMq)
      else this._mq.addListener(this._onMq)
    },
    go (id, push) {
      const el = document.getElementById(id === 'top' ? 'top' : id)
      if (!el) return
      const offset = this.isH5 ? 48 : 56
      const top = el.getBoundingClientRect().top + window.pageYOffset - offset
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
    openWork (href) {
      // 强制新标签打开子站，避免 VuePress/同域拦截成 SPA 跳转
      var w = window.open(href, '_blank', 'noopener,noreferrer')
      if (w) w.opener = null
    },
    onStageMove (e) {
      if (this.isH5) return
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
  background: #ebe8e2 !important;
  scroll-behavior: smooth;
}

html.hh-page .sidebar,
html.hh-page .sidebar-button,
html.hh-page .page-edit,
html.hh-page .page-nav,
html.hh-page .home .hero,
html.hh-page .home .features,
html.hh-page .home .footer,
html.hh-page .navbar,
body:has(.hh) .sidebar,
body:has(.hh) .sidebar-button,
body:has(.hh) .page-edit,
body:has(.hh) .page-nav,
body:has(.hh) .navbar {
  display: none !important;
}

/* kill VuePress navbar offset — otherwise custom bar sits ~3.6rem down */
/* .hh / :has(.hh) also match SSR first paint before hh-page class */
html.hh-page .page,
body:has(.hh) .page {
  padding: 0 !important;
}

html.hh-page .content:not(.custom),
html.hh-page .content,
body:has(.hh) .content {
  max-width: none !important;
  padding: 0 !important;
  margin: 0 !important;
}

html.hh-page .content > :first-child,
html.hh-page .content .hh,
.content > .hh,
.content .hh {
  margin-top: 0 !important;
  padding-top: 0 !important;
}

.hh {
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
  /* light stone paper — ink text, not void black */
  --bone: #1a1814;
  --bone-dim: #5a554c;
  --mute: #8a8478;
  --line: rgba(26, 24, 20, 0.1);
  --bronze: #8f7348;
  --canvas: #ebe8e2;
  /* display titles: ink → bronze foil on light paper */
  --metal-hi: #2a2418;
  --metal-mid: #8a6e3e;
  --metal-lo: #b8955a;
  --metal-warm: #a08050;
  /* system only — no remote webfonts (CN / Google hang) */
  --font-display: "Songti SC", "STSong", "SimSun", "Noto Serif CJK SC", "Source Han Serif SC", serif;
  --font-sans: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif;
  --font-mono: ui-monospace, "SF Mono", Menlo, Consolas, monospace;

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

html.hh-page .content .hh a,
html.hh-page .content .hh a:link,
html.hh-page .content .hh a:visited,
html.hh-page .content .hh a:hover,
html.hh-page .content .hh a:focus,
html.hh-page .content .hh a:active,
html.hh-page .content .hh a:focus-visible {
  color: inherit !important;
  text-decoration: none !important;
  border: none !important;
  border-bottom: none !important;
  outline: none;
}

.hh a,
.hh a:link,
.hh a:visited,
.hh a:hover,
.hh a:focus,
.hh a:active,
.hh a:focus-visible {
  color: inherit;
  text-decoration: none !important;
  border-bottom: none;
  outline: none;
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
  /* static wash only — no blur orbs / grain (they lag on mobile) */
  background:
    radial-gradient(58% 42% at 86% 6%, rgba(180, 150, 100, 0.16), transparent 64%),
    radial-gradient(44% 38% at 10% 58%, rgba(100, 130, 140, 0.1), transparent 72%),
    radial-gradient(50% 45% at 50% 100%, rgba(160, 140, 110, 0.12), transparent 70%),
    linear-gradient(180deg, #f2efe9 0%, #ebe8e2 48%, #e4e0d8 100%);
}

/* exclude .hh-bar — a blanket position:relative kills sticky */
.hh > *:not(.hh-veil):not(.hh-bar) {
  position: relative;
  z-index: 1;
}

/* —— bar: brand only —— */
.hh-bar {
  position: sticky;
  top: 0;
  z-index: 30;
  display: flex;
  align-items: center;
  padding: 12px clamp(20px, 4vw, 56px) 8px;
  background: linear-gradient(180deg, rgba(235, 232, 226, 0.96) 55%, rgba(235, 232, 226, 0.78) 82%, transparent);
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

.hh-bar__about {
  margin-left: auto;
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.14em;
  color: var(--bronze) !important;
}

.hh-hero__title-br {
  display: none;
}

.hh-hero__lead-names {
  display: inline;
}

.hh-hero__lead-more {
  display: inline;
}

.hh-hero__lead-more::before {
  content: " ";
}

/* —— hero: named areas — desk left text / right monument; H5 reflows —— */
.hh-hero,
html.hh-page .content .hh-hero {
  display: grid !important;
  grid-template-columns: minmax(0, 1.05fr) minmax(240px, 0.9fr);
  grid-template-areas:
    "index stage"
    "today stage"
    "title stage"
    "rule stage"
    "lead stage"
    "actions stage";
  align-items: center;
  column-gap: clamp(20px, 3vw, 40px);
  row-gap: 0;
  max-width: 1400px;
  margin: 0 auto;
  min-height: 0;
  padding: 8px clamp(20px, 4vw, 56px) 20px;
}

.hh-hero__index { grid-area: index; }
.hh-hero__today { grid-area: today; }
.hh-hero__title { grid-area: title; }
.hh-hero__stage { grid-area: stage; }
.hh-hero__rule { grid-area: rule; }
.hh-hero__lead { grid-area: lead; }
.hh-hero__actions { grid-area: actions; }

.hh-hero__index,
.hh-hero__today,
.hh-hero__title,
.hh-hero__rule,
.hh-hero__lead,
.hh-hero__actions,
.hh-hero__stage {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 0.85s cubic-bezier(0.22, 1, 0.36, 1), transform 0.85s cubic-bezier(0.22, 1, 0.36, 1);
}

.hh.is-ready .hh-hero__index { transition-delay: 0.05s; opacity: 1; transform: none; }
.hh.is-ready .hh-hero__today { transition-delay: 0.08s; opacity: 1; transform: none; }
.hh.is-ready .hh-hero__title { transition-delay: 0.14s; opacity: 1; transform: none; }
.hh.is-ready .hh-hero__rule { transition-delay: 0.2s; opacity: 1; transform: none; }
.hh.is-ready .hh-hero__lead { transition-delay: 0.26s; opacity: 1; transform: none; }
.hh.is-ready .hh-hero__actions { transition-delay: 0.32s; opacity: 1; transform: none; }
.hh.is-ready .hh-hero__stage { transition-delay: 0.16s; opacity: 1; transform: none; }

.hh-hero__index {
  margin: 0 0 10px;
  max-width: 34em;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--mute);
}

.hh-hero__today {
  margin: 0 0 16px;
  max-width: 22em;
}

.hh-hero__epigraph,
.hh-hero__date {
  margin: 0;
}

.hh-hero__epigraph {
  font-family: var(--font-display);
  font-size: 17px;
  line-height: 1.55;
  letter-spacing: 0.06em;
  color: var(--bronze);
}

.hh-hero__date {
  margin-top: 8px;
  font-size: 13px;
  line-height: 1.5;
  letter-spacing: 0.03em;
  color: var(--mute);
}

.hh-hero__date-dot {
  margin: 0 0.35em;
  opacity: 0.5;
}

.hh-hero__title,
html.hh-page .content .hh-hero__title {
  margin: 0;
  max-width: 34em;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(32px, 4.8vw, 64px);
  line-height: 1.14;
  letter-spacing: 0.06em;
  color: #8f7348;
  background: none !important;
  -webkit-text-fill-color: currentColor;
  border: none !important;
  border-bottom: none !important;
  box-shadow: none !important;
  text-decoration: none !important;
}

/* foil on each line — avoid whole-h1 vertical clip (H5 two-line looks split + fake rule) */
.hh-hero__title-a,
.hh-hero__title-b {
  color: #6a5430;
  background-color: transparent;
  background-image: linear-gradient(
    105deg,
    #3a3020 0%,
    #8f7348 42%,
    #c4a06a 78%,
    #a88858 100%
  );
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  border: none !important;
  text-decoration: none !important;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}

html.hh-page .content .hh-hero__title-a,
html.hh-page .content .hh-hero__title-b {
  background-image: linear-gradient(
    105deg,
    #3a3020 0%,
    #8f7348 42%,
    #c4a06a 78%,
    #a88858 100%
  ) !important;
  -webkit-background-clip: text !important;
  background-clip: text !important;
  -webkit-text-fill-color: transparent;
  border: none !important;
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

.hh-hero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px 28px;
  margin-top: 22px;
}

.hh-hero__cta {
  display: inline-flex;
  align-items: center;
  gap: 16px;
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

/* secondary nav affordance — must read as a jump (global `.hh a` kills underline) */
.hh-hero__about,
html.hh-page .content .hh .hh-hero__about {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.14em;
  color: var(--bronze) !important;
  cursor: pointer;
  transition: color 0.2s;
}

.hh-hero__about-arrow {
  font-size: 13px;
  line-height: 1;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.hh-hero__about:hover,
html.hh-page .content .hh .hh-hero__about:hover {
  color: var(--bone) !important;
}

.hh-hero__about:hover .hh-hero__about-arrow {
  transform: translate(3px, -3px);
}

.hh-hero__stage {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: min(420px, 38vw);
  margin-left: auto;
  justify-self: end;
  align-self: center;
  pointer-events: auto;
}

.hh-hero__stage-inner {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 0.92;
  display: grid;
  place-items: center;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.hh-hero__stage-inner::before {
  content: "";
  position: absolute;
  inset: 6% 4%;
  background: radial-gradient(circle at 55% 42%, rgba(143, 115, 72, 0.18), transparent 64%);
  pointer-events: none;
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
  color: #8f7348;
  background-color: transparent;
  background-image: linear-gradient(180deg, #2a2418 0%, #8f7348 48%, #b8955a 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  user-select: none;
}

@supports not ((-webkit-background-clip: text) or (background-clip: text)) {
  .hh-hero__cun {
    color: #8f7348;
    -webkit-text-fill-color: #8f7348;
    background: none;
  }
}

.hh-hero__frame {
  position: absolute;
  inset: 7% 9%;
  z-index: 3;
  border: 1px solid rgba(26, 24, 20, 0.1);
  pointer-events: none;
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

/* —— works: full-bleed bands, no dead right void —— */
.hh-works {
  border-top: none;
}

.hh-works__head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  max-width: 1400px;
  margin: 0 auto;
  padding: 8px clamp(20px, 4vw, 56px) 18px;
  /* short rule instead of full-bleed divider */
  border-top: none;
  position: relative;
}

.hh-works__head::before {
  content: "";
  position: absolute;
  left: clamp(20px, 4vw, 56px);
  top: 0;
  width: 48px;
  height: 1px;
  background: linear-gradient(90deg, rgba(196, 165, 116, 0.55), transparent);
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

/* wash + copy share one column — no boxed seal, no void numerals */
.hh-band__rail {
  position: relative;
  max-width: 1400px;
  margin: 0 auto;
  overflow: hidden;
}

.hh-band__rail::before {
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

.hh-band--ink .hh-band__rail::before { background: #5a7896; }
.hh-band--ember .hh-band__rail::before { background: #b46a3c; }
.hh-band--moss .hh-band__rail::before { background: #4a8a68; }

.hh-band:hover .hh-band__rail::before {
  opacity: 1;
  width: 3px;
}

.hh-band__wash {
  position: absolute;
  inset: 0;
  opacity: 0.9;
  transition: opacity 0.45s ease;
  pointer-events: none;
}

.hh-band--ink .hh-band__wash {
  background:
    radial-gradient(52% 120% at 88% 48%, rgba(90, 120, 150, 0.26), transparent 68%),
    linear-gradient(100deg, transparent 46%, rgba(90, 120, 150, 0.07) 100%);
}

.hh-band--ember .hh-band__wash {
  background:
    radial-gradient(52% 120% at 88% 48%, rgba(180, 100, 60, 0.24), transparent 68%),
    linear-gradient(100deg, transparent 46%, rgba(180, 100, 60, 0.07) 100%);
}

.hh-band--moss .hh-band__wash {
  background:
    radial-gradient(52% 120% at 88% 48%, rgba(70, 130, 100, 0.24), transparent 68%),
    linear-gradient(100deg, transparent 46%, rgba(70, 130, 100, 0.07) 100%);
}

.hh-band:hover .hh-band__wash {
  opacity: 1;
}

.hh-band__inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: clamp(28px, 4vh, 48px) clamp(20px, 4vw, 56px);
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
  grid-template-columns: minmax(0, 1fr);
  gap: 18px;
  align-items: end;
}

.hh-band__copy {
  min-width: 0;
  max-width: 42em;
}

.hh-band__aside {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.hh-band__seal,
.hh-band__mark {
  display: none;
}

.hh-band__short {
  display: none;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(40px, 4.6vw, 64px);
  line-height: 1;
  letter-spacing: 0.08em;
  color: rgba(26, 24, 20, 0.22);
  user-select: none;
}

.hh-band--ink .hh-band__short { color: rgba(58, 90, 120, 0.42); }
.hh-band--ember .hh-band__short { color: rgba(150, 84, 48, 0.42); }
.hh-band--moss .hh-band__short { color: rgba(48, 110, 78, 0.42); }

.hh-band__name,
html.hh-page .content .hh-band__name {
  margin: 0;
  font-family: var(--font-display);
  font-weight: 500;
  font-size: clamp(40px, 6vw, 80px);
  line-height: 1;
  letter-spacing: 0.02em;
  color: #2a2418;
  background-color: transparent !important;
  background-image: linear-gradient(
    165deg,
    #1a1814 0%,
    #5a5040 45%,
    #8a7a62 100%
  ) !important;
  -webkit-background-clip: text !important;
  background-clip: text !important;
  -webkit-text-fill-color: transparent;
}

/* per-band tint — readable glyphs, not flat slabs */
.hh-band--ink .hh-band__name,
html.hh-page .content .hh-band--ink .hh-band__name {
  color: #2a3848;
  background-image: linear-gradient(
    165deg,
    #1a2430 0%,
    #4a6a88 48%,
    #6a849e 100%
  ) !important;
}

.hh-band--ember .hh-band__name,
html.hh-page .content .hh-band--ember .hh-band__name {
  color: #4a3020;
  background-image: linear-gradient(
    165deg,
    #2a1810 0%,
    #a06038 48%,
    #b46a3c 100%
  ) !important;
}

.hh-band--moss .hh-band__name,
html.hh-page .content .hh-band--moss .hh-band__name {
  color: #1a3024;
  background-image: linear-gradient(
    165deg,
    #14241c 0%,
    #3a7a58 48%,
    #4a8a68 100%
  ) !important;
}

@supports not ((-webkit-background-clip: text) or (background-clip: text)) {
  .hh-hero__title,
  html.hh-page .content .hh-hero__title,
  .hh-hero__title-a,
  .hh-hero__title-b {
    color: #8f7348;
    -webkit-text-fill-color: #8f7348;
    background: none !important;
  }
  .hh-band__name,
  html.hh-page .content .hh-band__name {
    color: #2a2418;
    -webkit-text-fill-color: #2a2418;
    background: none !important;
  }
  .hh-band--ink .hh-band__name { color: #2a3848; -webkit-text-fill-color: #2a3848; }
  .hh-band--ember .hh-band__name { color: #4a3020; -webkit-text-fill-color: #4a3020; }
  .hh-band--moss .hh-band__name { color: #1a3024; -webkit-text-fill-color: #1a3024; }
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
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--bone);
  transition: color 0.3s;
}

.hh-band:hover .hh-band__cta {
  color: var(--bronze);
}

.hh-band__arrow {
  font-size: 15px;
}

@media (min-width: 800px) {
  .hh-band__inner {
    gap: 18px;
    padding: clamp(32px, 4.5vh, 52px) clamp(20px, 4vw, 56px);
  }

  .hh-band__body {
    grid-template-columns: minmax(0, 1fr) auto;
    column-gap: clamp(24px, 4vw, 56px);
    align-items: end;
  }

  .hh-band__aside {
    align-items: flex-end;
    text-align: right;
    justify-content: flex-end;
    min-width: 6.5em;
    gap: 10px;
  }

  .hh-band__short {
    display: block;
  }
}

.hh-foot {
  display: flex;
  flex-wrap: nowrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px 20px;
  max-width: 1400px;
  margin: 0 auto;
  padding: 18px clamp(20px, 4vw, 56px) 32px;
  border-top: none;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.04em;
  color: var(--mute);
}

/* 统计 + © 强制同一行，不折 */
.hh-foot__line {
  margin: 0;
  display: block;
  line-height: 1.4;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
}

.hh-foot__num {
  color: var(--bronze);
  font-variant-numeric: tabular-nums;
  margin-left: 0.12em;
}

.hh-foot__sep {
  margin: 0 0.4em;
  opacity: 0.45;
}

.hh-foot__copy {
  letter-spacing: 0.08em;
}

.content .hh .hh-foot a,
.hh .hh-foot a {
  color: var(--mute) !important;
}

.content .hh .hh-foot a:hover,
.hh .hh-foot a:hover {
  color: var(--bone) !important;
}

.hh-foot__link {
  flex-shrink: 0;
  white-space: nowrap;
}

.hh-foot__link span {
  display: inline-block;
  margin-left: 2px;
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.hh-foot__link:hover span {
  transform: translate(2px, -2px);
}

@media (prefers-reduced-motion: reduce) {
  .hh-bar,
  .hh-hero__index,
  .hh-hero__title,
  .hh-hero__rule,
  .hh-hero__lead,
  .hh-hero__actions,
  .hh-hero__stage,
  .hh-reveal,
  .hh-band__wash,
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

/*
 * H5 Draft D — 碑居中 → 日签/标题 → 色卡作品（印记 + 一句 + 水印）
 */
@media (max-width: 720px) {
  /* 高度链 100%：html → body → #app → page → content → .hh */
  html.hh-page,
  html.hh-page body,
  body:has(.hh) {
    height: 100%;
    min-height: 100%;
    min-height: 100dvh;
    overflow: hidden;
  }

  html.hh-page #app,
  html.hh-page .theme-container,
  html.hh-page .page,
  html.hh-page .content,
  body:has(.hh) #app,
  body:has(.hh) .theme-container,
  body:has(.hh) .page,
  body:has(.hh) .content {
    height: 100% !important;
    min-height: 100% !important;
    max-width: none !important;
    margin: 0 !important;
    padding: 0 !important;
    display: flex !important;
    flex-direction: column !important;
  }

  html.hh-page .content > .hh,
  body:has(.hh) .content > .hh,
  .content > .hh {
    flex: 1 1 auto !important;
    min-height: 0 !important;
    margin-top: 0 !important;
  }

  .hh {
    --h5-x: 16px;
    --h5-brand: 16px;
    --h5-quote: 13px;
    --h5-meta: 10px;
    --h5-title: 20px;
    --h5-lead: 11px;
    --h5-work: 18px;
    /* 一屏满高：顶栏+hero 定高，作品区吃掉剩余，页脚贴底 */
    height: 100%;
    min-height: 100%;
    min-height: 100dvh;
    max-height: 100dvh;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .hh-reveal {
    transform: translateY(12px);
  }

  .hh-bar {
    flex-shrink: 0;
    justify-content: space-between;
    align-items: center;
    /* 安全区只加在顶；内容区上下同高，字垂直居中 */
    padding: 0 var(--h5-x);
    padding-top: env(safe-area-inset-top, 0px);
    min-height: calc(40px + env(safe-area-inset-top, 0px));
    background: rgba(235, 232, 226, 0.96);
  }

  .hh-bar__mark {
    font-size: var(--h5-brand) !important;
    letter-spacing: 0.22em;
    line-height: 1;
    padding: 10px 0;
  }

  .hh-bar__about {
    font-size: 11px !important;
    letter-spacing: 0.1em;
    line-height: 1;
    padding: 10px 0 10px 12px;
  }

  .hh-hero,
  html.hh-page .content .hh-hero {
    display: flex !important;
    flex-direction: column;
    align-items: stretch;
    flex-shrink: 0;
    max-width: none;
    margin: 0;
    padding: 0 var(--h5-x) 0;
    text-align: center;
  }

  .hh-hero__index,
  .hh-hero__rule,
  .hh-hero__actions {
    display: none !important;
  }

  .hh-hero__stage {
    order: 1;
    position: relative !important;
    width: 100% !important;
    max-width: none !important;
    margin: 0 auto;
    justify-self: center;
    align-self: center;
    pointer-events: none;
    opacity: 1 !important;
    transform: none !important;
  }

  .hh-hero__stage-inner {
    aspect-ratio: auto;
    height: 96px;
  }

  .hh-hero__stage-inner::before {
    inset: 8% 18%;
  }

  .hh-hero__cun {
    font-size: 64px !important;
  }

  .hh-hero__fang {
    top: 16%;
    left: 26%;
    font-size: 12px !important;
  }

  .hh-hero__year {
    font-size: 9px !important;
    letter-spacing: 0.18em;
    right: 24%;
    bottom: 14%;
  }

  .hh-hero__frame {
    inset: 8% 22%;
  }

  .hh-hero__frame span {
    width: 10px;
    height: 10px;
  }

  .hh-hero__today {
    order: 2;
    margin: 2px 0 0;
    max-width: none;
  }

  .hh-hero__epigraph {
    font-size: var(--h5-quote) !important;
    line-height: 1.35;
    letter-spacing: 0.08em;
  }

  .hh-hero__date {
    margin-top: 3px;
    font-size: var(--h5-meta) !important;
    line-height: 1.3;
  }

  .hh-hero__title,
  html.hh-page .content .hh-hero__title {
    order: 3;
    max-width: none;
    margin: 8px 0 0;
    font-size: var(--h5-title) !important;
    line-height: 1.22;
    letter-spacing: 0.12em;
    padding: 0 !important;
    border: none !important;
    border-bottom: none !important;
    background: none !important;
  }

  /* spans 已是 block，再显示 br 会多出一行空白（红框空带） */
  .hh-hero__title-br {
    display: none !important;
  }

  .hh-hero__title-a,
  .hh-hero__title-b {
    display: block;
    line-height: 1.22;
    border: none !important;
    text-decoration: none !important;
  }

  .hh-hero__lead {
    order: 4;
    display: block;
    margin: 6px 0 0;
    max-width: none;
    font-size: var(--h5-lead) !important;
    line-height: 1.4;
    color: var(--mute);
  }

  .hh-hero__lead-names {
    display: inline;
    color: var(--bone-dim);
    letter-spacing: 0.04em;
  }

  .hh-hero__lead-more {
    display: inline;
    font-size: 0;
    color: var(--mute);
  }

  .hh-hero__lead-more::before {
    content: " · 打开即用";
    font-size: var(--h5-lead);
    letter-spacing: 0.04em;
    opacity: 1;
  }

  /* works — 吃掉剩余高度，三卡均分（设计稿 phone 满屏） */
  .hh-works {
    flex: 1 1 0;
    min-height: 0;
    margin-top: 8px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 0 calc(var(--h5-x) - 2px) 0;
  }

  .hh-works__head {
    flex-shrink: 0;
    justify-content: flex-start;
    padding: 0 4px 4px;
    max-width: none;
  }

  .hh-works__head::before {
    display: none;
  }

  .hh-works__label {
    font-size: 10px !important;
    letter-spacing: 0.16em;
  }

  .hh-band {
    flex: 1 1 0;
    min-height: 0;
    display: flex;
    contain-intrinsic-size: none;
    content-visibility: visible;
    border-top: none;
    border-radius: 12px;
    overflow: hidden;
    border: 1px solid rgba(26, 24, 20, 0.06);
  }

  .hh-band__rail {
    flex: 1 1 auto;
    display: flex;
    width: 100%;
    min-height: 0;
    max-width: none;
    margin: 0;
  }

  .hh-band__rail::before {
    display: none;
  }

  .hh-band__wash {
    opacity: 1;
  }

  .hh-band--ink .hh-band__wash {
    background:
      radial-gradient(80% 120% at 100% 50%, rgba(90, 120, 150, 0.22), transparent 55%),
      linear-gradient(105deg, rgba(90, 120, 150, 0.14), rgba(235, 232, 226, 0.35));
  }

  .hh-band--ember .hh-band__wash {
    background:
      radial-gradient(80% 120% at 100% 50%, rgba(180, 100, 60, 0.2), transparent 55%),
      linear-gradient(105deg, rgba(180, 100, 60, 0.13), rgba(235, 232, 226, 0.35));
  }

  .hh-band--moss .hh-band__wash {
    background:
      radial-gradient(80% 120% at 100% 50%, rgba(70, 130, 100, 0.2), transparent 55%),
      linear-gradient(105deg, rgba(70, 130, 100, 0.13), rgba(235, 232, 226, 0.35));
  }

  .hh-band__inner {
    flex: 1 1 auto;
    width: 100%;
    min-height: 0;
    display: grid !important;
    grid-template-columns: 52px minmax(0, 1fr);
    align-items: center;
    gap: 12px;
    padding: 10px 14px 10px 10px !important;
    position: relative;
    overflow: hidden;
  }

  .hh-band__seal {
    display: grid !important;
    place-items: center;
    position: relative;
    z-index: 1;
    width: 44px;
    height: 44px;
    border-radius: 10px;
    font-family: var(--font-display);
    font-size: 22px;
    font-weight: 600;
    line-height: 1;
    letter-spacing: 0.04em;
    grid-column: 1;
  }

  .hh-band__seal small {
    position: absolute;
    top: 4px;
    left: 5px;
    font-family: var(--font-mono);
    font-size: 8px;
    font-weight: 400;
    letter-spacing: 0;
    opacity: 0.7;
  }

  .hh-band--ink .hh-band__seal {
    background: rgba(90, 120, 150, 0.18);
    color: #2a4860;
  }

  .hh-band--ember .hh-band__seal {
    background: rgba(180, 100, 60, 0.16);
    color: #6a3a20;
  }

  .hh-band--moss .hh-band__seal {
    background: rgba(70, 130, 100, 0.16);
    color: #1a4030;
  }

  .hh-band__meta {
    display: none !important;
  }

  /* 文案左 + 进入右，垂直居中（勿把进入压到卡底） */
  .hh-band__body {
    grid-column: 2;
    display: flex !important;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    min-width: 0;
    position: relative;
    z-index: 1;
  }

  .hh-band__copy {
    flex: 1;
    min-width: 0;
    max-width: none;
    text-align: left;
  }

  .hh-band__aside {
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    justify-content: center;
    gap: 0;
  }

  .hh-band__short {
    display: none !important;
  }

  .hh-band__name,
  html.hh-page .content .hh-band__name {
    font-size: var(--h5-work) !important;
    letter-spacing: 0.08em !important;
    line-height: 1.15 !important;
  }

  .hh-band__en {
    display: block !important;
    margin: 3px 0 0 !important;
    font-size: 9px !important;
    letter-spacing: 0.1em;
  }

  .hh-band__desc {
    display: block !important;
    margin: 5px 0 0 !important;
    font-size: 11px !important;
    line-height: 1.4;
    color: var(--bone-dim);
  }

  .hh-band__cta {
    display: inline-flex !important;
    flex-direction: row;
    align-items: center;
    gap: 4px;
    margin-top: 0;
    padding: 0;
    font-size: 10px !important;
    letter-spacing: 0.08em;
    text-transform: none;
  }

  .hh-band__arrow {
    font-size: 12px;
    line-height: 1;
  }

  .hh-band__mark {
    display: block !important;
    position: absolute;
    right: -4px;
    bottom: -12px;
    font-family: var(--font-display);
    font-size: 64px;
    font-weight: 600;
    line-height: 1;
    letter-spacing: 0.04em;
    pointer-events: none;
    user-select: none;
    opacity: 0.1;
    z-index: 0;
    /* 勿占 grid 第三列，否则把「进入」挤乱 */
    grid-column: 1;
    grid-row: 1;
  }

  .hh-band--ink .hh-band__mark { color: #3a5a78; }
  .hh-band--ember .hh-band__mark { color: #a06038; }
  .hh-band--moss .hh-band__mark { color: #3a7a58; }

  .hh-foot {
    flex: 0 0 auto;
    justify-content: center;
    font-size: 10px !important;
    letter-spacing: 0.02em;
    padding: 10px var(--h5-x) max(14px, env(safe-area-inset-bottom));
    border-top: none;
  }

  .hh-foot__line {
    width: 100%;
    text-align: center;
    font-size: 10px;
    letter-spacing: 0.02em;
    white-space: nowrap;
  }

  .hh-foot__link {
    display: none !important;
  }
}
</style>
