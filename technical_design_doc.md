# FlowGen for Ecom 技术方案文档

## 1. 文档目标

本文档用于确定 FlowGen for Ecom 第一阶段实现所采用的技术栈、版本策略、系统分层、模型接口抽象、工程目录结构与开发规范，作为后续编码实现的统一依据。

文档目标：
- 锁定第一阶段技术选型，避免重复讨论
- 确定核心依赖版本区间与推荐安装版本
- 约束前后端、模型编排层、UI 层的职责边界
- 为后续实现“模型接口层 + 画布工作流 UI + Copilot 面板”提供技术基线

## 2. 技术选型原则

- 优先选择稳定、生态成熟、适合快速构建产品原型的框架
- 核心编排能力优先使用 1.x 以上版本，保证后续扩展能力
- 模型接入必须经过统一抽象层，不能在业务层直接依赖某一家模型 SDK
- UI 组件库只承担基础组件能力，核心画布与节点 UI 自定义实现
- 第一阶段优先桌面端 Web 应用，暂不直接做 Electron 桌面壳

## 3. 总体架构

系统分为五层：

### 3.1 Presentation Layer
- Next.js App Router
- React
- Tailwind CSS
- shadcn/ui
- React Flow
- Framer Motion

负责：
- 工作画布
- 节点卡片
- Copilot 右侧面板
- 底部浮动工具栏
- 任务状态展示

### 3.2 Application Layer
- 工作流编排调用
- 任务执行控制
- 项目、资产、节点、运行记录的应用服务

负责：
- 接收用户请求
- 调用模型接口层
- 组织任务流程
- 处理节点生命周期

### 3.3 Domain Layer
- 统一模型能力接口
- 工作流实体定义
- 任务状态定义
- 节点输入输出结构定义

负责：
- 抽象推理、视觉理解、图片生成、视频生成能力
- 定义领域模型与类型系统

### 3.4 Infrastructure Layer
- LangChain
- LangGraph
- 模型供应商 SDK
- 数据库存储
- 对象存储

负责：
- 各类模型 provider 的具体实现
- 工作流运行时实现
- 数据持久化

### 3.5 Integration Layer
- 外部模型服务
- 文件存储
- 日志系统
- 监控与埋点

## 4. 第一阶段推荐技术栈与版本

以下版本基于当前可用稳定版本整理，建议第一阶段直接锁定。

## 4.1 前端核心

| 技术 | 推荐版本 | 说明 |
|---|---:|---|
| `next` | `16.2.3` | 主应用框架，使用 App Router |
| `react` | `19.2.0` | 前端核心框架 |
| `react-dom` | `19.2.0` | React DOM 渲染 |
| `typescript` | `5.9.3` | 类型系统 |
| `tailwindcss` | `4.1.16` | 样式系统 |
| `framer-motion` | `12.23.24` | 动效 |
| `reactflow` | `11.11.4` | 画布与节点连线 |
| `lucide-react` | `0.544.0` | 图标系统 |
| `zod` | `4.1.12` | 运行时 schema 校验 |
| `zustand` | `5.0.8` | 轻量状态管理 |
| `@tanstack/react-query` | `5.90.5` | 服务端状态与缓存 |

说明：
- React 采用 `19.2.0`，与当前 Next 主版本匹配更稳定
- Tailwind 使用 `4.x`，但如果落地过程中发现 `shadcn/ui` 某些脚手架兼容问题，可临时退回 `3.4.x`
- `reactflow` 选用 `11.11.4` 足以支撑第一阶段画布需求，先避免大版本迁移风险

## 4.2 UI 基础层

`shadcn/ui` 不属于传统意义上的运行时组件库版本锁定方式，通常按需生成组件代码进入项目，因此建议锁定其依赖组合：

| 技术 | 推荐版本 | 说明 |
|---|---:|---|
| `@radix-ui/react-dialog` | `1.1.15` | 对话框 |
| `@radix-ui/react-scroll-area` | `1.2.10` | 滚动容器 |
| `@radix-ui/react-dropdown-menu` | `2.1.16` | 下拉菜单 |
| `class-variance-authority` | `0.7.1` | 组件变体 |
| `clsx` | `2.1.1` | class 合并 |
| `tailwind-merge` | `3.3.1` | Tailwind class 合并 |

说明：
- UI 层使用 `shadcn/ui + Radix UI + Tailwind` 的组合
- 只将其作为基础组件库，不将核心画布、节点 UI、Copilot 面板完全交给组件库实现

## 4.3 AI 编排与模型框架

| 技术 | 推荐版本 | 说明 |
|---|---:|---|
| `@langchain/core` | `1.1.39` | LangChain 核心抽象 |
| `langchain` | `1.3.2` | 通用链式与工具能力 |
| `@langchain/langgraph` | `1.2.8` | 工作流/状态图编排核心 |
| `ai` | `5.0.12` | Vercel AI SDK，用于流式交互体验 |
| `@ai-sdk/openai` | `3.0.53` | OpenAI 适配器 |

