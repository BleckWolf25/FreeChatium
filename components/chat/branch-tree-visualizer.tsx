/**
 * @file branch-tree-visualizer.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Branch tree visualizer component for exploring conversation message forks.
 *
 * @description
 * Builds an interactive tree hierarchy of message parent-child relationships, highlights active branch paths,
 * and allows users to jump across message branches in multi-turn conversations.
 *
 * @since 15/07/2026
 * @updated 01/08/2026
 */
// ---------- IMPORTS
import React, { useMemo } from "react"
import { type Message, getActiveMessages } from "@/lib/storage"
import { User, Sparkles } from "lucide-react"

// ---------- INTERFACES
interface BranchTreeVisualizerProps {
  messages: Message[]
  currentMessageId?: string
  onSelect: (id: string) => void
}

interface TreeNode {
  message: Message
  children: TreeNode[]
}

// ---------- HELPER FUNCTION: buildTree
function buildTree(messages: Message[]): TreeNode[] {
  const nodeMap = new Map<string, TreeNode>()
  const roots: TreeNode[] = []

  // Create all nodes
  for (const msg of messages) {
    nodeMap.set(msg.id, { message: msg, children: [] })
  }

  // Build relationships
  for (const msg of messages) {
    const node = nodeMap.get(msg.id)!
    if (msg.parentId && nodeMap.has(msg.parentId)) {
      const parentNode = nodeMap.get(msg.parentId)!
      parentNode.children.push(node)
    } else {
      roots.push(node)
    }
  }

  // Sort children by timestamp so older branches appear first
  const sortNodes = (nodes: TreeNode[]) => {
    nodes.sort((a, b) => a.message.timestamp - b.message.timestamp)
    for (const node of nodes) {
      sortNodes(node.children)
    }
  }
  sortNodes(roots)

  return roots
}

function TreeNodeView({
  node,
  activePathIds,
  currentMessageId,
  onSelect,
}: {
  node: TreeNode
  activePathIds: Set<string>
  currentMessageId?: string
  onSelect: (id: string) => void
}) {
  const isTarget = node.message.id === currentMessageId
  const inActivePath = activePathIds.has(node.message.id)

  const handleSelect = (e: React.MouseEvent) => {
    e.stopPropagation()
    onSelect(node.message.id)
  }

  return (
    <div className="flex flex-col">
      <div
        className={`flex cursor-pointer items-start gap-2 rounded-md p-2 transition-colors ${
          isTarget
            ? "border border-primary/30 bg-primary/20"
            : inActivePath
              ? "bg-muted/50 hover:bg-muted"
              : "hover:bg-muted/50"
        }`}
        onClick={handleSelect}
      >
        <div className="mt-0.5 shrink-0">
          {node.message.role === "assistant" ? (
            <div
              className={`flex h-5 w-5 items-center justify-center rounded-sm ${inActivePath ? "bg-emerald-500/20 text-emerald-500" : "bg-muted text-muted-foreground"}`}
            >
              <Sparkles className="h-3 w-3" />
            </div>
          ) : (
            <div
              className={`flex h-5 w-5 items-center justify-center rounded-sm ${inActivePath ? "bg-blue-500/20 text-blue-500" : "bg-muted text-muted-foreground"}`}
            >
              <User className="h-3 w-3" />
            </div>
          )}
        </div>
        <div className="flex w-full flex-col overflow-hidden">
          <div className="flex items-center justify-between gap-2">
            <span
              className={`text-xs font-medium ${inActivePath ? "text-foreground" : "text-muted-foreground"}`}
            >
              {node.message.role === "assistant" ? "Assistant" : "You"}
            </span>
            <span className="text-[10px] text-muted-foreground opacity-60">
              {new Date(node.message.timestamp).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
          <p
            className={`truncate text-xs ${inActivePath ? "text-foreground/80" : "text-muted-foreground/60"}`}
          >
            {node.message.content || "(Empty)"}
          </p>
        </div>
      </div>

      {node.children.length > 0 && (
        <div className="mt-1 ml-3 flex flex-col gap-1 border-l-2 border-border/50 pl-3">
          {node.children.map((child) => (
            <TreeNodeView
              key={child.message.id}
              node={child}
              activePathIds={activePathIds}
              currentMessageId={currentMessageId}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  )
}

// ---------- COMPONENT: BranchTreeVisualizer
export function BranchTreeVisualizer({
  messages,
  currentMessageId,
  onSelect,
}: BranchTreeVisualizerProps) {
  const treeRoots = useMemo(() => buildTree(messages), [messages])

  // Calculate active path to highlight
  const activePathIds = useMemo(() => {
    if (!currentMessageId || messages.length === 0) return new Set<string>()
    // create a fake thread to reuse getActiveMessages logic
    const fakeThread = {
      id: "fake",
      title: "fake",
      createdAt: 0,
      updatedAt: 0,
      provider: "puter" as const,
      modelId: "",
      messages,
      currentMessageId,
    }
    const activeMsgs = getActiveMessages(fakeThread)
    return new Set(activeMsgs.map((m) => m.id))
  }, [messages, currentMessageId])

  if (messages.length === 0) {
    return (
      <div className="p-4 text-center text-sm text-muted-foreground">
        No messages in this thread.
      </div>
    )
  }

  return (
    <div className="flex w-full flex-col gap-2">
      {treeRoots.map((root) => (
        <TreeNodeView
          key={root.message.id}
          node={root}
          activePathIds={activePathIds}
          currentMessageId={currentMessageId}
          onSelect={onSelect}
        />
      ))}
    </div>
  )
}
