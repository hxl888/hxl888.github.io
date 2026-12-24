<template>
<div class="hx" id="hx-resume">
  <div class="hx-nav" id="hx-nav">
    <div class="wrap hx-nav__inner">
      <a class="hx-brand" href="#top" aria-label="胡新磊">
        <span class="hx-brand__mark">HX</span>
        <span class="hx-brand__text">
          胡新磊
          <small>frontend · 10 yrs</small>
        </span>
      </a>
      <nav class="hx-nav__links" aria-label="页面导航">
        <a href="#strengths">优势</a>
        <a href="#skills">技能</a>
        <a href="#experience">经历</a>
        <a href="#work">项目</a>
        <a href="#contact">联系</a>
      </nav>
      <div class="hx-nav__actions">
        <a class="hx-nav__text no-print" href="/">回首页</a>
        <a class="hx-btn hx-btn--primary hx-btn--sm no-print" href="/hxl-resume.pdf" download="胡新磊简历.pdf">存为 PDF</a>
      </div>
    </div>
  </div>

  <main>
    <section class="hx-hero wrap" id="top">
      <div class="hx-hero__frame">
        <p class="hx-hero__mark" aria-hidden="true">10</p>
        <div class="hx-hero__top">
          <p class="hx-eyebrow"><span class="hx-eyebrow__dot" aria-hidden="true"></span> 求职中 · 北京 · 随时到岗</p>
          <div class="hx-hero__stats">
            <span>33 岁</span>
            <span>本科 · 河北大学</span>
          </div>
        </div>

        <h1 class="hx-hero__name">胡新磊</h1>
        <p class="hx-hero__en">HU XINLEI · Frontend Engineer</p>

        <p class="hx-hero__pitch">
          生鲜 B2B → 腾讯音乐酷我 → 医疗 SaaS → 国美「真快乐」。
          微前端解耦、组件私服、IM / 统一登录；指标有数字，面试能展开。
        </p>

        <div class="hx-hero__row">
          <div class="hx-hero__tags">
            <span>微前端</span>
            <span>工程化</span>
            <span>性能</span>
            <span>AI 辅助</span>
            <span>Vue / TS</span>
          </div>
          <div class="hx-hero__meta">
            <a href="mailto:2653586693@qq.com">邮箱</a>
            <a href="tel:13261559984">电话</a>
            <a href="#work">项目</a>
            <a href="#experience">经历</a>
          </div>
        </div>
      </div>

      <ol class="hx-rail" aria-label="工作轨迹">
        <li>
          <time>16</time>
          <strong>鲜易</strong>
          <span>B2B / 支付</span>
        </li>
        <li>
          <time>18</time>
          <strong>腾讯音乐</strong>
          <span>酷我直播</span>
        </li>
        <li>
          <time>21</time>
          <strong>医百</strong>
          <span>SaaS / IM</span>
        </li>
        <li>
          <time>25</time>
          <strong>通通智能</strong>
          <span>真快乐</span>
        </li>
      </ol>
    </section>

    <section class="hx-section wrap" id="strengths">
      <div class="hx-section__head">
        <div>
          <p class="hx-section__index">01 — STRENGTHS</p>
          <h2 class="hx-section__title">个人优势</h2>
        </div>
        <p class="hx-section__desc">按最新简历：AI 辅助、架构、性能、工程化与复杂问题 —— 每条都能展开讲证据。</p>
      </div>
      <div class="hx-strengths">
        <article class="hx-strength">
          <p class="hx-strength__num">01</p>
          <h3>AI 辅助研发</h3>
          <p>熟悉 AI 辅助开发工具链，能结合代码智能生成、自动补全与自动化测试，提升日常编码与问题排查效率，支撑敏捷开发。</p>
          <span class="hx-metric">智能生成 · 自动补全 · 自动化测试</span>
        </article>
        <article class="hx-strength">
          <p class="hx-strength__num">02</p>
          <h3>前端架构设计 · 微前端可落地</h3>
          <p>精通 Vue2/Vue3 及 Vuex/Pinia 状态管理，具备微前端、企业级项目架构设计经验。可主导业务模块化拆分与微前端改造，实现模块解耦、独立迭代，提升团队协作效率。</p>
          <span class="hx-metric">micro-app · 模块解耦 · 独立部署</span>
        </article>
        <article class="hx-strength">
          <p class="hx-strength__num">03</p>
          <h3>性能优化实践 · 全链路可量化</h3>
          <p>理解浏览器渲染原理与 Vue 响应式机制，擅长从构建打包、资源加载、运行时等维度做全链路性能优化。电商核心页首屏平均提升 40%；医疗 SaaS 首屏加载平均降低 64%。</p>
          <span class="hx-metric">首屏 ↑40% · SaaS 首屏 ↓64%</span>
        </article>
        <article class="hx-strength">
          <p class="hx-strength__num">04</p>
          <h3>工程化与组件建设</h3>
          <p>熟练使用 Webpack、Vite，掌握 Git 协作与 CI/CD 部署流程。主导过企业级公共组件库建设与 NPM 封装，动态表单方案接入 5+ 内部系统，减少约 70% 重复代码。</p>
          <span class="hx-metric">NPM 私服 · 重复代码 ↓70%</span>
        </article>
        <article class="hx-strength">
          <p class="hx-strength__num">05</p>
          <h3>复杂问题解决</h3>
          <p>具备较强的问题定位与调试能力，能处理跨端兼容、微前端集成、线上稳定性等复杂技术问题，保障项目平稳运行。</p>
          <span class="hx-metric">跨端协议 · IM · 统一登录</span>
        </article>
      </div>
    </section>

    <section class="hx-section wrap" id="skills">
      <div class="hx-section__head">
        <div>
          <p class="hx-section__index">02 — SKILLS</p>
          <h2 class="hx-section__title">专业技能</h2>
        </div>
        <p class="hx-section__desc">加粗为能独立交付；每条对应简历中的项目证据。</p>
      </div>
      <div class="hx-skills">
        <article class="hx-skill">
          <div class="hx-skill__top"><h3>前端框架</h3><span>Vue / React / Lit</span></div>
          <div class="hx-skill__tags">
            <span class="hx-tag hx-tag--hot">Vue2 / Vue3</span>
            <span class="hx-tag hx-tag--hot">TypeScript</span>
            <span class="hx-tag">Pinia / Vuex</span>
            <span class="hx-tag">React</span>
            <span class="hx-tag">Lit / Web Components</span>
            <span class="hx-tag">Nuxt</span>
          </div>
          <ul>
            <li>主导 Vue3 生态迁移与模块化改造；Lit + Shadow DOM 做统一登录组件</li>
            <li>Element Plus / Element UI、动态表单 + Zod 强类型校验</li>
          </ul>
        </article>
        <article class="hx-skill">
          <div class="hx-skill__top"><h3>架构与工程化</h3><span>微前端 / 构建</span></div>
          <div class="hx-skill__tags">
            <span class="hx-tag hx-tag--hot">micro-app</span>
            <span class="hx-tag hx-tag--hot">Vite / Webpack</span>
            <span class="hx-tag">Rollup</span>
            <span class="hx-tag">NPM 私服</span>
            <span class="hx-tag">CI/CD</span>
          </div>
          <ul>
            <li>医疗 SaaS 单体 → micro-app 拆分，独立部署与样式 / 路由隔离</li>
            <li>组件库 Rollup 打包、Tree-Shaking、按需引入与 API 文档</li>
          </ul>
        </article>
        <article class="hx-skill">
          <div class="hx-skill__top"><h3>性能与实时</h3><span>加载 / IM</span></div>
          <div class="hx-skill__tags">
            <span class="hx-tag hx-tag--hot">CDN / 预加载</span>
            <span class="hx-tag hx-tag--hot">WebSocket</span>
            <span class="hx-tag">Service Worker</span>
            <span class="hx-tag">IndexedDB</span>
          </div>
          <ul>
            <li>构建优化、资源预加载、路由懒加载与代码分割</li>
            <li>医疗 IM：心跳重连、离线推送、本地缓存，日均 10 万+ 消息</li>
          </ul>
        </article>
        <article class="hx-skill">
          <div class="hx-skill__top"><h3>业务与低代码</h3><span>电商 / CMS</span></div>
          <div class="hx-skill__tags">
            <span class="hx-tag hx-tag--hot">低代码 CMS</span>
            <span class="hx-tag">JSON Schema</span>
            <span class="hx-tag">JSBridge</span>
            <span class="hx-tag">微信支付</span>
          </div>
          <ul>
            <li>可视化页面构建器、拖拽编辑与模板版本管理</li>
            <li>H5 ↔ 原生协议；支付成功率 78% → 98%</li>
          </ul>
        </article>
      </div>
    </section>

    <section class="hx-section wrap" id="experience">
      <div class="hx-section__head">
        <div>
          <p class="hx-section__index">03 — EXPERIENCE</p>
          <h2 class="hx-section__title">工作经历</h2>
        </div>
        <p class="hx-section__desc">B2B 商城 → 腾讯音乐 → 医疗 SaaS → 真快乐社交电商。</p>
      </div>
      <div class="hx-exp-rail">
        <article class="hx-exp">
          <p class="hx-exp__time">2025.01 — 至今</p>
          <div class="hx-exp__body">
            <h3>前端开发工程师</h3>
            <p class="hx-exp__org">海南通通智能科技有限公司 · 国美旗下「真快乐」社交电商</p>
            <p class="hx-exp__summary">牵头平台前端技术体系与用户体验全链路优化，负责 Web / H5 核心业务落地与跨团队协作，支撑日均十万级访问。</p>
            <ul>
              <li><strong>【核心业务】</strong>主导 Web / H5 核心模块开发、重构与性能调优，落地构建优化与资源预加载，核心页首屏平均提升 40%。</li>
              <li><strong>【架构升级】</strong>负责新项目选型与架构设计，牵头老旧项目向 Vue3 生态迁移与模块化改造，提升迭代效率。</li>
              <li><strong>【协作交付】</strong>担任前端核心接口人，推动产品 / 后端 / 测试评审、联调、测试标准化，保障核心项目准时交付。</li>
            </ul>
            <div class="hx-chips">
              <span class="hx-chip">Vue3</span>
              <span class="hx-chip">H5</span>
              <span class="hx-chip">性能优化</span>
              <span class="hx-chip">低代码 CMS</span>
            </div>
          </div>
        </article>

        <article class="hx-exp">
          <p class="hx-exp__time">2021.10 — 2024.10</p>
          <div class="hx-exp__body">
            <h3>前端开发工程师</h3>
            <p class="hx-exp__org">北京医百科技有限公司 · 医疗数字化 SaaS</p>
            <p class="hx-exp__summary">主导前端架构升级与企业级通用能力建设，覆盖医疗 IM、SaaS、动态表单等，服务全国 20+ 医疗机构。</p>
            <ul>
              <li><strong>【微前端】</strong>引入 micro-app 重构医疗 SaaS 单体，业务解耦与独立部署，首屏加载平均降低 64%。</li>
              <li><strong>【医疗 IM】</strong>基于 WebSocket + Service Worker 重构即时通讯，日均 10 万+ 消息零丢包，支撑医患 / 医护沟通。</li>
              <li><strong>【组件与表单】</strong>动态表单配置平台与公共组件库封装为 NPM 包，接入 5+ 内部系统，减少约 70% 重复代码。</li>
            </ul>
            <div class="hx-chips">
              <span class="hx-chip">Vue3</span>
              <span class="hx-chip">micro-app</span>
              <span class="hx-chip">TypeScript</span>
              <span class="hx-chip">WebSocket</span>
              <span class="hx-chip">Nuxt</span>
            </div>
          </div>
        </article>

        <article class="hx-exp">
          <p class="hx-exp__time">2018.11 — 2021.09</p>
          <div class="hx-exp__body">
            <h3>前端开发工程师</h3>
            <p class="hx-exp__org">腾讯音乐（北京）有限公司 · 酷我 / 聚星直播</p>
            <p class="hx-exp__summary">服务酷我音乐、聚星直播等产品线，负责直播业务前端重构、跨端协议与后台管理系统。</p>
            <ul>
              <li><strong>【业务重构】</strong>直播间活动页 JSP → Vue，路由懒加载与代码分割，打包体积减少 80%，首屏提升 70%。</li>
              <li><strong>【跨端协议】</strong>牵头设计 H5 与原生客户端交互协议，标准化通信，支撑 5 场以上大型运营活动。</li>
              <li><strong>【审核后台】</strong>直播审核系统：HLS 分片播放、ECharts 看板、审核规则与 AES-256 敏感数据加密。</li>
            </ul>
            <div class="hx-chips">
              <span class="hx-chip">Vue</span>
              <span class="hx-chip">React</span>
              <span class="hx-chip">JSBridge</span>
              <span class="hx-chip">ECharts</span>
              <span class="hx-chip">videojs-hls</span>
            </div>
          </div>
        </article>

        <article class="hx-exp">
          <p class="hx-exp__time">2016.04 — 2018.10</p>
          <div class="hx-exp__body">
            <h3>前端开发工程师</h3>
            <p class="hx-exp__org">北京鲜易网络科技有限公司 · 生鲜 B2B</p>
            <p class="hx-exp__summary">聚焦生鲜 B2B 电商前端，独立负责微信商城核心模块与支付体验优化。</p>
            <ul>
              <li><strong>【微信商城】</strong>独立完成核心页面与微信支付 SDK 全流程集成，支付成功率 78% → 98%。</li>
              <li><strong>【体验优化】</strong>图片懒加载、Swiper 交互优化，解决移动端加载慢与卡顿；保障交易系统稳定性与兼容性。</li>
            </ul>
            <div class="hx-chips">
              <span class="hx-chip">Vue2</span>
              <span class="hx-chip">Mint-UI</span>
              <span class="hx-chip">Swiper</span>
              <span class="hx-chip">微信支付</span>
            </div>
          </div>
        </article>
      </div>

      <article class="hx-exp" style="margin-top:8px">
        <p class="hx-exp__time">2011 — 2015</p>
        <div class="hx-exp__body">
          <h3>河北大学 · 本科</h3>
          <p class="hx-exp__org">工商企业管理</p>
        </div>
      </article>
    </section>

    <section class="hx-section wrap" id="work">
      <div class="hx-section__head">
        <div>
          <p class="hx-section__index">04 — PROJECTS</p>
          <h2 class="hx-section__title">项目经历</h2>
        </div>
        <p class="hx-section__desc">统一登录、低代码 CMS、医疗表单 / IM / 微前端 / 官网，以及腾讯音乐与鲜易交付。</p>
      </div>
      <div class="hx-projects">
        <article class="hx-project">
          <div class="hx-project__meta">
            <span>通通智能 · 前端</span><span class="dot" aria-hidden="true"></span><span>2025.05 — 2025.08</span>
          </div>
          <h3>统一登录认证平台</h3>
          <p>为集团多业务线（电商 / 医疗 / 内容）打造统一登录，解决登录体系不互通、第三方 SDK 兼容差、响应慢，支撑日均 10 万+ 跨端登录。</p>
          <div class="hx-skill__tags" style="margin-bottom:14px">
            <span class="hx-tag hx-tag--hot">Lit</span>
            <span class="hx-tag hx-tag--hot">TypeScript</span>
            <span class="hx-tag">Web Components</span>
            <span class="hx-tag">Shadow DOM</span>
            <span class="hx-tag">Rollup</span>
          </div>
          <ul>
            <li>主导 Lit 架构选型与组件分层规范；开发登录弹窗、验证码组件，集成 3 家以上第三方登录 SDK</li>
            <li>攻克 Shadow DOM 下第三方 SDK 样式隔离与接口兼容；Rollup 按需加载，登录响应 200ms → 50ms（↑75%），验证成功率 95%</li>
            <li>多系统登录互通，减少各业务线重复开发约 60%；跨端登录体验满意度提升约 80%</li>
          </ul>
        </article>

        <article class="hx-project">
          <div class="hx-project__meta">
            <span>通通智能 · 前端</span><span class="dot" aria-hidden="true"></span><span>2025.01 — 2025.03</span>
          </div>
          <h3>企业级低代码 CMS 内容管理系统</h3>
          <p>为「真快乐」社交电商打造低代码 CMS，解决传统开发效率低、跨端适配难、业务迭代慢，支撑多业务线可视化搭建营销 / 内容页并快速发布。</p>
          <div class="hx-skill__tags" style="margin-bottom:14px">
            <span class="hx-tag hx-tag--hot">Vue</span>
            <span class="hx-tag">Element UI</span>
            <span class="hx-tag">Vue-draggable</span>
            <span class="hx-tag">JSON Schema</span>
            <span class="hx-tag">HTML2Canvas</span>
          </div>
          <ul>
            <li>主导可视化页面构建器：拖拽编辑、实时预览、属性配置面板与动态表单双向绑定</li>
            <li>基础组件库 + JSON Schema 定义属性与行为；动态表单引擎与模板创建 / 复用 / 版本管理 / 共享分发</li>
            <li>保障跨端兼容与组件化标准，缩短页面构建与内容更新周期，支撑多业务线搭建需求</li>
          </ul>
        </article>

        <article class="hx-project">
          <div class="hx-project__meta">
            <span>医百 · 前端</span><span class="dot" aria-hidden="true"></span><span>2023.05 — 2023.08</span>
          </div>
          <h3>医百 · 动态表单</h3>
          <p>可复用动态表单方案，解决医疗业务表单重复开发、配置繁琐、校验不规范，覆盖多类医疗业务场景。</p>
          <div class="hx-skill__tags" style="margin-bottom:14px">
            <span class="hx-tag hx-tag--hot">Vue3</span>
            <span class="hx-tag hx-tag--hot">TypeScript</span>
            <span class="hx-tag">Element Plus</span>
            <span class="hx-tag">Zod</span>
            <span class="hx-tag">Rollup</span>
          </div>
          <ul>
            <li>负责整体架构与公共组件库；可视化表单配置器 + JSON Schema 映射字段，适配医疗多样化表单</li>
            <li>集成 Zod 强类型校验与跨字段联动；Rollup 封装 NPM 私服包，按需引入与 Tree-Shaking，接入多个内部系统</li>
          </ul>
        </article>

        <article class="hx-project">
          <div class="hx-project__meta">
            <span>医百 · 前端负责人</span><span class="dot" aria-hidden="true"></span><span>2023.02 — 2023.04</span>
          </div>
          <h3>医百 · 导播台展示官网</h3>
          <p>医疗会议 / 直播 / 导播一体化品牌官网，解决首屏慢、SEO 差、模块耦合高。</p>
          <div class="hx-skill__tags" style="margin-bottom:14px">
            <span class="hx-tag hx-tag--hot">Nuxt</span>
            <span class="hx-tag">Vue3</span>
            <span class="hx-tag">Element Plus</span>
            <span class="hx-tag">Pinia</span>
          </div>
          <ul>
            <li>主导 Nuxt SSR 选型与公共模块；CDN 预加载 + 动态路由微加载；Pinia 重构全局状态</li>
            <li>首屏 3.8s → 1.2s，SEO 收录率提升 90%；日均访问 5 万+，成为核心获客渠道</li>
          </ul>
        </article>

        <article class="hx-project">
          <div class="hx-project__meta">
            <span>医百 · 核心开发</span><span class="dot" aria-hidden="true"></span><span>2022.10 — 2023.01</span>
          </div>
          <h3>医百 · IM 智能即时通讯</h3>
          <p>医疗机构专属 IM，解决医护 / 医患沟通延迟、丢包与数据隐私问题，支撑日常沟通与紧急诊疗。</p>
          <div class="hx-skill__tags" style="margin-bottom:14px">
            <span class="hx-tag hx-tag--hot">WebSocket</span>
            <span class="hx-tag">Service Worker</span>
            <span class="hx-tag">IndexedDB</span>
          </div>
          <ul>
            <li>聊天核心能力 + IM SDK 私服；WebSocket 心跳重连、Service Worker 离线推送、IndexedDB 本地缓存</li>
            <li>TLS + 令牌动态验证；日均 10 万+ 消息零丢包，覆盖 20+ 合作医疗机构</li>
          </ul>
        </article>

        <article class="hx-project">
          <div class="hx-project__meta">
            <span>医百 · 核心开发</span><span class="dot" aria-hidden="true"></span><span>2022.04 — 2022.10</span>
          </div>
          <h3>医百 SaaS · 租户前台</h3>
          <p>医疗健康 SaaS 租户前台，解决单体首屏慢、模块迭代难、定制化效率低，支撑全国百余家机构个性化需求。</p>
          <div class="hx-skill__tags" style="margin-bottom:14px">
            <span class="hx-tag hx-tag--hot">Vue3</span>
            <span class="hx-tag hx-tag--hot">micro-app</span>
            <span class="hx-tag">Element Plus</span>
          </div>
          <ul>
            <li>推动 micro-app 落地，完成核心业务拆分与独立部署；解决应用通信、样式隔离、路由跳转</li>
            <li>首屏 4.2s → 1.5s，公共组件复用率约 90%，支持 100+ 机构个性化配置</li>
          </ul>
        </article>

        <article class="hx-project">
          <div class="hx-project__meta">
            <span>腾讯音乐 · 前端</span><span class="dot" aria-hidden="true"></span><span>2019.08 — 2019.11</span>
          </div>
          <h3>腾讯音乐 · 直播后台管理系统</h3>
          <p>酷我 / 聚星直播审核后台，解决人工审核繁琐、视频流占 CPU 高、敏感数据易泄露等问题。</p>
          <div class="hx-skill__tags" style="margin-bottom:14px">
            <span class="hx-tag hx-tag--hot">Vue</span>
            <span class="hx-tag">videojs-hls</span>
            <span class="hx-tag">ECharts</span>
            <span class="hx-tag">AES-256</span>
          </div>
          <ul>
            <li>集成 videojs-contrib-hls 做视频流分片播放，降低主线程 CPU 占用</li>
            <li>ECharts 直播数据看板；审核规则引擎 + AES-256 敏感数据加密</li>
          </ul>
        </article>

        <article class="hx-project">
          <div class="hx-project__meta">
            <span>腾讯音乐 · 前端</span><span class="dot" aria-hidden="true"></span><span>2019.03 — 2019.09</span>
          </div>
          <h3>腾讯音乐 · 周期娱乐榜</h3>
          <p>酷我周期娱乐榜老旧 JSP 重构，解决打包体积大、加载慢、维护成本高，支撑大型运营活动。</p>
          <div class="hx-skill__tags" style="margin-bottom:14px">
            <span class="hx-tag hx-tag--hot">Vue MPA</span>
            <span class="hx-tag">React</span>
            <span class="hx-tag">Webpack</span>
            <span class="hx-tag">CDN</span>
          </div>
          <ul>
            <li>JSP → Vue MPA，构建优化、代码分割与 CDN；适配 PC / H5</li>
            <li>活动页访问速度提升约 70%，停留时长增加约 30%，支撑 5+ 大型运营活动</li>
          </ul>
        </article>

        <article class="hx-project">
          <div class="hx-project__meta">
            <span>鲜易 · 前端</span><span class="dot" aria-hidden="true"></span><span>2016.05 — 2016.09</span>
          </div>
          <h3>鲜易网 · 微信商城</h3>
          <p>生鲜 B2B 微信商城：商品展示与微信支付全流程，解决支付繁琐、加载慢、成功率低，提升订单转化。</p>
          <div class="hx-skill__tags" style="margin-bottom:14px">
            <span class="hx-tag hx-tag--hot">Vue2</span>
            <span class="hx-tag">Mint-UI</span>
            <span class="hx-tag">Swiper</span>
            <span class="hx-tag">微信支付 SDK</span>
          </div>
          <ul>
            <li>独立完成核心页面与支付集成；LocalStorage 缓存减少重复请求；支付成功率 78% → 98%</li>
            <li>图片懒加载 / Swiper 交互优化；攻克多机型、微信版本兼容与支付回调问题</li>
          </ul>
        </article>
      </div>
    </section>

    <section class="wrap" id="contact">
      <div class="hx-contact">
        <h2>如果你想聊聊</h2>
        <p>
          正在找北京的前端岗位。微前端、性能、组件工程化、IM / 登录中台 ——
          简历与 PDF 里的数字都能在面试里展开讲。
        </p>
        <div class="hx-contact__row">
          <a class="hx-btn hx-btn--primary" href="mailto:2653586693@qq.com">发邮件</a>
          <a class="hx-btn hx-btn--ghost" href="tel:13261559984">打电话</a>
          <a class="hx-btn hx-btn--ghost no-print" href="/hxl-resume.pdf" download="胡新磊简历.pdf">下载 PDF</a>
          <button class="hx-btn hx-btn--ghost no-print" type="button" id="hx-copy-mail">复制邮箱</button>
        </div>
        <div class="hx-contact__facts">
          <span>求职意向：<strong>前端开发工程师</strong></span>
          <span>期望城市：<strong>北京</strong></span>
          <span>经验：<strong>10 年</strong></span>
        </div>
      </div>
      <p class="hx-footer">
        <span>© 胡新磊 · Frontend Resume</span>
        <span>synced from 胡新磊简历.pdf</span>
      </p>
    </section>
  </main>
