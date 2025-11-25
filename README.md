# 会议室预订系统

一个轻量级的 Web 应用程序，用于预订和管理会议室。

## 项目简介

这是一个全栈会议室预订系统，支持会议室搜索、预订和管理功能。系统采用前后端分离架构，提供友好的用户界面和灵活的预订管理。

## 功能特性

- **搜索功能**：根据日期、时间、容量和设备筛选会议室
- **预订功能**：为特定时间段预订会议室
- **管理功能**：查看和取消您的预订记录
- **实时更新**：预订状态实时同步，避免冲突

## 技术栈

### 前端
- **React 18** - 用户界面框架
- **Vite** - 构建工具和开发服务器
- **Tailwind CSS** - 样式框架
- **React Router** - 路由管理
- **Axios** - HTTP 客户端
- **Framer Motion** - 动画库

### 后端
- **Node.js + Express** - RESTful API 服务器
- **JSON 文件存储** - 轻量级数据持久化

## 前置要求

- **Node.js** 16+ (用于 Node.js 后端和前端)
- **npm** 或 **yarn** (包管理器)

## 快速开始

### 1. 克隆项目

```bash
git clone <repository-url>
cd meeting-scheduler
```

### 2. 启动后端服务

系统支持两种后端方案，您可以选择其中一种：

#### 方案一：Node.js 后端（推荐）

打开终端，进入后端目录并安装依赖：

```bash
cd server
npm install
```

启动服务器：

```bash
npm start
```

服务器将在 `http://localhost:5000` 启动。

**开发模式**（支持热重载）：

```bash
npm run dev
```



### 3. 启动前端应用

打开**新的**终端窗口，进入前端目录：

```bash
cd client
npm install
```

启动开发服务器：

```bash
npm run dev
```

前端应用将在 `http://localhost:5173` 启动（端口可能因配置而异）。

### 4. 访问应用

在浏览器中打开前端地址（通常是 `http://localhost:5173`），即可开始使用。

## 使用说明

1. **查看可用会议室**
   - 在主页选择日期和时间
   - 系统会自动筛选并显示符合条件的可用会议室

2. **预订会议室**
   - 点击会议室卡片上的"立即预订"按钮
   - 在弹出的对话框中输入预订原因
   - 确认预订信息后提交

3. **管理我的预订**
   - 点击导航栏中的"我的预订"
   - 查看所有已预订的会议室
   - 可以取消不需要的预订

4. **取消预订**
   - 在"我的预订"页面找到要取消的预订
   - 点击"取消"按钮
   - 确认后即可取消预订

## 项目结构

```
meeting-scheduler/
├── client/                 # 前端应用
│   ├── src/
│   │   ├── components/    # React 组件
│   │   │   ├── BookingModal.jsx
│   │   │   ├── MyBookings.jsx
│   │   │   └── RoomList.jsx
│   │   ├── App.jsx        # 主应用组件
│   │   └── main.jsx       # 入口文件
│   ├── index.html
│   └── package.json
├── server/                # Node.js 后端
│   ├── data/             # 数据文件
│   │   ├── bookings.json # 预订记录
│   │   └── rooms.json    # 会议室信息
│   ├── server.js         # 服务器主文件
│   └── package.json
└── README.md             # 项目说明文档
```

## 开发说明

### 构建生产版本

前端生产构建：

```bash
cd client
npm run build
```

构建产物将输出到 `client/dist` 目录。

### 预览生产构建

```bash
cd client
npm run preview
```

## 注意事项

- 确保后端服务在启动前端之前已经运行
- 如果修改了后端端口，需要相应更新前端的 API 配置
- 数据存储在 JSON 文件中，适合小型应用，生产环境建议使用数据库

## 许可证

本项目采用 MIT 许可证。
