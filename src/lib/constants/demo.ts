export const demoAssets = [
  {
    id: "asset-product",
    kind: "product",
    label: "OIP-C (1)",
    size: "474 x 586",
    src: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80",
    top: 148,
    left: 260,
  },
  {
    id: "asset-model",
    kind: "model",
    label: "OCB6361B...",
    size: "576 x 1024",
    src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=80",
    top: 360,
    left: 252,
  },
];

export type DemoCopyNode = {
  id: string;
  type: "copy";
  title: string;
  model: string;
  top: number;
  left: number;
  content: string;
  bullets: string[];
};

export type DemoImageNode = {
  id: string;
  type: "image";
  title: string;
  top: number;
  left: number;
  images: string[];
};

export type DemoWorkflowNode = DemoCopyNode | DemoImageNode;

export const demoWorkflowNodes: DemoWorkflowNode[] = [
  {
    id: "copy-plan",
    type: "copy",
    title: "文本生成",
    model: "Planner",
    top: 400,
    left: 530,
    content:
      "请为引导的产品与模特设计两套 4 屏电商详情页的文案与视觉规划方案，产品卖点为轻薄、亲肤、真丝质感与都市优雅。",
    bullets: [
      "方案一：流动的诗意，强调真丝光泽与面料特写。",
      "方案二：都市优雅风，强调模特气质与腰线设计。",
      "输出 Prompt，并生成对应视觉节点。",
    ],
  },
  {
    id: "image-result",
    type: "image",
    title: "详情页结果",
    top: 520,
    left: 860,
    images: [
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80",
    ],
  },
];
