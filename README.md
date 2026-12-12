# 入画 · Impasto

[进入 3D 笔触美术馆](https://xujinyang.github.io/impasto-atlas/) · [星月夜](https://xujinyang.github.io/impasto-atlas/#night) · [神奈川冲浪里](https://xujinyang.github.io/impasto-atlas/#wave) · [睡莲池](https://xujinyang.github.io/impasto-atlas/#pond)

![星月夜的实时渲染截图](plates/night-wide.webp)

十五幅名画的程序化空间再创作，不是原作的扫描或复刻。画中的物件、山水和画笔均由代码生成，使用本地 Three.js、WebGL 2 和 GLSL。无 CDN、外部纹理、模型文件、构建步骤或服务端 API。首页的 WebP 是从本项目 WebGL 场景导出的展签缩略图，不作为三维场景的贴图。

## 进入画中

- 拖动环视，滚轮沿视线移动。WASD 水平移动，Q/E 降低或升高，Shift + 拖动绕中心观察。
- 手机上单指环视、双指推拉，左下摇杆移动，右侧 − / ＋ 调节高度。横屏构图更完整。
- R 复位，H 隐藏或显示界面，方向键左右切换。点击作品名看导览。可以复制含有 `#作品ID` 的地址分享单幅作品。
- 本地预览：在仓库根目录运行 `python3 -m http.server 8000`，用支持 WebGL 2 的浏览器打开 `http://localhost:8000/`。请通过 HTTP 提供 ES 模块，勿双击文件用 file 协议加载。

## 代码地图

`index.html` 是单入口；`catalog.js` 保存作品、年代与导览，`main.js` 处理展览和地址切换。`viewer.js` 负责自由相机、按需绘制、移动时的低面数替身、切换时的 GPU 资源释放。`paint.js` 为每一笔存储空间中心、轴线、侧向、颜色、厚度和弯曲量，在顶点着色器中压尖、扭曲闭合几何体，片元着色器沿笔身生成颜料沟纹。

| 场景模块 | 作品 |
| --- | --- |
| night.js | 星月夜 |
| wave.js | 神奈川冲浪里、凯风快晴 |
| pond.js | 睡莲池 |
| expression.js | 呐喊、向日葵 |
| plein.js | 日出·印象、麦田群鸦、罂粟花田 |
| mountains.js | 溪山行旅图、雾海上的漫游者 |
| park.js | 大碗岛的星期日下午 |
| bedroom.js | 阿尔勒的卧室 |
| abstract.js | 几个圆圈、红蓝黄的构成 |

Three.js r180 分发文件与 MIT 许可位于 `vendor/`。