</div>
</template>

<script>
export default {
  name: 'HxResume',
  mounted () {
    document.documentElement.classList.add('hx-resume-page')
    this.boot()
  },
  beforeDestroy () {
    document.documentElement.classList.remove('hx-resume-page')
    if (this._onScroll) window.removeEventListener('scroll', this._onScroll)
    if (this._raf) cancelAnimationFrame(this._raf)
  },
  methods: {
    printPage () { window.print() },
    boot () {
      const root = this.$el
      const nav = root.querySelector('#hx-nav')
      const links = nav ? nav.querySelectorAll('.hx-nav__links a') : []
      const sections = ['strengths', 'skills', 'experience', 'work', 'contact']
        .map(id => document.getElementById(id))
        .filter(Boolean)

      this._onScroll = () => {
        if (this._raf) return
        this._raf = requestAnimationFrame(() => {
          this._raf = null
          if (nav) nav.classList.toggle('is-stuck', window.scrollY > 8)
          let current = ''
          const y = window.scrollY + 96
          sections.forEach(sec => { if (sec.offsetTop <= y) current = sec.id })
          Array.prototype.forEach.call(links, a => {
            a.classList.toggle('is-active', a.getAttribute('href') === '#' + current)
          })
        })
      }
      window.addEventListener('scroll', this._onScroll, { passive: true })
      this._onScroll()

      const copyBtn = root.querySelector('#hx-copy-mail')
      if (copyBtn && !copyBtn.getAttribute('data-bound')) {
        copyBtn.setAttribute('data-bound', '1')
        copyBtn.addEventListener('click', () => {
          const mail = '2653586693@qq.com'
          const done = () => {
            const old = copyBtn.textContent
            copyBtn.textContent = '已复制'
            setTimeout(() => { copyBtn.textContent = old }, 1600)
          }
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(mail).then(done).catch(done)
          } else done()
        })
      }
    }
  }
}
</script>

