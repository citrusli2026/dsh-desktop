/* dsh-desktop 官网纯数据层 (ESM, 无 DOM):文案字典、资产分类、复合版本拆分、
   格式化与 GitHub API 载荷归一化。app.js (渲染/交互) 与 scripts/check-site.mjs
   (完整性校验) 都从这里导入,避免站点唯一的测试 seam 退化为正则刮取。 */

/* ══ 文案字典 ══════════════════════════════════════ */
export var I18N = {
  zh: {
    'a11y.skip': '跳到主要内容',
    'a11y.menuOpen': '打开导航', 'a11y.menuClose': '关闭导航',
      'brand.community': '社区版',
    'nav.workflow': '产品定位', 'nav.showcase': '实拍展示', 'nav.features': '核心能力', 'nav.version': '版本信息', 'nav.faq': '帮助支持', 'nav.why': '为何桌面版', 'nav.install': '安装指南', 'nav.cta': '立即下载',
    'hero.h1': 'DeepSeek Harness<br />桌面版，可靠的 <em>本地桌面应用</em>。',
    'hero.sub': '社区维护的 DeepSeek Harness 桌面版：开箱即用。自带运行时、独立数据目录、桌面入口和恢复路径；只增强桌面体验，不改写 Agent 与模型逻辑；对内核仅有两处受版本约束的窄补丁（会话回收站、登录弹窗兜底），见更新日志。',
    'hero.cta': '下载桌面版',
    'hero.ctaMobile': '在电脑上下载',
    'hero.secondary': '它和命令行有什么不同 →',
    'hero.meta': '无需 Node.js',
    'hero.preview': '本地运行时已就绪',
    'hero.downloads': '↓{n}次下载 · GitHub + GitCode',
    'hero.highlightPlugin.label': '插件市场', 'hero.highlightPlugin.value': '社区插件，按需安装', 'hero.highlightPlugin.note': '不进安装包，先装市场再由你选择。',
    'hero.highlightBalance.label': '账户余额', 'hero.highlightBalance.value': '托盘里直接查看', 'hero.highlightBalance.note': '有可用 API Key 时，在托盘与桌面设置中显示。',
    'hero.highlightCore.note': '内置内核，更新失败可回到稳定版本。',
    'trust.local': 'Loopback 本地运行', 'trust.isolated': '默认独立数据目录',
    'trust.guarded': '沙箱隔离，权限默认最小', 'trust.verifiable': '公开 CI 与真实应用测试',
    'wf.marker': '产品定位', 'wf.title': '官方 Harness，原样跑进桌面窗口',
    'wf.lead': '桌面壳负责安装、启动、恢复和入口；Agent、会话、工具、模型仍由官方 Harness 负责。',
    'wf.s1.title': '开箱即用', 'wf.s1.body': '内置 Node.js 与依赖，安装后直接启动。',
    'wf.s2.title': '本地且隔离', 'wf.s2.body': '默认只在本机通信；只有你主动开启局域网代理时才会监听局域网；数据默认放在独立的 ~/.dsh-desktop。',
    'wf.s3.title': '出错可恢复', 'wf.s3.body': '安全模式隔离坏插件；错误页可一键升级或禁用可疑插件。',
    'wf.adds.label': '桌面壳负责', 'wf.keeps.label': 'Harness 继续负责',
    'wf.adds': '<li>窗口、托盘、快捷键与通知</li><li>运行时封装、进程守护与更新</li><li>安全模式、诊断与权限边界</li>',
    'wf.keeps': '<li>Agent、会话、工具与模型</li><li>官方 WebUI 与插件行为</li><li>账户配置与官方设置</li>',
    'ext.marker': '扩展功能',
    'ext.title': '扫码，把 Harness 带到手机或平板',
    'ext.body': '从「桌面工具」启动局域网 Web 代理，手机与电脑同网后扫码即可进入 Harness。',
    'ext.note': '不需要单独的 Android / iOS 应用。',
    'ext.feishu': '打开「设置 → 飞书连接」或「桌面工具 → 连接 → 飞书连接」：扫码保存应用后再显式开启 cc-connect，可编辑降噪设置、关闭连接或移除本地配置。',
    'notify.marker': '桌面通知',
    'notify.title': '任务完成或需要你确认时，通知你一声',
    'notify.body': '窗口未聚焦或收进托盘时，通知会话完成、失败、停止或等待确认。点击即可唤回工作区。',
    'notify.steps': '<li>窗口未聚焦或隐藏在托盘时弹出系统通知</li><li>点击通知，直接显示并聚焦 dsh-desktop 窗口</li><li>在设置 → 桌面设置中随时关闭；配置只保存在本机</li>',
    'notify.note': '不读取屏幕、不做视觉识别、不上传数据；首次使用只记录当前状态，不会在启动时乱弹通知。',
    'safe.marker': '故障自愈',
    'safe.title': '插件装坏了？安全模式帮你隔离，再精准定位',
    'safe.body': '第三方插件出问题时，安全模式只运行官方与内置扩展，并指出疑似插件。',
    'safe.steps': '<li>错误页「以安全模式启动」，或从「桌面工具 / 桌面设置」进入</li><li>官方与内置扩展照常运行，第三方插件被隔离</li><li>按横幅或诊断报告里的疑似插件，到官方「设置 → 插件」卸载</li>',
    'safe.note': '全程非破坏：不删除、不移动任何插件文件，也不上传任何数据；诊断报告仅在本机生成。',
    'dl.marker': '下载', 'dl.title': '选择你的平台',
    'dl.lead': '支持 macOS、Windows 和 Linux；具体以当前版本可用安装包为准。GitCode 镜像可用时与 GitHub 并列展示。',
    'dl.total.note': '含全部历史版本',
    'dl.platformTotal': '↓ {n}',
    'dl.released': '发布于 {d}',
    'dl.new': 'NEW',
    'toast.title': '下载已开始 ✓',
    'toast.firstOpenMac': '首次打开如遇「无法验证开发者」：<b>右键点击 → 打开</b>',
    'toast.firstOpenWin': '如遇 SmartScreen 蓝色提示：<b>更多信息 → 仍要运行</b>',
    'toast.firstOpenLinux': 'DEB 双击安装即可，首次打开直接使用',
    'star.hero': '在 GitHub 上 Star', 'star.footer': '在 GitHub 上 Star ⭐',
    'toast.star': '觉得好用？去 GitHub 点个 Star 支持一下 →',
    'toast.close': '关闭',
    'dl.fallback': '版本数据加载失败时，可直接前往 <a href="https://github.com/citrusli2026/dsh-desktop/releases" target="_blank" rel="noopener">GitHub Releases</a> 或 <a href="https://gitcode.com/citrusli2026/dsh-desktop/releases" target="_blank" rel="noopener">GitCode 镜像</a> 下载。',
    'dl.note': '命令行方式同样可用；桌面壳的 Agent 行为与命令行一致，但使用独立数据目录 <code>~/.dsh-desktop</code>，互不干扰。',
    'qs.marker': '快速开始', 'qs.title': '三步开始使用',
    'qs.s1.t': '下载并安装', 'qs.s1.b': '选择你的系统，下载安装包并完成安装。',
    'qs.s2.t': '获取 API Key', 'qs.s2.b': '在 DeepSeek 开放平台注册账号，创建 API Key（按量计费，需先充值）。',
    'qs.s2.a': '打开 DeepSeek 开放平台 →',
    'qs.s3.t': '粘贴 Key，开始对话', 'qs.s3.b': '打开 dsh-desktop，在设置中粘贴 Key，即可开始使用。社区插件以后仍按需手动安装。',
    'latest.marker': '当前版本重点', 'latest.title': 'Harness 0.3.0-rc.2：内核跃迁、自动升级恢复与更紧凑的桌面工具浮窗',
    'latest.lead': '内置 Harness 升级到上游 0.3.0-rc.2（内核升级使壳修订归零），随包 Node 运行时同步升到 24.24.0；连续失败的 dsh-watch 自动升级重新通过验证。桌面工具浮窗完成第二轮收紧与视觉优化：去掉重复的飞书入口、说明收为单行、状态点跟随运行阶段配色，面板高度再降约 20%。',
    'latest.items': '<li><b>内核与运行时：</b>manifest pin 与 32 个 <code>dsh-*</code> peer 同步到 0.3.0-rc.2，<code>@deepseek-ai/cordis</code> 跟随到 4.2.0、<code>cordis-plugin-group</code> 到 <code>~1.2.0</code>；release-age 豁免按 342 → 316 条重钉，闭包锁文件重生成后重新部署，peer 审计 <code>closure satisfied</code>；内置 Node 24.21.0 → 24.24.0，满足新内核的 engines 要求。</li><li><b>自动升级恢复：</b>会话垃圾桶补丁先复核上游 diff 再适配 0.3.0-rc.2：分支创建从 <code>agents.create({ sessionId })</code> 改为 <code>data.fork()</code> + <code>agents.createFromData()</code>，新的子会话句柄同样纳入回收站生命周期；账号补丁的两个锚点仍唯一命中，新内核已登记进 <code>REVIEWED_KERNELS</code>。</li><li><b>桌面工具浮窗：</b>飞书快捷卡片已提供「管理应用」，删去重复的整行入口；标题说明单行截断、间距与图标收紧，面板高度 492/505px → 398/395px（中/英）；状态圆点按 ready/starting/crashed 使用主题成功/警告/错误色，加入毛玻璃与过渡动画，并适配系统减少动态效果设置。<a href="/changelog">查看完整更新日志 →</a></li>',
    'guide.mac.title': 'macOS 首次打开',
    'guide.mac.steps': '<ol><li>双击 <code>.dmg</code> 打开，把 dsh-desktop 拖入「应用程序」</li><li>如提示「无法验证开发者」：<b>右键点击</b> App 图标 → <b>打开</b> → 弹窗中再点 <b>打开</b></li><li>以后从启动台正常打开即可</li></ol>',
    'guide.win.title': 'Windows 首次打开',
    'guide.win.steps': '<ol><li>双击 <code>.exe</code> 启动安装向导</li><li>如出现 SmartScreen 蓝色提示：点 <b>更多信息</b> → <b>仍要运行</b></li><li>完成安装后从开始菜单启动</li></ol>',
    'guide.linux.title': 'Linux 安装与运行',
    'guide.linux.steps': '<ol><li>双击 <code>.deb</code> 即可安装（适用于 Debian/Ubuntu/UOS/Deepin/麒麟）</li><li>安装完成后从应用菜单启动 dsh-desktop</li><li>如需卸载，在系统软件中心中移除即可</li></ol>',
    'ft.marker': '桌面能力', 'ft.title': '你得到的是可靠入口，不是功能堆叠',
    'ft.group1.title': '开箱即用', 'ft.group1.body': '把最容易卡住的运行环境和数据边界处理好，下载后直接进入 Harness。',
    'ft.group2.title': '日常桌面体验', 'ft.group2.body': '窗口、托盘、快捷键和通知服务于同一个目标：随时找到并继续你的 Harness。',
    'ft.group3.title': '恢复与边界', 'ft.group3.body': '故障时给出可执行的下一步，同时把权限、数据和上游职责说清楚。',
    'ft.p1': '<h3>无需安装 Node.js</h3><p>内置 Node.js 与锁定依赖，下载安装包即可启动。</p>',
    'ft.p2': '<h3>独立数据目录，环境隔离</h3><p>默认使用 <code>~/.dsh-desktop</code>，不影响命令行；需要共享时再设置 <code>DSH_HOME</code>。</p>',
    'ft.p4': '<h3>持续守护与可靠更新</h3><p>崩溃按预算重启，保留托盘入口；更新失败会回到可用内核。</p>',
    'ft.p5': '<h3>渲染层能力默认收敛</h3><p>沙箱、上下文隔离和权限拒绝默认开启，桌面通知不读取屏幕。</p>',
    'ft.p6': '<h3>问题发生时，可检查并恢复</h3><p>日志和诊断报告在本地生成，自动遮罩常见密钥，不会自动上传。</p>',
    'ft.p7': '<h3>不用找窗口，快捷键直接唤回</h3><p>默认 <code>Ctrl/Cmd + Shift + Space</code>，冲突时仍可用托盘和右键。</p>',
    'nav.market': '插件市场',
    'mk.marker': '社区插件', 'mk.title': '社区插件市场，全部由你选择',
    'mk.lead': 'dsh-desktop 只提供清晰入口和故障恢复支持；社区插件不属于安装包，也不会在首次启动时自动出现。',
    'mk.route1.title': '浏览与一键安装',
    'mk.route1.body': '在 Harness「设置 → 插件市场」按分类浏览、安装和更新。',
    'mk.route2.title': '装坏了也不怕',
    'mk.route2.body': '插件装坏时，错误页可直接升级到最新版或先禁用；安全模式随时兜底。',
    'mk.note': '如何安装：按需在「设置 → 桌面设置 → 插件市场」手动安装 dsh-market，再到 Harness「设置 → 插件市场」手动选择其他插件；首次任务不依赖插件市场。',
    'theme.toggle': '切换明暗主题',
    'vr.marker': '版本信息', 'vr.title': '版本号怎么读',
    'vr.core': '<b>内核版本</b> —— 内置的 <code>@deepseek-ai/dsh</code> 版本，跟随官方更新，新版本会尽快跟进。',
    'vr.shell': '<b>桌面版修订号</b> —— 同一内核下，桌面版自身（窗口、更新、修复）的更新次数。',
    'faq.marker': '支持与边界', 'faq.title': '先恢复，再反馈；每一步都有入口',
    'support.install': '首次安装', 'support.installHint': '从下载到第一次启动',
    'support.recover': '问题恢复', 'support.recoverHint': '先看错误类型和下一步',
    'support.report': '提交反馈', 'support.reportHint': '附版本、平台和脱敏诊断',
    'faq.q1': 'macOS 提示“无法打开，因为无法验证开发者”？',
    'faq.a1': '当前 macOS 安装包尚未签名公证，首次启动请 <b>右键 → 打开</b>。如果仍没有放行选项，且你确认安装包来源可信，可在终端执行：<br><code class="faq-command">xattr -dr com.apple.quarantine "/Applications/dsh-desktop.app"</code><code class="faq-command">open "/Applications/dsh-desktop.app"</code>这会移除下载隔离标记，但不会添加 Apple 签名或公证。<br><br>安装包由公开 CI 构建，可用来源证明验证真伪：<br><code class="faq-command">gh attestation verify /path/to/dsh-desktop-{ver}-arm64-mac.dmg -R citrusli2026/dsh-desktop</code>',
    'faq.q2': 'Windows SmartScreen 拦截怎么办？',
    'faq.a2': '当前 Windows 安装包尚未做代码签名。点击 <b>“更多信息” → “仍要运行”</b> 即可。安装包由 GitHub Actions 从公开源码构建，可全程审计；也可用以下命令验证来源：<br><code class="faq-command">gh attestation verify /path/to/dsh-desktop-setup-{ver}.exe -R citrusli2026/dsh-desktop</code>',
    'faq.q3': '这和 DeepSeek 官方是什么关系？',
    'faq.a3': '社区维护的桌面封装：不改写 Agent 与模型逻辑，数据与配置保持独立；随包内核带两处受版本约束的窄补丁（会话回收站、登录弹窗兜底），其余与上游逐字节一致。项目与 DeepSeek AI 无隶属、授权或合作关系；DeepSeek Harness 是 DeepSeek 的商标，本项目仅在 MIT 许可下再打包 <a href="https://www.npmjs.com/package/@deepseek-ai/dsh" target="_blank" rel="noopener">@deepseek-ai/dsh</a>。',
    'faq.q4': '我在用 npx @deepseek-ai/dsh web，配置会带过来吗？',
    'faq.a4': '不会——桌面版是独立环境，数据放在 <code>~/.dsh-desktop</code>，与 CLI 的 <code>~/.dsh</code> 互不影响。想沿用 CLI 配置，启动前设 <code>DSH_HOME=~/.dsh</code> 即可。',
    'faq.q5': 'Apple Silicon 以外的 Mac 可以用吗？',
    'faq.a5': '当前仅提供 Apple Silicon（arm64）安装包。Intel Mac 可暂时使用命令行方式 <code>npx @deepseek-ai/dsh web</code>，功能完全一致。',
    'faq.q6': '桌面版会申请摄像头、定位或文件系统权限吗？',
    'faq.a6': '不会。当前功能不需要这些 Electron Web 权限，桌面版默认拒绝摄像头、定位、网页通知、屏幕采集和文件系统这类请求；桌面通知是可关闭的本地功能，不读取屏幕，也不上传数据。',
    'faq.q7': '桌面菜单为什么是中文或英文？',
    'faq.a7': '首次启动跟随电脑系统语言；不支持的系统语言默认使用英文。之后在 Harness 中切换语言，应用菜单、托盘和 Shell 对话框会读取同一设置并实时同步。',
    'faq.q8': '如何校验下载文件的完整性？',
    'faq.a8': '每个安装包都附带同名的 <code>.sha256</code> 校验文件。下载后可用以下命令验证：<br><code class="faq-command">shasum -a 256 -c dsh-desktop-{ver}-arm64-mac.dmg.sha256</code><br>Windows 用户可用：<br><code class="faq-command">CertUtil -hashfile dsh-desktop-setup-{ver}.exe SHA256</code><br>Linux 用户可用：<br><code class="faq-command">sha256sum -c dsh-desktop-{ver}-amd64.deb.sha256</code>（arm64 机器把 <code>amd64</code> 换成 <code>arm64</code>）<br>校验值应与 <code>.sha256</code> 文件内容一致。需要批量校验时，仓库里提供了 <code>bin/dsh-validate-release.mjs &lt;目录&gt; &lt;tag&gt;</code>（需 clone 仓库运行）。',
    'faq.q9': '如何获取 DeepSeek API Key？',
    'faq.a9': '三步即可：<br>1）打开 <a href="https://platform.deepseek.com" target="_blank" rel="noopener">DeepSeek 开放平台</a> 注册账号；<br>2）登录后进入「API Keys」页面，点「创建 API Key」，复制生成的 <code>sk-</code> 开头的密钥；<br>3）打开 dsh-desktop，在设置中把 Key 粘贴进去即可开始对话。<br>注意：DeepSeek API 按用量计费，首次使用前需要先充值（平台内最低充值金额即可），充值后立即可用。',
    'faq.q10': '客户端带插件吗？怎么装更多插件？',
    'faq.a10': 'dsh-desktop 安装包不内置社区插件，所有插件都需要用户手动安装。需要时在 <b>设置 → 桌面设置 → 插件市场</b> 手动安装 dsh-market；装好后打开 Harness「设置 → 插件市场」即可浏览和安装。首次任务不需要插件市场；安全模式会隔离所有第三方插件。',
    'faq.q11': 'GitHub 下载慢或连不上怎么办？',
    'faq.a11': '国内网络可优先使用 <a href="https://gitcode.com/citrusli2026/dsh-desktop/releases" target="_blank" rel="noopener">GitCode 镜像</a>（中文界面自动排在 GitHub 前面；镜像不可用时自动只显示 GitHub）。如仍需走 GitHub，可在下载链接前加社区代理前缀，例如：<br><code class="faq-command">https://ghproxy.net/https://github.com/citrusli2026/dsh-desktop/releases/download/…</code>公开代理（ghproxy.net / gh-proxy.com / ghfast.top）均为第三方免费服务，可用性不保证，一个不行就换另一个。',
    'faq.q12': '可以修改唤起快捷键或设置开机启动吗？',
    'faq.a12': '可以。在 dsh-desktop 的「设置 → 桌面设置」中点击「重新设置」，按下包含修饰键的组合键（例如 <code>Ctrl + Alt + K</code>）。如果组合键已被其他程序占用，页面会提示更换；开机启动默认关闭，Windows/macOS 可分别选择是否启动后隐藏到托盘。Linux 当前不提供开机启动开关。',
    'faq.q13': '桌面通知会读取屏幕或上传数据吗？',
    'faq.a13': '不会。通知只使用 Harness 已公开的会话运行态和后台任务状态，不读取截图、也不会上传数据。它只在窗口未聚焦时提示完成、失败或需要确认，可在「设置 → 桌面设置」关闭。另外有一个<b>默认关闭</b>的「屏幕捕获」：开启后 Agent 才能用 screen_capture 工具截取屏幕，且截图总是作为附件进入会话、发给你选择的视觉模型；不开启就完全没有这个能力。',
    'faq.q14': '启动失败或插件装坏了怎么办？',
    'faq.a14': '应用仍可打开时，先到「设置 → 桌面设置 → 运行体检」查看本地运行环境、数据目录、本地端口与插件状态；联网检查需单独勾选，结果不上传也不自动修复。无法启动时，错误页提供「再次启动」「以安全模式启动」「打开日志目录」「导出诊断报告」；检测到可疑插件时还会逐个列出，可直接「升级」到最新版或「禁用」后重启——禁用只从启动列表移除，不删除文件，可随时在「设置 → 插件」恢复。',
    'faq.q15': '误删的会话或文件还能找回吗？',
    'faq.a15': '可以。桌面版自带垃圾桶：删除的会话、预设都会先进入垃圾桶，在 <b>「设置 → 垃圾桶」</b> 中随时还原。Agent 执行的删除类命令也会被拦截：目标先移入垃圾桶，可疑的删除会被直接拦截并说明原因。垃圾桶保留 30 天，过期自动清理。',
    'footer.legal': 'MIT © 2026 dsh-desktop contributors<br />与 DeepSeek AI 无隶属、授权或合作关系',
    'footer.english': 'English',
    'footer.official': 'DeepSeek官网',
    'footer.mirror': 'GitCode 镜像', 'footer.releases': '全部版本', 'footer.issues': '问题反馈',
    'footer.sync': '静态页面 + 只读下载统计 API · 部署于 Vercel<br />版本数据由 GitHub Actions 自动同步',
    'footer.top': '回到顶部',
    'copy': '复制', 'copy.link': '复制链接', 'copied': '已复制 ✓',
  },
  en: {
    'a11y.skip': 'Skip to main content',
    'a11y.menuOpen': 'Open menu', 'a11y.menuClose': 'Close menu',
    'brand.community': 'COMMUNITY EDITION',
    'nav.workflow': 'SCOPE', 'nav.showcase': 'SHOWCASE', 'nav.features': 'CAPABILITIES', 'nav.version': 'VERSION', 'nav.faq': 'SUPPORT', 'nav.why': 'WHY DESKTOP', 'nav.install': 'INSTALL GUIDE', 'nav.cta': 'Download',
    'hero.h1': 'DeepSeek Harness<br />as a dependable <em>local desktop app</em>.',
    'hero.sub': 'A community-maintained DeepSeek Harness desktop app: out of the box, with a bundled runtime, isolated data, desktop entry points, and recovery paths — without changing how Harness works.',
    'hero.cta': 'Download for Desktop',
    'hero.ctaMobile': 'Download on your computer',
    'hero.secondary': 'How it differs from the CLI →',
    'hero.meta': 'NO NODE.JS REQUIRED',
    'hero.preview': 'Local runtime ready',
    'hero.downloads': '↓{n} downloads · GitHub + GitCode',
    'hero.highlightPlugin.label': 'PLUGIN MARKET', 'hero.highlightPlugin.value': 'Thousands of plugins', 'hero.highlightPlugin.note': 'Nothing is bundled; install the market and choose each plugin.',
    'hero.highlightBalance.label': 'ACCOUNT', 'hero.highlightBalance.value': 'Balance at a glance', 'hero.highlightBalance.note': 'Shown in the tray and Desktop settings when an API key is available.',
    'hero.highlightCore.note': 'Bundled core with a checked update and rollback path.',
    'trust.local': 'Loopback-only runtime', 'trust.isolated': 'Isolated data by default',
    'trust.guarded': 'Sandboxed, constrained by default', 'trust.verifiable': 'Public CI and real-app tests',
    'wf.marker': 'SCOPE', 'wf.title': 'The official Harness in a desktop window, with two narrow version-bound patches.',
    'wf.lead': 'The shell handles installation, startup, recovery, and entry points. Official Harness still owns agents, sessions, tools, and models.',
    'wf.s1.title': 'Ready out of the box', 'wf.s1.body': 'Bundled Node.js and dependencies. Install and launch.',
    'wf.s2.title': 'Local and isolated', 'wf.s2.body': 'Loopback by default; only the LAN proxy you start yourself listens on the network. Data lives in a separate ~/.dsh-desktop.',
    'wf.s3.title': 'Recoverable by design', 'wf.s3.body': 'Safe Mode quarantines bad plugins; the error page can update or disable suspects in one click.',
    'wf.adds.label': 'THE DESKTOP SHELL OWNS', 'wf.keeps.label': 'HARNESS STILL OWNS',
    'wf.adds': '<li>Window, tray, shortcut, and notifications</li><li>Runtime packaging, supervision, and updates</li><li>Safe Mode, diagnostics, and permission boundaries</li>',
    'wf.keeps': '<li>Agents, sessions, tools, and models</li><li>Official WebUI and plugin behavior</li><li>Account configuration and official settings</li>',
    'ext.marker': 'EXTENSION',
    'ext.title': 'Scan once. Bring Harness to a phone or tablet.',
    'ext.body': 'Start a LAN Web proxy from Desktop tools. Put the phone and computer on the same network, then scan to enter Harness.',
    'ext.note': 'No separate Android or iOS app required.',
    'ext.feishu': 'Open Settings → Feishu connections or Desktop tools → Connect → Feishu connections: scan to save an application, then explicitly open cc-connect. Edit message preferences, close or remove local settings in the same manager.',
    'notify.marker': 'DESKTOP NOTIFICATIONS',
    'notify.title': 'Finished, failed, or waiting on you — you will know.',
    'notify.body': 'When the window is unfocused or in the tray, notices report completion, failure, stopping, or a request for confirmation. Click one to return.',
    'notify.steps': '<li>System notices appear while the window is unfocused or hidden in the tray</li><li>Click a notice to show and focus the dsh-desktop window</li><li>Turn them off any time in Settings → Desktop settings; preferences stay on this device</li>',
    'notify.note': 'Notices never read the screen, never do visual recognition, and never upload data; the first report only records the current state, so nothing fires at startup.',
    'safe.marker': 'Self-recovery',
    'safe.title': 'A broken plugin? Safe Mode quarantines it and names the culprit',
    'safe.body': 'When a third-party plugin causes trouble, Safe Mode runs only official and built-in extensions and names the likely suspect.',
    'safe.steps': '<li>"Start in Safe Mode" on the error page, or enter it from Desktop tools / Desktop settings</li><li>Official and built-in extensions keep running; third-party plugins are quarantined</li><li>Uninstall the suspected plugin named in the banner or diagnostic report via Settings → Plugins</li>',
    'safe.note': 'Non-destructive throughout: no plugin file is deleted or moved, nothing is uploaded; diagnostics stay on this machine.',
    'dl.marker': 'DOWNLOAD', 'dl.title': 'Pick your platform',
    'dl.lead': 'Supports macOS, Windows, and Linux; see the current release list for available installers. A verified GitCode mirror appears alongside GitHub when available.',
    'dl.total.note': 'Includes all past releases',
    'dl.platformTotal': '↓ {n}',
    'dl.released': 'released {d}',
    'dl.new': 'NEW',
    'toast.title': 'Download started ✓',
    'toast.firstOpenMac': 'If macOS says "cannot be verified": <b>right-click → Open</b>',
    'toast.firstOpenWin': 'If SmartScreen prompts: <b>More info → Run anyway</b>',
    'toast.firstOpenLinux': 'DEB installs on double-click; just open it after installing',
    'star.hero': 'Star on GitHub', 'star.footer': 'Star on GitHub ⭐',
    'toast.star': 'Enjoying it? Star us on GitHub →',
    'toast.close': 'Close',
    'dl.fallback': 'If live data fails to load, head to <a href="https://github.com/citrusli2026/dsh-desktop/releases" target="_blank" rel="noopener">GitHub Releases</a> or the <a href="https://gitcode.com/citrusli2026/dsh-desktop/releases" target="_blank" rel="noopener">GitCode mirror</a>.',
    'dl.note': 'The CLI route works too; the shell is functionally identical but keeps its own data home at <code>~/.dsh-desktop</code> — no interference either way.',
    'qs.marker': 'QUICK START', 'qs.title': 'Start in three steps',
    'qs.s1.t': 'Download and install', 'qs.s1.b': 'Pick your OS, download the installer, and install it.',
    'qs.s2.t': 'Get an API key', 'qs.s2.b': 'Register on the DeepSeek open platform and create an API key (usage-based billing; a small top-up is required).',
    'qs.s2.a': 'Open DeepSeek open platform →',
    'qs.s3.t': 'Paste the key and start', 'qs.s3.b': 'Open dsh-desktop, paste the key in settings, and start using Harness. Community plugins remain opt-in.',
    'latest.marker': 'CURRENT RELEASE FOCUS', 'latest.title': 'Harness 0.3.0-rc.2: a kernel jump, restored automated bumps, and a tighter desktop-tools flyout',
    'latest.lead': 'The bundled Harness moves to upstream 0.3.0-rc.2 (a kernel bump resets the shell revision), and the bundled Node runtime follows to 24.24.0; the dsh-watch automated bumps pass verification again. The desktop-tools flyout gets a second tightening and visual pass: the duplicate Feishu row is gone, the description is a single line, the status dot follows the harness phase, and the panel is about 20% shorter.',
    'latest.items': '<li><b>Kernel and runtime:</b> the manifest pin and 32 <code>dsh-*</code> peers move to 0.3.0-rc.2; <code>@deepseek-ai/cordis</code> follows to 4.2.0 and <code>cordis-plugin-group</code> to <code>~1.2.0</code>. Release-age excludes are re-pinned (342 → 316), the closure lockfile is regenerated and the peer audit reports <code>closure satisfied</code>; the bundled Node runtime moves from 24.21.0 to 24.24.0 to meet the new kernel\'s engines requirement.</li><li><b>Automated bumps unblocked:</b> the session-trash patch is re-reviewed against 0.3.0-rc.2 — fork children now go through <code>data.fork()</code> + <code>agents.createFromData()</code> instead of <code>agents.create({ sessionId })</code>, so the new handle is tracked by the trash lifecycle. Both account-patch anchors still resolve exactly once, and the kernel is registered in <code>REVIEWED_KERNELS</code>.</li><li><b>Desktop-tools flyout:</b> the Feishu quick card already owns a Manage action, so the duplicate full-width row is removed; the description is clamped to one line and spacing/icons are tightened, taking the panel from 492/505px to 398/395px (zh/en). The status dot now uses the theme\'s success/warning/error tokens for ready/starting/crashed phases, with a frosted backdrop and transitions that respect reduced motion. <a href="/en/changelog">Read the full changelog →</a></li>',
    'guide.mac.title': 'First launch on macOS',
    'guide.mac.steps': '<ol><li>Open the <code>.dmg</code> and drag dsh-desktop into Applications</li><li>If you see "cannot be verified": <b>right-click</b> the app icon → <b>Open</b> → click <b>Open</b> again in the dialog</li><li>Launch normally from Launchpad afterwards</li></ol>',
    'guide.win.title': 'First launch on Windows',
    'guide.win.steps': '<ol><li>Double-click the <code>.exe</code> to start the installer</li><li>If SmartScreen shows a blue prompt: click <b>More info</b> → <b>Run anyway</b></li><li>Launch from the Start menu after install</li></ol>',
    'guide.linux.title': 'Install & run on Linux',
    'guide.linux.steps': '<ol><li>Double-click the <code>.deb</code> to install (Debian/Ubuntu/UOS/Deepin/Kylin)</li><li>Launch dsh-desktop from the app menu after installing</li><li>To uninstall, remove it from the system software center</li></ol>',
    'ft.marker': 'CAPABILITIES', 'ft.title': 'A dependable desktop entry point with the capabilities that matter',
    'ft.group1.title': 'Out of the box', 'ft.group1.body': 'The runtime and data boundary are handled so a fresh download can get straight to Harness.',
    'ft.group2.title': 'Daily desktop use', 'ft.group2.body': 'Window, tray, shortcut, and notices serve one goal: find Harness quickly and keep going.',
    'ft.group3.title': 'Recovery and boundaries', 'ft.group3.body': 'When something fails, you get a clear next action, and your permissions and data stay on this machine.',
    'ft.p1': '<h3>No Node.js install required</h3><p>Node.js and all required dependencies are bundled; install and launch.</p>',
    'ft.p2': '<h3>Isolated data home</h3><p><code>~/.dsh-desktop</code> keeps desktop data separate from the CLI; set <code>DSH_HOME</code> only when you want to share.</p>',
    'ft.p4': '<h3>Continuous supervision and reliable updates</h3><p>Crashes restart automatically with a retry limit, the tray stays available, and failed kernel updates roll back.</p>',
    'ft.p5': '<h3>Renderer capabilities stay constrained</h3><p>Sandboxing, context isolation, and denied permissions are defaults; desktop notices never read the screen.</p>',
    'ft.p6': '<h3>Inspect and recover when something breaks</h3><p>Local logs and diagnostic reports mask common secrets and are never uploaded automatically.</p>',
    'ft.p7': '<h3>Return without hunting for the window</h3><p><code>Ctrl/Cmd + Shift + Space</code> summons the app; the tray and context menu remain safe fallbacks.</p>',
    'nav.market': 'PLUGIN MARKET',
    'mk.marker': 'COMMUNITY PLUGINS', 'mk.title': 'A community plugin market. You choose every one.',
    'mk.lead': 'dsh-desktop provides a clear entry point and recovery support; community plugins are not part of the installer and never appear silently on first launch.',
    'mk.route1.title': 'Browse and one-click install',
    'mk.route1.body': 'Use Harness Settings → Plugin Market to browse, install, and update.',
    'mk.route2.title': 'Safe to experiment',
    'mk.route2.body': 'If a plugin breaks the app, update it to the latest or disable it right from the error page; Safe Mode always has your back.',
    'mk.note': 'How to install: when needed, manually install dsh-market from Settings → Desktop settings → Plugin market, then choose other plugins from Harness Settings → Plugin Market. The first task never depends on the market.',
    'theme.toggle': 'Toggle light/dark theme',
    'vr.marker': 'VERSIONING', 'vr.title': 'Reading the version',
    'vr.core': '<b>Kernel version</b> — the bundled <code>@deepseek-ai/dsh</code> release; new official versions are tracked and land quickly.',
    'vr.shell': '<b>Shell revision</b> — how many times the desktop app itself (window, updates, fixes) has been revised on this kernel.',
    'faq.marker': 'SUPPORT & BOUNDARIES', 'faq.title': 'Recover first, then report — every step has an entry point',
    'support.install': 'First install', 'support.installHint': 'From download to first launch',
    'support.recover': 'Recover a problem', 'support.recoverHint': 'Identify the type and next action',
    'support.report': 'Report an issue', 'support.reportHint': 'Include version, OS, and redacted diagnostics',
    'faq.q1': 'macOS says "cannot be opened because the developer cannot be verified"?',
    'faq.a1': 'Current macOS installers are unsigned and not notarized. <b>Right-click → Open</b> on first launch. If no override is offered and you trust the installer source, run:<br><code class="faq-command">xattr -dr com.apple.quarantine "/Applications/dsh-desktop.app"</code><code class="faq-command">open "/Applications/dsh-desktop.app"</code>This removes the download-quarantine marker, but does not add an Apple signature or notarization.<br><br>Builds come from public CI; verify provenance with:<br><code class="faq-command">gh attestation verify /path/to/dsh-desktop-{ver}-arm64-mac.dmg -R citrusli2026/dsh-desktop</code>',
    'faq.q2': 'Windows SmartScreen blocks the installer?',
    'faq.a2': 'Current Windows installers are not code-signed yet. Choose <b>"More info" → "Run anyway"</b>. Builds are produced by GitHub Actions from public source — fully auditable. You can also verify provenance:<br><code class="faq-command">gh attestation verify /path/to/dsh-desktop-setup-{ver}.exe -R citrusli2026/dsh-desktop</code>',
    'faq.q3': 'Is this affiliated with DeepSeek?',
    'faq.a3': 'Community-maintained desktop packaging: agent and model behavior is unchanged and data stays independent; the bundled kernel carries two narrow version-bound patches (session trash, login-popup fallback). This project has no affiliation, authorization, or partnership with DeepSeek AI; DeepSeek Harness is a DeepSeek trademark, and this project only repackages <a href="https://www.npmjs.com/package/@deepseek-ai/dsh" target="_blank" rel="noopener">@deepseek-ai/dsh</a> under MIT.',
    'faq.q4': 'I use npx @deepseek-ai/dsh web — will my config carry over?',
    'faq.a4': 'No — the desktop app is an isolated environment storing data in <code>~/.dsh-desktop</code>, separate from the CLI\'s <code>~/.dsh</code>. To reuse your CLI setup, start it with <code>DSH_HOME=~/.dsh</code>.',
    'faq.q5': 'Macs beyond Apple Silicon?',
    'faq.a5': 'Only Apple Silicon (arm64) builds are provided for now. Intel Macs can use <code>npx @deepseek-ai/dsh web</code> — functionally identical.',
    'faq.q6': 'Does the desktop app request camera, location, or filesystem access?',
    'faq.a6': 'No. Current features need none of those Electron web permissions, so media, location, Web notifications, capture, and filesystem requests are denied by default. Desktop status notices are an optional local feature; they do not read the screen or upload data.',
    'faq.q7': 'Why are desktop menus in Chinese or English?',
    'faq.a7': 'First launch follows the computer language; unsupported languages fall back to English. Change the language inside Harness afterwards and the app menu, tray, and shell dialogs live-sync from the same setting.',
    'faq.q8': 'How do I verify the integrity of downloaded files?',
    'faq.a8': 'Each installer ships with a matching <code>.sha256</code> checksum file. After downloading, verify with:<br><code class="faq-command">shasum -a 256 -c dsh-desktop-{ver}-arm64-mac.dmg.sha256</code><br>On Windows:<br><code class="faq-command">CertUtil -hashfile dsh-desktop-setup-{ver}.exe SHA256</code><br>On Linux:<br><code class="faq-command">sha256sum -c dsh-desktop-{ver}-amd64.deb.sha256</code> (use <code>arm64</code> instead of <code>amd64</code> on ARM machines)<br>The computed hash should match the contents of the <code>.sha256</code> file. To validate a whole release directory at once, the repository ships <code>bin/dsh-validate-release.mjs &lt;dir&gt; &lt;tag&gt;</code> (needs a clone).',
    'faq.q9': 'How do I get a DeepSeek API key?',
    'faq.a9': 'Three steps:<br>1) Open <a href="https://platform.deepseek.com" target="_blank" rel="noopener">the DeepSeek open platform</a> and register an account;<br>2) Go to "API Keys", click "Create API Key", and copy the generated <code>sk-</code> key;<br>3) Open dsh-desktop, paste the key into settings, and start chatting.<br>Note: the DeepSeek API is usage-based; top up your account before first use and you are good to go.',
    'faq.q10': 'Does the app ship plugins? How do I install more?',
    'faq.a10': 'Community plugins are not bundled or auto-installed in dsh-desktop; every plugin is installed manually by the user. When needed, install dsh-market from <b>Settings → Desktop settings → Plugin market</b>. Then open Harness <b>Settings → Plugin Market</b> to browse and one-click-install community plugins and themes. The first task does not require the market; Safe Mode quarantines all third-party plugins.',
    'faq.q11': 'GitHub is slow or unreachable — is there a mirror?',
    'faq.a11': 'Prefer the <a href="https://gitcode.com/citrusli2026/dsh-desktop/releases" target="_blank" rel="noopener">GitCode mirror</a> (listed first in the Chinese interface when verified; it disappears automatically when unavailable). Community proxy prefixes such as <code>https://ghproxy.net/</code> in front of the download URL can help for GitHub itself, but they are third-party, free, and unaffiliated — availability is not guaranteed; try another if one fails.',
    'faq.q12': 'Can I change the summon shortcut or launch at login?',
    'faq.a12': 'Yes. In dsh-desktop, open Settings → Desktop settings, choose Change shortcut, and press a combination with a modifier such as <code>Ctrl + Alt + K</code>. If another app already owns it, the setting reports a conflict. Launch at login is off by default; Windows and macOS can also start hidden in the tray. Linux does not currently expose a launch-at-login switch.',
    'faq.q13': 'Do desktop notices read my screen or upload data?',
    'faq.a13': 'No. Notices use only Harness public session and background-job state. They do not read your screen or upload data. They appear only while the window is unfocused and can be disabled in Settings → Desktop settings. There is also a <b>default-off</b> Screen capture: only when you enable it can the agent use the screen_capture tool, and screenshots always enter the conversation as attachments sent to the vision model you selected.',
    'faq.q14': 'What if startup fails or a plugin breaks the app?',
    'faq.a14': 'If the app still opens, first use Settings → Desktop settings → Run health check for local runtime, folder, loopback, profile, and plugin state. Network probes require a separate opt-in; results are never uploaded or repaired automatically. If startup fails, the error page offers Retry, Start in Safe Mode, Open logs, and Export diagnostics. When a suspect plugin is detected, each one is listed with Update (pull the latest version) and Disable (remove it from the boot list and restart) actions — disabling keeps the files and is reversible from Settings → Plugins.',
    'faq.q15': 'Can I recover deleted sessions or files?',
    'faq.a15': 'Yes. The desktop trash keeps deleted sessions and presets recoverable from <b>Settings → Trash</b>. Agent deletion commands are intercepted too: targets move into the trash first, and ambiguous deletions are blocked with an explanation. Entries are kept for 30 days, then cleaned up automatically.',
    'footer.legal': 'MIT © 2026 dsh-desktop contributors<br />No affiliation, authorization, or partnership with DeepSeek AI',
    'footer.english': 'English',
    'footer.official': 'DeepSeek homepage',
    'footer.mirror': 'GitCode mirror', 'footer.releases': 'All releases', 'footer.issues': 'Issues',
    'footer.sync': 'Static pages + read-only download-stats API · deployed on Vercel<br />Release data auto-synced by GitHub Actions',
    'footer.top': 'Back to top',
    'copy': 'COPY', 'copy.link': 'COPY LINK', 'copied': 'COPIED ✓',
  },
}

