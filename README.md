# 🎬 Remotion Video Project

鸡哥的视频项目

## 快速开始

```bash
# 1. 安装依赖
cd D:\remotion-test
npm install

# 2. 启动开发服务器（预览）
npm run dev

# 3. 渲染视频
npm run build -- --composition=ChickenIntro output.mp4
```

## 项目结构

```
remotion-test/
├── package.json
├── src/
│   ├── index.ts       # 视频入口
│   └── ChickenIntro.tsx  # 视频组件
└── README.md
```

## 渲染命令

```bash
# 渲染指定 composition
remotion render src/index.ts ChickenIntro output.mp4

# 渲染并指定格式
remotion render src/index.ts ChickenIntro output.mp4 --codec=mp4

# 查看所有 compositions
remotion compositions src/index.ts
```

## 在线编辑

启动 dev 服务器后，访问 http://localhost:3000 进行在线编辑预览。

---
Made with ❤️ by 鸡哥 🐔