<style>
/* Hide VuePress chrome when resume is embedded as a page */
html.hx-resume-page .sidebar,
html.hx-resume-page .sidebar-button,
html.hx-resume-page .page-edit,
html.hx-resume-page .page-nav,
html.hx-resume-page .navbar {
  display: none !important;
}
html.hx-resume-page .page,
body:has(.hx) .page {
  padding: 0 !important;
}
html.hx-resume-page .content,
body:has(.hx) .content {
  max-width: none !important;
  padding: 0 !important;
  margin: 0 !important;
}
/* kill VuePress .content > :first-child { margin-top: 3.6rem } */
html.hx-resume-page .content > :first-child,
html.hx-resume-page .content .hx,
.content > .hx,
.content .hx {
  margin-top: 0 !important;
  padding-top: 0 !important;
}

/* Align with homepage stone-paper palette (方寸). */
.hx {
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
  --bg: #ebe8e2;
  --bg-deep: #e4e0d8;
  --surface: #f7f4ee;
  --paper: #f2efe9;
  --ink: #1a1814;
  --ink-2: #5a554c;
  --muted: #8a8478;
  --line: rgba(26, 24, 20, 0.12);
  --accent: #8f7348;
  --accent-ink: #6a5430;
  --accent-soft: rgba(143, 115, 72, 0.14);
  --signal: #b54a3c;
  --glow-a: rgba(180, 150, 100, 0.16);
  --glow-b: rgba(100, 130, 140, 0.08);
  --font-display: "Songti SC", "STSong", "SimSun", "Noto Serif CJK SC", "Source Han Serif SC", serif;
  --font-sans: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif;
  --font-mono: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
  --container: 1080px;
  --radius: 18px;
  --shadow: 0 1px 2px rgba(26, 24, 20, 0.04), 0 24px 48px -28px rgba(26, 24, 20, 0.22);

  position: relative;
  width: 100%;
  margin: 0;
  min-height: 100vh;
  background: var(--bg);
  color: var(--ink);
  font-family: var(--font-sans);
  font-size: 16px;
  line-height: 1.7;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}
