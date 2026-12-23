# Love is passed along · V6

这是 V5 的本地修改版。未发布。index.html 及 src 目录包含完整页面、日文信件和音乐。请勿将预览、截图、录屏或代码直接公开。

## 本地预览

解压后用浏览器打开 index.html，保留旁边的 src 文件夹。也可以在本目录执行 node serve.cjs 并访问 http://127.0.0.1:51606/ 。无需安装依赖。node build.cjs 在上一级目录生成独立网页 Christmas-V6.html。node print.cjs 重新生成不含正文的 postcard.svg。

## 体验

点封面爱心开卡并播放音乐，再点可跳过。左上角暂停动作，右上角切换音乐。八幅画可以自由点按。电话线是装饰。下方信封随时可点，首次展开时小人们把爱心送来。动画开始后再点可跳过。后续开信仅拆封。减少动态或暂停时直接读信。按「とじる」、点纸外、按 Escape 或浏览器返回关信。

## 编辑

- src/config.js 保存正文、祝福、配色。正文按空行分段。请保持内容私密。
- src/pencil.js 和 src/scenes.js 定义彩铅线、手绘人物及道具。场景数组使用固定的 900 × 1273 画布，含触摸区尺寸。
- src/art.js 保存标题、装饰和信封，src/motion.js 负责八组独立动作，src/story.js 管理开场、第一次送心、拆信与收信。src/main.js 管理用户操作、音乐和排版。src/style.css 负责自适应与纸张。
- 保留原本的 winter.mp3，字体 Zen Maru Gothic 与 Klee One 的许可见 src/LICENSE 和 src/Klee-LICENSE。

## 版本

V5 本地标签为 v5-before-redesign，提交 9625de5。V6 在独立本地分支 local-v6，未推送到 GitHub。