说明：
- `LangChain` 和 `LangGraph` 明确要求使用 `1.0.0` 以上版本
- 第一阶段把 `LangGraph` 作为工作流编排主框架
- `LangChain` 主要承担 prompt、messages、structured output、tool abstraction 等能力
- `Vercel AI SDK` 主要用于前端/服务端流式对话体验，不承担复杂工作流编排职责

## 4.4 工程与通用依赖

| 技术 | 推荐版本 | 说明 |
|---|---:|---|
| `uuid` | `13.0.0` | 唯一 ID 生成 |
| `dotenv` | `17.2.3` | 环境变量管理 |

## 4.5 后续阶段可接入依赖

第一阶段文档先预留，不强制安装：

- 数据库：`postgres`
- ORM：`drizzle` 或 `prisma`
- Redis：任务状态与缓存
- 对象存储：S3 兼容存储
- 鉴权：`next-auth` 或自定义 session
- 可观测性：OpenTelemetry / Sentry

## 5. 版本策略

### 5.1 锁定策略
- 核心依赖统一锁定到明确版本，不使用宽泛 `^` 范围
- 第一阶段完成之前，不主动升级 `Next`、`React`、`LangChain`、`LangGraph`
- 所有模型 provider SDK 单独包裹在 infrastructure 层，避免升级影响业务层

### 5.2 升级策略
- 每个迭代周期集中处理一次依赖升级
- 升级前先看 API breaking changes
- 只有当新版本显著提升模型编排、流式输出或性能稳定性时才升级

## 6. 代码分层约束

## 6.1 不允许的写法

- UI 页面中直接调用外部模型 SDK
- 应用服务中直接写死 OpenAI、Gemini、Flux 等 provider 名称
- 工作流节点逻辑散落在 React 组件中
- 业务代码直接依赖 `LangGraph` 节点实现细节

## 6.2 允许的写法

- UI 只调用 server actions / route handlers / application services
- 业务层只依赖统一的模型接口
- infrastructure 层负责真实 provider 适配
- workflow runtime 只在专门的 orchestration 模块中实现

## 7. 模型接口层设计

第一阶段核心目标不是马上接齐所有模型，而是先设计可扩展的统一能力抽象。

## 7.1 能力分类

- `reasoning`：推理、规划、总结、文案生成
- `vision`：图片理解、商品分析、模特分析、参考图分析
- `image`：图片生成
- `video`：视频生成

## 7.2 统一接口定义建议

```ts
export interface ReasoningModel {
  generate(input: ReasoningInput): Promise<ReasoningResult>;
  stream?(input: ReasoningInput): AsyncIterable<ReasoningChunk>;
}

export interface VisionModel {
  analyze(input: VisionInput): Promise<VisionResult>;
}

export interface ImageGenerationModel {
  generate(input: ImageGenerationInput): Promise<ImageGenerationResult>;
}

export interface VideoGenerationModel {
  generate(input: VideoGenerationInput): Promise<VideoGenerationResult>;
}
```

## 7.3 注册与路由层

```ts
export interface ModelRegistry {
  reasoning(preset?: string): ReasoningModel;
  vision(preset?: string): VisionModel;
  image(preset?: string): ImageGenerationModel;
  video(preset?: string): VideoGenerationModel;
}
```

说明：
- `preset` 用于按场景选择模型配置，如 `planner`、`asset-analysis`、`campaign-image`
- 业务层只依赖 `ModelRegistry`
- 具体 provider 由配置文件和 infrastructure 层决定

## 7.4 Provider 实现建议

第一阶段可按以下命名约定组织：

- `OpenAIReasoningModel`
- `OpenAIVisionModel`
- `OpenAIImageModel`
- `MockVideoModel`

后续可扩展：
- `GeminiReasoningModel`
- `GeminiVisionModel`
- `FluxImageModel`
- `RunwayVideoModel`

## 8. LangGraph 工作流设计

LangGraph 负责描述 FlowGen 的多步骤任务图，而不是所有业务逻辑本身。

## 8.1 第一阶段工作流节点建议

- `analyze-assets`
- `plan-campaign`
- `generate-copy-plan`
- `generate-image-variants`
- `summarize-results`

## 8.2 状态对象建议

```ts
export interface WorkflowState {
  projectId: string;
  runId: string;
  userPrompt: string;
  assets: AssetRef[];
  planning?: PlanningResult;
  copyPlans?: CopyPlanResult[];
  imageResults?: ImageResult[];
  summary?: SummaryResult;
  status: "idle" | "running" | "completed" | "failed";
}
```

## 8.3 设计原则

- 工作流状态必须序列化
- 每个节点输入输出可追踪
- 节点失败后支持重试
- 支持后续扩展分支与并行执行

## 9. 前端状态设计

前端建议分三类状态：