/* ══ 资产分类 (与 scripts/release-shape.mjs 语义一致) ══ */
export function platformOf(name) {
  if (/arm64-mac\.dmg$/.test(name)) return { os: 'mac', primary: true, fmt: 'dmg' }
  if (/setup-.*\.exe$/.test(name)) return { os: 'win', primary: true, fmt: 'exe' }
  if (/\.deb$/.test(name)) return { os: 'linux', primary: true, fmt: 'deb' }
  return null
}

export function publicKind(name) {
  if (platformOf(name)) return 'installer'
  if (platformOf(name.replace(/\.sha256$/, '')) && name.endsWith('.sha256')) return 'checksum'
  return null
}

/* ══ 复合版本拆分 (docs/decisions/0009) ══ */
export function splitCompositeTag(tag) {
  var ver = String(tag).replace(/^v/, '')
  var m = ver.match(/^(.*)\.(shell\.\d+)$/)
  if (!m) return null
  return { core: m[1], shell: m[2] }
}

/* ══ 格式化 ══ */
export function fmtSize(bytes) {
  if (bytes >= 1048576) return (bytes / 1048576).toFixed(1) + ' MB'
  if (bytes >= 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return bytes + ' B'
}

export function fmtNum(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

export function fmtDate(iso) {
  var d = new Date(iso)
  if (isNaN(d)) return iso
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0')
}

/* ══ GitHub API 载荷 → release.json 形状 ══
   浏览器端回退与 site/data/release.json 共享同一数据契约;变化必须同步
   scripts/gen-site-data.mjs。 */
export function normalizeReleasesPayload(releases) {
  var r = (Array.isArray(releases) ? releases : []).filter(function (x) { return !x.draft })
    .sort(function (a, b) { return new Date(b.published_at) - new Date(a.published_at) })[0]
  if (!r) throw new Error('no release')
  return {
    generated_at: null,
    repo: { stars: null },
    release: {
      tag: r.tag_name, name: r.name || r.tag_name, html_url: r.html_url,
      published_at: r.published_at, prerelease: r.prerelease,
      assets: r.assets.filter(function (a) { return publicKind(a.name) }).map(function (a) {
        var kind = publicKind(a.name)
        return {
          name: a.name, size: a.size, downloads: a.download_count,
          url: a.browser_download_url,
          kind: kind, sha256: null,
          gitcode_url: null, gitcode_ok: false,
        }
      }),
    },
  }
}

/* ══ 实时下载数合并 ══
   /api/downloads 的实时计数合并进 release.json 形状。纯函数:输入不变,
   无变化时返回 null(调用方据此跳过重渲染)。 */
export function mergeLiveCounts(data, live) {
  if (!live || !Array.isArray(live.assets)) return null
  var changed = false
  var assets = data.release.assets.map(function (a) {
    var la = live.assets.find(function (x) { return x.name === a.name })
    if (la && typeof la.downloads === 'number' && la.downloads !== a.downloads) {
      changed = true
      return Object.assign({}, a, { downloads: la.downloads })
    }
    return a
  })
  var stats = data.stats ? Object.assign({}, data.stats) : {}
  if (typeof live.mac_downloads === 'number' && typeof live.win_downloads === 'number' && typeof live.total_downloads === 'number') {
    if (stats.mac_downloads !== live.mac_downloads || stats.win_downloads !== live.win_downloads || stats.installer_downloads !== live.total_downloads) {
      changed = true
    }
    stats.mac_downloads = live.mac_downloads
    stats.win_downloads = live.win_downloads
    if (typeof live.linux_downloads === 'number') {
      if (stats.linux_downloads !== live.linux_downloads) changed = true
      stats.linux_downloads = live.linux_downloads
    }
    stats.installer_downloads = live.total_downloads
  }
  if (!changed) return null
  return Object.assign({}, data, {
    release: Object.assign({}, data.release, { assets }),
    stats: stats,
  })
}