.hx::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  background:
    radial-gradient(58% 42% at 86% 6%, var(--glow-a), transparent 64%),
    radial-gradient(44% 38% at 10% 58%, var(--glow-b), transparent 72%),
    linear-gradient(180deg, #f2efe9 0%, #ebe8e2 48%, #e4e0d8 100%);
}
/* exclude sticky nav — blanket relative kills sticky */
.hx > *:not(.hx-nav) {
  position: relative;
  z-index: 1;
}
.hx-nav {
  z-index: 40;
}
.hx *,
.hx *::before,
.hx *::after {
  box-sizing: border-box;
}
.hx a,
.hx a:link,
.hx a:visited,
.hx a:hover,
.hx a:focus,
.hx a:active,
.hx a:focus-visible,
.content .hx a,
.content .hx a:link,
.content .hx a:visited,
.content .hx a:hover,
.content .hx a:focus,
.content .hx a:active,
.content .hx a:focus-visible {
  color: inherit;
  text-decoration: none !important;
  outline: none;
}

/* beat VuePress .content a color */
.content .hx a.hx-btn--primary,
.hx a.hx-btn--primary {
  background: var(--ink) !important;
  color: var(--paper) !important;
}
.content .hx a.hx-btn--primary:hover,
.hx a.hx-btn--primary:hover {
  background: var(--accent-ink) !important;
  color: #fff !important;
}
.content .hx a.hx-btn--ghost,
.hx a.hx-btn--ghost,
.content .hx button.hx-btn--ghost {
  color: var(--ink) !important;
  background: transparent;
}
.content .hx .hx-hero__meta a,
.hx .hx-hero__meta a {
  color: var(--ink-2) !important;
}
.content .hx .hx-hero__meta a:hover,
.hx .hx-hero__meta a:hover {
  color: var(--accent-ink) !important;
}
.content .hx .hx-project__links a,
.hx .hx-project__links a {
  color: var(--accent-ink) !important;
}
.content .hx .hx-contact a.hx-btn--primary,
.hx .hx-contact a.hx-btn--primary {
  background: var(--paper) !important;
  color: var(--ink) !important;
}
.content .hx .hx-contact a.hx-btn--ghost,
.hx .hx-contact a.hx-btn--ghost,
.content .hx .hx-contact button.hx-btn--ghost {
  color: var(--paper) !important;
  border-color: rgba(242, 239, 233, 0.28);
}
.content .hx .hx-contact__facts a,
.hx .hx-contact__facts a {
  color: var(--paper) !important;
}
.content .hx .hx-nav__links a,
.hx .hx-nav__links a,
.content .hx .hx-nav__text,
.hx .hx-nav__text {
  color: var(--ink-2) !important;
}
.content .hx .hx-nav__links a.is-active,
.hx .hx-nav__links a.is-active,
.content .hx .hx-nav__links a:hover,
.hx .hx-nav__links a:hover,
.content .hx .hx-nav__text:hover,
.hx .hx-nav__text:hover {
  color: var(--accent-ink) !important;
}
.content .hx .hx-nav__actions a.hx-btn--primary,
.hx .hx-nav__actions a.hx-btn--primary {
  background: var(--ink) !important;
  color: var(--paper) !important;
}
.hx ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
.hx p,
.hx h1,
.hx h2,
.hx h3 {
  margin: 0;
}
.hx .wrap {
  width: 100%;
  max-width: var(--container);
  margin-inline: auto;
  padding-inline: clamp(18px, 4vw, 36px);
}