### 9.1 UI State
- 面板开关
- 当前选中的节点
- 当前画布缩放比例
- 节点 hover / active 状态

建议使用：
- `zustand`

### 9.2 Server State
- 项目详情
- 资产列表
- 节点列表
- 运行记录

建议使用：
- `@tanstack/react-query`

### 9.3 Form/Input State
- Copilot 输入框
- 当前模式
- 当前模型选择

建议使用：
- React 本地 state 或轻量 form state

## 10. 目录结构建议

```txt
src/
  app/
    (workspace)/
      page.tsx
      layout.tsx
    api/
      chat/route.ts
      workflow/route.ts

  components/
    ui/
    workspace/
    canvas/
    copilot/
    nodes/

  lib/
    utils/
    constants/
    schemas/

  domain/
    models/
    workflow/
    providers/
    types/

  application/
    services/
    use-cases/
    orchestrators/

  infrastructure/
    ai/
      registry/
      providers/
      langgraph/
    persistence/
    storage/

  stores/
  hooks/
```

## 11. 第一阶段 API 边界建议

## 11.1 `/api/chat`
负责：
- Copilot 输入
- 流式回复
- 轻量任务解释

## 11.2 `/api/workflow`
负责：
- 启动工作流
- 返回 runId
- 获取工作流执行状态

## 11.3 `/api/assets`
负责：
- 上传素材
- 获取素材列表

## 12. 数据对象建议

第一阶段建议至少定义以下对象：

- `Project`
- `Asset`
- `Node`
- `Edge`
- `WorkflowRun`
- `ChatMessage`
- `GenerationResult`

## 13. 视觉实现建议

### 13.1 组件库使用边界

使用 `shadcn/ui` 的场景：
- Button
- Input
- ScrollArea
- Dialog
- DropdownMenu
- Tabs

自定义实现的场景：
- 画布背景
- 节点卡片
- 结果大图卡片
- 节点连线视觉
- Copilot 专属消息样式
- 底部悬浮工具栏

### 13.2 视觉风格约束
- 避免中后台风格
- 保持大留白和浅色背景
- 避免过度依赖默认组件样式
- 节点卡片和面板要明显自定义

## 14. 第一阶段实现范围

第一阶段只实现以下能力：

- 项目基础壳子
- 工作画布静态结构
- 资产节点展示
- 文本规划节点展示
- 图像结果节点展示
- Copilot 面板
- 模型接口层骨架
- LangGraph 工作流骨架
- Mock provider + 至少一个真实 reasoning provider 接口

暂不实现：
- 视频生成真实能力
- 多人协作
- 权限系统
- 复杂持久化
- 生产级可观测性

## 15. 推荐安装版本清单

建议第一阶段安装如下明确版本：

```bash
next@16.2.3
react@19.2.0
react-dom@19.2.0
typescript@5.9.3
tailwindcss@4.1.16
framer-motion@12.23.24
reactflow@11.11.4
lucide-react@0.544.0
zod@4.1.12
zustand@5.0.8
@tanstack/react-query@5.90.5
@langchain/core@1.1.39
langchain@1.3.2
@langchain/langgraph@1.2.8
ai@5.0.12
@ai-sdk/openai@3.0.53
@radix-ui/react-dialog@1.1.15
@radix-ui/react-scroll-area@1.2.10
@radix-ui/react-dropdown-menu@2.1.16
class-variance-authority@0.7.1
clsx@2.1.1
tailwind-merge@3.3.1
uuid@13.0.0
dotenv@17.2.3
```

## 16. 开发顺序建议

### 阶段一：工程初始化
- 初始化 Next.js + TypeScript
- 接入 Tailwind
- 接入 shadcn/ui 基础组件
- 接入 React Flow

### 阶段二：产品壳子
- 搭建整体布局
- 搭建画布页面
- 搭建右侧 Copilot 面板
- 搭建底部工具栏

### 阶段三：模型接口层
- 定义 domain interfaces
- 实现 registry
- 接入 mock provider
- 接入一个真实 reasoning provider

### 阶段四：工作流编排
- 定义 workflow state
- 实现 LangGraph skeleton
- 接入 Copilot 发起任务

### 阶段五：结果渲染
- 画布中插入节点
- 渲染执行中状态
- 渲染文本与图像结果

## 17. 当前结论

FlowGen for Ecom 第一阶段技术方向明确如下：

- 前端框架：`Next.js + React + TypeScript`
- UI 基础：`Tailwind CSS + shadcn/ui + Radix UI`
- 动效：`Framer Motion`
- 画布：`React Flow`
- 状态：`Zustand + React Query`
- AI 编排：`LangChain 1.x + LangGraph 1.x`
- 流式交互：`Vercel AI SDK`
- 模型层：统一接口抽象 + Provider Registry

这套方案适合先完成“高保真工作流原型 + 模型接口骨架 + 可扩展的 AI 工作流底座”，后续可以平滑接入真实推理、图像和视频能力。
