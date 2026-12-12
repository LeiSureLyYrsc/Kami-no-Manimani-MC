# 神のまにまに · Kami-no-Manimani-MC

一部可以离线播放的 Three.js 方块动画 PV。跟着系红围巾的小白狐穿过樱花村，跳过水面上的石阶，乘矿车去浮岛看烟花。

![片头画面](preview.jpg)

## 开始播放

使用 Node.js 18 或更高版本，以及支持 WebGL 2 的浏览器。Windows 下双击 **Start.cmd**，保留启动窗口，点击画面或按空格播放。其他系统可在本目录运行 `node serve.mjs`。所有依赖、音乐和歌词已保存在仓库内，无需安装 npm 包。

服务只监听本机的随机端口。如果浏览器没有自动打开，请访问终端显示的网址。使用 `node serve.mjs --no-open` 可以关闭自动打开浏览器的功能。按 Ctrl+C 停止服务。

| 操作 | 快捷键 |
| --- | --- |
| 播放或暂停 | 空格、K |
| 前进或后退 5 秒 | →、← |
| 调整音量 | ↑、↓ |
| 静音 | M |
| 切换中日双语歌词 | C |
| 切换全屏 | F |
| 从头播放 | R |

## Cloudflare 部署

每个仓库单独导入，生产分支为 `main`，根目录保留默认值。构建只需要 Node.js，不需要密钥或环境变量。

- **Cloudflare Pages** 选择框架预设 None，构建命令填 `node build.mjs`，输出目录填 `dist`。
- **Cloudflare Workers** 使用名称 `kami-no-manimani-mc`，部署命令填 `npx wrangler deploy`。仓库中的 `wrangler.jsonc` 已配置构建命令和静态资源目录，单独的构建命令栏可留空。

本地运行 `node build.mjs` 可生成同样的 `dist/`。构建按 `site.mjs` 列表复制所需文件并检查双语歌词时间。新增网页资源时也要更新列表。

## 双语歌词

默认上行显示日文原词，下行显示简体中文译词。两行共用歌曲时间轴，按 C 或点击字幕按钮即可一起开关。中文为根据日文原词所作的意译。编辑 `assets/lines.json` 时，每行格式为 `[开始秒数, 日文, 中文]`，两段文字均为空时清屏。

中文字体 `assets/zh.otf` 为 Fusion Pixel 12px 简体中文等宽版的用字子集，许可见 `vendor/FusionPixel/`。如新增字库以外的字符，浏览器会使用系统字体补齐。

## 项目结构

- `app.js` 管理播放器和 30 个镜头的时间轴，使用音频时间驱动 135 BPM 的节拍。歌词按行同步，字的出现时间由行长计算。
- `blocks.js` 绘制原创像素字体标题和 16×16 材质，使用实例化几何体合并方块渲染。
- `world.js` 构建村庄、浮岛、昼夜天空和水面，控制狐狸的关节、矿车、踏石跳跃和群舞。
- `assets/kami.mp3` 是[神のまにまに](https://music.163.com/#/song?id=32431066)，长约 4 分 16 秒，128 kbps。作词作曲为れるりり，演唱为初音ミク、鏡音リン、GUMI。`lines.json` 和 `pulse.json` 分别保存歌词及低频强度。

## 素材说明

美术参考 Minecraft 的方块风格，模型、材质和角色均为本项目原创，未使用游戏原版资源。该项目与 Mojang 和 Microsoft 无隶属关系。

Three.js r174 的 MIT 许可见 `vendor/LICENSE`。像素字库 `assets/hanami.otf` 由 DotGothic16 提取本项目用字并重新命名，许可见 `vendor/DotGothic16-OFL.txt`。音乐与歌词不在这些开源许可的授权范围内，公开仓库或发布成片前请确认相应授权。