/* sticky top — full-bleed bar, content stays in .wrap */
.hx-nav {
  position: sticky;
  top: 0;
  z-index: 40;
  width: 100%;
  background: linear-gradient(180deg, rgba(235, 232, 226, 0.96) 55%, rgba(235, 232, 226, 0.82) 100%);
  border-bottom: 1px solid transparent;
  transition: border-color 0.2s, background 0.2s, box-shadow 0.2s;
}
.hx-nav.is-stuck {
  border-bottom-color: var(--line);
  background: rgba(247, 244, 238, 0.94);
  box-shadow: 0 8px 24px -20px rgba(26, 24, 20, 0.22);
}
.hx-nav__inner {
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.hx-nav__text {
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-2) !important;
  padding: 6px 4px;
  transition: color 0.15s;
}
.hx-nav__text:hover {
  color: var(--accent-ink) !important;
}
.hx-nav__actions .hx-btn--primary {
  box-shadow: none;
}
.hx-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  letter-spacing: 0.01em;
}
.hx-brand__mark {
  width: 32px;
  height: 32px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  background: var(--accent);
  color: var(--paper);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  box-shadow: 0 0 0 1px rgba(143, 115, 72, 0.4), 0 8px 20px -10px var(--accent);
}
.hx-brand__text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
  font-size: 14px;
}
.hx-brand__text small {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  color: var(--muted);
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.hx-nav__links {
  display: none;
  gap: 4px;
}
@media (min-width: 860px) {
  .hx-nav__links {
    display: flex;
  }
}
.hx-nav__links a {
  padding: 8px 12px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-2);
  transition: background 0.2s, color 0.2s;
}
.hx-nav__links a:hover,
.hx-nav__links a.is-active {
  background: var(--accent-soft);
  color: var(--accent-ink);
}
.hx-nav__actions {
  display: flex;
  align-items: center;
  gap: 8px;
}
.hx-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 0;
  cursor: pointer;
  font: inherit;
  font-weight: 650;
  border-radius: 999px;
  padding: 11px 18px;
  transition: transform 0.2s, background 0.2s, box-shadow 0.2s, color 0.2s;
}
.hx-btn:hover {
  transform: translateY(-1px);
}
.hx-btn--primary {
  background: var(--ink);
  color: var(--paper);
  box-shadow: 0 10px 28px -14px rgba(26, 24, 20, 0.55);
}
.hx-btn--primary:hover {
  background: var(--accent-ink);
}
.hx-btn--ghost {
  background: transparent;
  color: var(--ink);
  border: 1px solid var(--line);
}
.hx-btn--ghost:hover {
  border-color: var(--accent);
  background: var(--accent-soft);
}
.hx-btn--sm {
  padding: 8px 14px;
  font-size: 13px;
}

