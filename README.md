# 雷诺曼占卜工作台 · Lenormand Studio

抽牌排盘（单张 / 三牌 / 五牌 / 九宫格 / 大桌）、36 牌图鉴、占卜日记。纯静态网页，可安装为 app，支持离线。

## 发布到 GitHub Pages

1. 在 GitHub 新建仓库（免费账号需设为 Public）。
2. 仓库页面 → **Add file → Upload files**，把本文件夹**里面的全部内容**拖进去（`index.html` 要在仓库根目录），然后 Commit。
3. **Settings → Pages** → Source 选 **Deploy from a branch** → Branch 选 `main`、`/ (root)` → Save。
4. 等一两分钟，打开 `https://你的用户名.github.io/仓库名/`。

## 安装到手机

- Android（Chrome）：菜单 → 安装应用 / 添加到主屏幕
- iPhone（Safari）：分享 → 添加到主屏幕

需要 APK：把上面的网址贴到 https://www.pwabuilder.com 生成 Android 安装包。

## 本地预览

```
python3 -m http.server 8000
```
然后打开 http://localhost:8000 。直接双击 `index.html` 时，离线和安装功能不会生效。

## 目录

| 路径 | 内容 |
|---|---|
| `index.html` | 页面结构 |
| `css/style.css` | 样式 |
| `js/app.js` | 主程序、牌库、日记、备份 |
| `js/grand-tableau.js` | 大桌牌阵 |
| `js/deep-reading.js` | 深度解读与 AI 提示词 |
| `js/card-art.js`、`js/card-images.js` | 插画与卡面、主题 |
| `assets/cards/` | `01.webp`–`36.webp` 和 `back.webp`，同名替换即可换牌面 |
| `sw.js` | 离线缓存（新增文件要加进列表，并更新版本号） |

## 数据

日记、笔记、自定义卡面都存在你自己设备的浏览器里，不会上传到 GitHub。换设备或换网址前，请先在「设置与备份」导出 JSON（不含自定义图片和音频）。
