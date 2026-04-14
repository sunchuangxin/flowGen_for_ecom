"use client";

import { useState, useTransition } from "react";
import { motion } from "framer-motion";
import { Bot, ImageIcon, LayoutPanelTop, Sparkles, WandSparkles } from "lucide-react";
import { demoAssets, demoWorkflowNodes, type DemoWorkflowNode } from "@/lib/constants/demo";

export function WorkspaceClient() {
  const [prompt, setPrompt] = useState("帮我基于产品和模特生成两套 4 屏电商详情页方案，偏高级都市感。");
  const [response, setResponse] = useState("你好，需要我为你做些什么？我可以帮你规划工作流、分析素材、优化提示词并生成电商视觉方案。");
  const [nodes, setNodes] = useState<DemoWorkflowNode[]>(demoWorkflowNodes);
  const [isPending, startTransition] = useTransition();

  const runWorkflow = () => {
    startTransition(async () => {
      const res = await fetch("/api/workflow", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = (await res.json()) as {
        planning?: { text?: string };
        nodes?: DemoWorkflowNode[];
      };

      if (data.planning?.text) {
        setResponse(data.planning.text);
      } else if (data.planning) {
        setResponse(JSON.stringify(data.planning));
      }

      if (data.nodes) {
        setNodes(data.nodes);
      }
    });
  };

  return (
    <div className="flex h-screen bg-transparent text-neutral-900">
      <section className="relative flex-1 overflow-hidden">
        <div className="absolute inset-0 opacity-50 [background-image:radial-gradient(rgba(0,0,0,0.08)_0.8px,transparent_0.8px)] [background-size:24px_24px]" />
        <header className="absolute left-0 right-0 top-0 z-20 flex items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3 text-sm font-medium">
            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-black/10 bg-white/80 shadow-sm">
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="flex items-center gap-2">
              <span>Agent2</span>
              <span className="text-xs text-neutral-500">0.2.2</span>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm text-neutral-500">
            <span>98.76</span>
            <span>+</span>
            <span>⟳</span>
            <span>□</span>
          </div>
        </header>

        {demoAssets.map((asset) => (
          <motion.div
            key={asset.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="absolute w-[178px]"
            style={{ top: asset.top, left: asset.left }}
          >
            <div className="mb-2 flex items-center justify-between text-[11px] text-neutral-500">
              <span>{asset.label}</span>
              <span>+</span>
            </div>
            <div className="overflow-hidden rounded-[24px] border border-black/8 bg-white/70 shadow-[0_20px_40px_rgba(0,0,0,0.07)] backdrop-blur-md">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={asset.label} src={asset.src} className="h-auto w-full object-cover" />
            </div>
            <div className="mt-2 text-right text-[11px] text-neutral-400">{asset.size}</div>
          </motion.div>
        ))}

        <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
          <path d="M 420 500 C 500 500, 530 470, 620 445" fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth="2" />
          <path d="M 420 270 C 520 270, 525 380, 620 445" fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth="2" />
          <path d="M 748 470 C 820 470, 860 550, 955 610" fill="none" stroke="rgba(0,0,0,0.12)" strokeWidth="2" />
        </svg>

        {nodes.map((node) =>
          node.type === "copy" ? (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.35 }}
              className="absolute w-[340px] rounded-[28px] border border-black/8 bg-[rgba(255,255,255,0.84)] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.08)] backdrop-blur-xl"
              style={{ top: node.top, left: node.left }}
            >
              <div className="mb-4 flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 font-medium">
                  <LayoutPanelTop className="h-4 w-4" />
                  {node.title}
                </div>
                <span className="text-xs text-neutral-400">{node.model}</span>
              </div>
              <p className="text-sm leading-7 text-neutral-700">{node.content}</p>
              <ul className="mt-4 space-y-2 text-sm text-neutral-600">
                {node.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </motion.div>
          ) : (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.35 }}
              className="absolute w-[340px] overflow-hidden rounded-[30px] border border-black/8 bg-white/85 shadow-[0_24px_60px_rgba(0,0,0,0.08)] backdrop-blur-xl"
              style={{ top: node.top, left: node.left }}
            >
              <div className="grid grid-cols-2 gap-[2px] bg-black/6 p-[2px]">
                {node.images.map((src) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={src} alt={node.title} src={src} className="aspect-[3/4] w-full object-cover" />
                ))}
              </div>
            </motion.div>
          ),
        )}

        <div className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 rounded-full border border-black/8 bg-white/90 p-2 shadow-[0_18px_50px_rgba(0,0,0,0.08)] backdrop-blur">
          <div className="flex items-center gap-2">
            <button className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-white">
              <WandSparkles className="h-5 w-5" />
            </button>
            <button className="flex h-11 w-11 items-center justify-center rounded-full text-neutral-500">
              <ImageIcon className="h-5 w-5" />
            </button>
            <button className="flex h-11 w-11 items-center justify-center rounded-full text-neutral-500">
              <Bot className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      <aside className="m-3 flex w-[360px] flex-col rounded-[32px] border border-black/8 bg-[rgba(255,255,255,0.86)] p-4 shadow-[0_24px_70px_rgba(0,0,0,0.1)] backdrop-blur-xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <div className="text-[34px] font-semibold tracking-[-0.04em]">NODY</div>
            <div className="-mt-1 text-sm text-neutral-400">Copilot</div>
          </div>
          <div className="flex gap-3 text-neutral-400">
            <span>+</span>
            <span>◱</span>
            <span>×</span>
          </div>
        </div>

        <div className="rounded-[24px] bg-neutral-100/90 p-4 text-sm leading-7 text-neutral-700">
          <div className="font-medium text-neutral-900">当前结果</div>
          <div className="mt-2 whitespace-pre-wrap">{response}</div>
        </div>

        <div className="mt-6 flex-1 overflow-hidden">
          <div className="mb-3 flex items-center justify-between text-sm font-medium">
            <span>任务规划</span>
            <span className="text-neutral-400">{isPending ? "执行中" : "已就绪"}</span>
          </div>
          <div className="space-y-4 text-sm text-neutral-700">
            <div className="rounded-2xl border border-black/6 bg-white/70 p-4">
              <div className="font-medium">1. 解析商品与模特资产</div>
              <div className="mt-1 text-neutral-500">识别材质、风格与可延展卖点</div>
            </div>
            <div className="rounded-2xl border border-black/6 bg-white/70 p-4">
              <div className="font-medium">2. 生成两套详情页文案与视觉方案</div>
              <div className="mt-1 text-neutral-500">输出风格方向、分屏内容与 Prompt</div>
            </div>
            <div className="rounded-2xl border border-black/6 bg-[var(--accent-soft)] p-4">
              <div className="font-medium">3. 自动创建图像生成节点</div>
              <div className="mt-1 text-neutral-600">并行为方案一和方案二出图</div>
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-[24px] border border-black/8 bg-white/80 p-3">
          <textarea
            className="h-24 w-full resize-none border-0 bg-transparent text-sm outline-none"
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
          />
          <div className="mt-3 flex items-center justify-between text-xs text-neutral-500">
            <div className="flex items-center gap-2">
              <span>Chat</span>
              <span className="rounded-full bg-black px-2 py-1 text-white">Agent</span>
            </div>
            <button
              type="button"
              className="rounded-full bg-black px-3 py-2 text-white disabled:opacity-40"
              onClick={runWorkflow}
              disabled={isPending}
            >
              {isPending ? "处理中" : "运行工作流"}
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