/* hero */
.hx-hero {
  padding: clamp(14px, 3vw, 40px) 0 clamp(32px, 6vw, 64px);
}
.hx-hero__frame {
  position: relative;
  padding: clamp(22px, 4vw, 36px);
  border: 1px solid var(--line);
  border-radius: 28px;
  background:
    linear-gradient(90deg, var(--accent) 0 4px, transparent 4px),
    var(--surface);
  overflow: hidden;
  box-shadow: var(--shadow);
}
.hx-hero__mark {
  position: absolute;
  right: clamp(8px, 3vw, 28px);
  top: 50%;
  transform: translateY(-55%);
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(120px, 22vw, 220px);
  font-weight: 800;
  line-height: 0.8;
  letter-spacing: -0.06em;
  color: rgba(143, 115, 72, 0.12);
  pointer-events: none;
  user-select: none;
}
.hx-hero__top {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 20px;
  margin-bottom: 16px;
}
.hx-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 600;
  color: var(--accent-ink);
}
.hx-eyebrow__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--signal);
  animation: hx-pulse 1.8s ease-out infinite;
}
@keyframes hx-pulse {
  0% { box-shadow: 0 0 0 0 rgba(181, 74, 60, 0.45); }
  70% { box-shadow: 0 0 0 10px rgba(181, 74, 60, 0); }
  100% { box-shadow: 0 0 0 0 rgba(181, 74, 60, 0); }
}
.hx-hero__stats {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 14px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--muted);
}
.hx-hero__name {
  position: relative;
  margin: 0;
  max-width: max-content;
  padding-bottom: 2px;
  font-family: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", var(--font-sans);
  font-weight: 500;
  font-size: clamp(32px, 5.2vw, 44px);
  line-height: 1.28;
  letter-spacing: 0.22em;
  color: var(--accent-ink);
}
.hx-hero__en {
  position: relative;
  margin: 6px 0 0;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted);
}
.hx-hero__pitch {
  position: relative;
  margin: 18px 0 0;
  max-width: 46ch;
  color: var(--ink-2);
  font-size: 15px;
  line-height: 1.75;
}
.hx-hero__row {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px 20px;
  margin-top: 22px;
  padding-top: 18px;
  border-top: 1px solid var(--line);
}
.hx-hero__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.hx-hero__tags span {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  padding: 5px 0;
  color: var(--ink);
  border-bottom: 2px solid var(--accent);
}
.hx-hero__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 16px;
  font-size: 13px;
}
.hx-hero__meta a {
  font-weight: 700;
  color: var(--ink) !important;
  opacity: 0.72;
}
.hx-hero__meta a:hover {
  opacity: 1;
  color: var(--accent-ink) !important;
}

.hx-rail {
  list-style: none;
  margin: 18px 0 0;
  padding: 0;
  display: grid;
  gap: 10px;
  grid-template-columns: 1fr 1fr;
}
@media (min-width: 800px) {
  .hx-rail {
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
  }
}
.hx-rail li {
  display: grid;
  gap: 6px;
  padding: 16px 14px;
  border-radius: 16px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-top: 3px solid var(--accent);
  transition: transform 0.2s, box-shadow 0.2s;
}
.hx-rail li:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow);
}
.hx-rail time {
  font-family: var(--font-display);
  font-size: 28px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.04em;
  color: var(--accent);
}
.hx-rail strong {
  font-size: 15px;
  font-weight: 750;
}
.hx-rail span {
  font-size: 12px;
  color: var(--muted);
}

