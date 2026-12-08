# r-gzip

**简体中文** | [English](README.en.md)

免费、无广告的跨平台图形压缩工具。Windows / macOS / Linux 同源构建。

## 界面

<p align="center">
  <img src="assets/screens/main-list.png" width="860" alt="主界面：目录树 + 文件列表 + 详细信息">
</p>

<p align="center"><sub>主界面 · 左侧目录树、按类型着色的文件列表、底部详细信息</sub></p>

<p align="center">
  <img src="assets/screens/context-menu.png" width="860" alt="右键菜单：打开 / 解压 / 压缩 / 复制剪切 / 重命名 / 删除">
</p>

<p align="center"><sub>右键菜单 · 打开、内部查看、解压到指定文件夹、添加到压缩包、密码、复制剪切、重命名、删除</sub></p>

<p align="center">
  <img src="assets/screens/dark-mode.png" width="860" alt="深色模式">
</p>

<p align="center"><sub>深色模式</sub></p>

<p align="center">
  <img src="assets/screens/compress-settings.png" width="860" alt="设置 · 压缩">
</p>

<p align="center"><sub>设置 · 压缩密码、压缩格式、压缩方式</sub></p>

<p align="center">
  <img src="assets/screens/update-settings.png" width="860" alt="设置 · 集成：软件更新与自定义更新地址">
</p>

<p align="center"><sub>设置 · 集成：当前版本、检查更新、启动自动检查、自定义更新地址</sub></p>

<p align="center">
  <img src="assets/screens/about.png" width="620" alt="关于：版本号与打赏二维码">
</p>

<p align="center"><sub>关于 · 版本号与打赏入口</sub></p>

## 下载

最新版本见 [Releases](https://github.com/xiaotuni/r-gzip/releases/latest)。

| 平台 | 安装包 | 说明 |
|---|---|---|
| Windows 10 / 11 (x64) | `r-gzip_<版本>_x64-setup.exe` | NSIS 安装包，支持应用内升级 |
| macOS / Linux | 尚未发布 | 源码可自行构建 |

安装后启动 2.5 秒会静默检查新版本，发现更新时弹窗提示——**只有点「立即更新」才会下载并安装**，
安装包带 minisign 签名校验，验签失败不会安装。

## 功能

- **压缩格式**：zip / 7z / tar（含 gz、bz2、xz）读写；RAR4 / RAR5 只读解压；zip / 7z / rar 分卷读取
- **列表交互**：Ctrl / Shift 多选与鼠标框选、列宽拖拽、吸附表头、内联重命名、按区域可调字体
- **包内浏览**：目录层级、选择性解压、测试压缩包、新建 / 重命名 / 删除 / 复制 / 剪切 / 粘贴（分批上报进度）
- **内部查看器**：直接查看包内条目与磁盘文本，编码探测与手动切换，5 MB 以内可编辑并保存回压缩包
- **外观**：深色模式、中英双语、字号 / 颜色 / 字间距分级调节、窗口位置与尺寸记忆
- **其他**：文件关联、覆盖询问、解压空间预检与原子写入、压缩文件信息（版本 / 平台 / MD5）、文件信息（簇对齐 / 压缩率估算）

## 打赏

如果它帮你省了一点时间，可以请作者喝杯咖啡。

<p align="center">
  <img src="assets/wechat-pay.png" width="200" alt="微信打赏">
  <img src="assets/alipay-pay.png" width="200" alt="支付宝打赏">
</p>

<p align="center"><sub>微信 / 支付宝</sub></p>