/* sections */
.hx-section {
  padding: 28px 0 64px;
}
.hx-section__head {
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  justify-content: space-between;
  gap: 12px 24px;
  margin-bottom: 28px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--line);
}
.hx-section__index {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--accent-ink);
  letter-spacing: 0.14em;
}
.hx-section__title {
  font-family: var(--font-display);
  font-size: clamp(28px, 4vw, 40px);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.1;
}
.hx-section__desc {
  max-width: 42ch;
  color: var(--muted);
  font-size: 14px;
}

/* strengths */
.hx-strengths {
  display: grid;
  gap: 14px;
}
@media (min-width: 800px) {
  .hx-strengths {
    grid-template-columns: 1fr 1fr;
  }
  .hx-strengths article:first-child {
    grid-column: 1 / -1;
  }
}
.hx-strength {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 22px 22px 20px;
  transition: border-color 0.25s, transform 0.25s, box-shadow 0.25s;
}
.hx-strength:hover {
  border-color: color-mix(in srgb, var(--accent) 45%, var(--line));
  transform: translateY(-2px);
  box-shadow: var(--shadow);
}
.hx-strength__num {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--accent-ink);
  margin-bottom: 10px;
}
.hx-strength h3 {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.02em;
  margin-bottom: 8px;
}
.hx-strength p {
  color: var(--ink-2);
  font-size: 14.5px;
}
.hx-metric {
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
  margin-top: 12px;
  padding: 6px 10px;
  border-radius: 8px;
  background: var(--accent-soft);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 600;
  color: var(--accent-ink);
}

/* skills */
.hx-skills {
  display: grid;
  gap: 12px;
}
@media (min-width: 760px) {
  .hx-skills {
    grid-template-columns: repeat(2, 1fr);
  }
}
.hx-skill {
  border: 1px solid var(--line);
  border-radius: 16px;
  background: color-mix(in srgb, var(--surface) 88%, white);
  padding: 18px 18px 16px;
}
.hx-skill__top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 12px;
}
.hx-skill__top h3 {
  font-size: 16px;
  font-weight: 700;
}
.hx-skill__top span {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--muted);
  letter-spacing: 0.04em;
}
.hx-skill__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 12px;
}
.hx-tag {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  padding: 4px 8px;
  border-radius: 6px;
  background: rgba(26, 24, 20, 0.06);
  color: var(--ink-2);
}
.hx-tag--hot {
  background: var(--accent-soft);
  color: var(--accent-ink);
  font-weight: 600;
}
.hx-skill ul {
  display: grid;
  gap: 6px;
}
.hx-skill li {
  position: relative;
  padding-left: 14px;
  font-size: 13.5px;
  color: var(--ink-2);
}
.hx-skill li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0.55em;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
}

/* experience */
.hx-exp-rail {
  position: relative;
  display: grid;
  gap: 0;
}
.hx-exp-rail::before {
  content: "";
  position: absolute;
  left: 11px;
  top: 8px;
  bottom: 8px;
  width: 2px;
  background: linear-gradient(180deg, var(--accent), #a88858, var(--signal));
  opacity: 0.4;
}
@media (min-width: 720px) {
  .hx-exp-rail::before {
    left: 119px;
  }
}
.hx-exp {
  position: relative;
  padding: 0 0 36px 36px;
}
@media (min-width: 720px) {
  .hx-exp {
    display: grid;
    grid-template-columns: 108px 1fr;
    gap: 24px;
    padding-left: 0;
  }
}
.hx-exp::before {
  content: "";
  position: absolute;
  left: 5px;
  top: 8px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--surface);
  border: 3px solid var(--accent);
  box-shadow: 0 0 0 4px var(--accent-soft);
  z-index: 1;
}
@media (min-width: 720px) {
  .hx-exp::before {
    left: 113px;
  }
}
.hx-exp__time {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--muted);
  padding-top: 4px;
}
.hx-exp__body {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 20px 20px 16px;
}
.hx-exp__body h3 {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.02em;
  margin-bottom: 4px;
}
.hx-exp__org {
  font-size: 14px;
  color: var(--ink-2);
  margin-bottom: 10px;
}
.hx-exp__summary {
  font-size: 14px;
  color: var(--muted);
  margin-bottom: 14px;
}
.hx-exp__body ul {
  display: grid;
  gap: 10px;
  margin-bottom: 14px;
}
.hx-exp__body li {
  font-size: 14px;
  color: var(--ink-2);
  padding-left: 0;
}
.hx-exp__body li strong {
  color: var(--ink);
  font-weight: 700;
}
.hx-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.hx-chip {
  font-family: var(--font-mono);
  font-size: 11px;
  padding: 4px 8px;
  border-radius: 999px;
  border: 1px solid var(--line);
  color: var(--ink-2);
}

/* projects */
.hx-projects {
  display: grid;
  gap: 16px;
}
.hx-project {
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--surface);
  padding: 22px;
  overflow: hidden;
  position: relative;
}
.hx-project::after {
  content: "";
  position: absolute;
  right: -40px;
  top: -40px;
  width: 140px;
  height: 140px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--glow-a), transparent 70%);
  pointer-events: none;
}
.hx-project__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 14px;
  align-items: center;
  margin-bottom: 10px;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--muted);
  letter-spacing: 0.04em;
}
.hx-project__meta .dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--line);
}
.hx-project h3 {
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 750;
  letter-spacing: -0.02em;
  margin-bottom: 8px;
  position: relative;
}
.hx-project > p {
  color: var(--ink-2);
  font-size: 14.5px;
  max-width: 70ch;
  margin-bottom: 14px;
  position: relative;
}
.hx-project ul {
  display: grid;
  gap: 8px;
  margin-bottom: 14px;
  position: relative;
}
.hx-project li {
  font-size: 14px;
  color: var(--ink-2);
}
.hx-project li::before {
  content: "→ ";
  color: var(--accent-ink);
  font-family: var(--font-mono);
  font-weight: 600;
}
.hx-project__links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  position: relative;
}
.hx-project__links a {
  font-size: 13px;
  font-weight: 650;
  color: var(--accent-ink);
  border-bottom: 1px solid color-mix(in srgb, var(--accent) 40%, transparent);
}
.hx-project__links a:hover {
  color: var(--ink);
}

/* contact */
.hx-contact {
  margin-bottom: 48px;
  border-radius: 24px;
  padding: clamp(22px, 4vw, 40px);
  background:
    linear-gradient(135deg, rgba(143, 115, 72, 0.38), rgba(42, 36, 24, 0.2)),
    var(--ink);
  color: var(--paper);
  box-shadow: var(--shadow);
}
.hx-contact h2 {
  font-family: var(--font-display);
  font-size: clamp(22px, 3.2vw, 32px);
  font-weight: 700;
  letter-spacing: 0.02em;
  margin-bottom: 8px;
}
.hx-contact p {
  max-width: 48ch;
  font-size: 14px;
  line-height: 1.65;
  color: rgba(242, 239, 233, 0.78);
  margin-bottom: 18px;
}
.hx-contact__row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}
.hx-contact .hx-btn--primary {
  background: var(--paper);
  color: var(--ink);
}
.hx-contact .hx-btn--ghost {
  border-color: rgba(242, 239, 233, 0.28);
  color: var(--paper);
}
.hx-contact .hx-btn--ghost:hover {
  background: rgba(242, 239, 233, 0.1);
  border-color: var(--paper);
}
.hx-contact__facts {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 16px;
  font-size: 12px;
  color: rgba(242, 239, 233, 0.7);
}
.hx-contact__facts strong {
  color: var(--paper);
  font-weight: 650;
}

/*
 * H5 polish — compact & refined across the resume (nav / hero / sections / CTA).
 * Keep desktop scale; narrow screens never inherit desktop shout sizes.
 */
@media (max-width: 720px) {
  .hx {
    font-size: 15px;
  }

  .hx .wrap {
    padding-inline: 14px;
  }

  .hx-nav__inner {
    height: 44px;
    gap: 8px;
  }

  .hx-brand {
    gap: 8px;
  }

  .hx-brand__mark {
    width: 26px;
    height: 26px;
    border-radius: 8px;
    font-size: 9px;
  }

  .hx-brand__text {
    font-size: 13px;
  }

  .hx-brand__text small {
    font-size: 9px;
  }

  .hx-nav__actions {
    gap: 6px;
  }

  .hx-nav__text {
    font-size: 11px !important;
    padding: 4px 2px;
  }

  /* all pills share one compact size on H5 */
  .hx .hx-btn,
  .hx a.hx-btn,
  .hx button.hx-btn,
  .hx-nav .hx-btn,
  .hx-nav a.hx-btn,
  .hx-contact .hx-btn,
  .hx-contact a.hx-btn,
  .hx-contact button.hx-btn {
    padding: 5px 10px !important;
    font-size: 11px !important;
    font-weight: 600;
    line-height: 1.2;
    min-height: 0;
    gap: 4px;
    transform: none !important;
    box-shadow: none !important;
  }

  .hx-btn--sm {
    padding: 5px 10px !important;
    font-size: 11px !important;
  }

  .hx-hero {
    padding: 8px 0 24px;
  }

  .hx-hero__frame {
    border-radius: 16px;
    padding: 16px 14px !important;
  }

  .hx-hero__mark {
    font-size: 96px !important;
    right: 4px;
  }

  .hx-hero__name {
    font-size: 26px !important;
    letter-spacing: 0.16em;
  }

  .hx-hero__en {
    font-size: 10px;
  }

  .hx-hero__pitch {
    margin-top: 12px;
    font-size: 13px;
    line-height: 1.6;
  }

  .hx-hero__row {
    margin-top: 14px;
    padding-top: 12px;
    gap: 10px;
  }

  .hx-hero__tags {
    gap: 8px 12px;
  }

  .hx-hero__tags span {
    font-size: 12px;
    padding: 3px 0;
  }

  .hx-hero__meta {
    font-size: 12px;
    gap: 8px 12px;
  }

  .hx-rail {
    margin-top: 12px;
    gap: 8px;
  }

  .hx-rail li {
    padding: 12px 10px;
    border-radius: 12px;
  }

  .hx-rail time {
    font-size: 20px !important;
  }

  .hx-rail strong {
    font-size: 13px;
  }

  .hx-rail span {
    font-size: 11px;
  }

  .hx-section {
    padding: 18px 0 36px;
  }

  .hx-section__head {
    margin-bottom: 16px;
    padding-bottom: 10px;
    gap: 8px 12px;
  }

  .hx-section__title {
    font-size: 22px !important;
    font-weight: 700;
    letter-spacing: 0.02em;
  }

  .hx-section__desc {
    font-size: 12px;
  }

  .hx-section__index {
    font-size: 10px;
  }

  .hx-strength,
  .hx-exp__body,
  .hx-project {
    border-radius: 14px;
    padding: 14px 14px 12px !important;
  }

  .hx-strength h3,
  .hx-exp__body h3 {
    font-size: 16px !important;
  }

  .hx-project h3 {
    font-size: 18px !important;
  }

  .hx-project > p,
  .hx-exp__body li,
  .hx-project li,
  .hx-skill li {
    font-size: 13px !important;
  }

  .hx-chip {
    font-size: 10px;
    padding: 3px 6px;
  }

  .hx-contact {
    margin-bottom: 28px;
    border-radius: 16px;
    padding: 16px 14px 14px;
  }

  .hx-contact h2 {
    font-size: 20px !important;
    font-weight: 650;
    letter-spacing: 0.04em;
    margin-bottom: 6px;
  }

  .hx-contact p {
    font-size: 13px;
    line-height: 1.55;
    margin-bottom: 12px;
  }

  .hx-contact__row {
    gap: 6px;
    margin-bottom: 10px;
  }

  .hx-contact__facts {
    font-size: 11px;
    gap: 6px 12px;
  }

  .hx-footer {
    padding-bottom: max(28px, env(safe-area-inset-bottom));
    font-size: 10px;
  }
}

.hx-footer {
  padding: 0 0 40px;
  font-size: 12px;
  color: var(--muted);
  font-family: var(--font-mono);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
}

@media print {
  .sidebar,
  .navbar,
  .hx-nav__actions,
  .no-print {
    display: none !important;
  }
  .hx {
    width: 100%;
    margin: 0;
    background: #fff;
  }
  .hx-nav {
    position: static;
  }
  .hx-strength,
  .hx-exp__body,
  .hx-project {
    break-inside: avoid;
    box-shadow: none;
  }
  .hx-contact {
    background: #111 !important;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hx-eyebrow__dot {
    animation: none !important;
  }
}
</style>
