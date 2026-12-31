"use client"

import { File, Folder } from "lucide-react"
import { Tree, type TreeNode } from "@aetherstack/ui"
import { ComponentPage } from "@/components/component-page"
import { TREE_SOURCE } from "@/lib/registry-source"

const FILES: TreeNode[] = [
  {
    id: "src",
    label: "src",
    icon: <Folder />,
    children: [
      {
        id: "components",
        label: "components",
        icon: <Folder />,
        children: [
          { id: "button", label: "button.tsx", icon: <File /> },
          { id: "tree", label: "tree.tsx", icon: <File /> },
        ],
      },
      { id: "app", label: "app.tsx", icon: <File /> },
    ],
  },
  { id: "readme", label: "README.md", icon: <File /> },
]

const PERMISSIONS: TreeNode[] = [
  {
    id: "billing",
    label: "Billing",
    children: [
      { id: "billing.view", label: "View invoices" },
      { id: "billing.edit", label: "Change plan" },
    ],
  },
  {
    id: "members",
    label: "Members",
    children: [
      { id: "members.invite", label: "Invite people" },
      { id: "members.remove", label: "Remove people" },
    ],
  },
]

export default function TreePage() {
  return (
    <ComponentPage
      name="Tree"
      description="Nested items such as folders, categories and permissions. Select one item, or add checkboxes to pick many."
      features={[
        "Full keyboard support, including type to find",
        "Checkboxes that follow parents and children",
        "Children can load on demand",
        "Mirrors in right-to-left languages",
      ]}
      preview={
        <Tree
          label="Files"
          nodes={FILES}
          defaultExpandedIds={["src", "components"]}
          defaultSelectedId="tree"
          className="w-64"
        />
      }
      previewCode={`import { File, Folder } from "lucide-react"
import { Tree, type TreeNode } from "@/components/ui/tree"

const files: TreeNode[] = [
  {
    id: "src",
    label: "src",
    icon: <Folder />,
    children: [{ id: "app", label: "app.tsx", icon: <File /> }],
  },
  { id: "readme", label: "README.md", icon: <File /> },
]

export function FileTree() {
  return (
    <Tree
      label="Files"
      nodes={files}
      defaultExpandedIds={["src"]}
      onSelectedIdChange={(id) => console.log(id)}
    />
  )
}`}
      cliInstall="npx @aetherstack/cli add tree"
      manualInstallCode={TREE_SOURCE}
      examples={[
        {
          title: "Permissions with checkboxes",
          preview: (
            <Tree
              label="Permissions"
              nodes={PERMISSIONS}
              checkable
              defaultExpandedIds={["billing", "members"]}
              defaultCheckedIds={["billing.view", "members.invite", "members.remove"]}
              className="w-64"
            />
          ),
          code: `<Tree
  label="Permissions"
  nodes={permissions}
  checkable
  defaultExpandedIds={["billing", "members"]}
  defaultCheckedIds={["billing.view", "members.invite", "members.remove"]}
/>`,
        },
      ]}
      props={[
        {
          name: "label",
          type: "string",
          default: "—",
          description: "Accessible name of the tree.",
        },
        {
          name: "nodes",
          type: "TreeNode[]",
          default: "—",
          description:
            "Items with an id and label, plus optional icon, children, hasChildren, loading and disabled.",
        },
        {
          name: "expandedIds / defaultExpandedIds / onExpandedIdsChange",
          type: "string[]",
          default: "[]",
          description:
            "Open items. To load children on demand, set hasChildren and load them when the item opens.",
        },
        {
          name: "selectedId / defaultSelectedId / onSelectedIdChange",
          type: "string | null",
          default: "null",
          description: "The selected item.",
        },
        {
          name: "checkable",
          type: "boolean",
          default: "false",
          description: "Adds checkboxes in place of selection.",
        },
        {
          name: "checkedIds / defaultCheckedIds / onCheckedIdsChange",
          type: "string[]",
          default: "[]",
          description: "Checked items that have no children. Parents follow from them.",
        },
        {
          name: "renderLabel",
          type: "(node: TreeNode) => ReactNode",
          default: "—",
          description: "Custom content for each label. Don't put buttons or links in it.",
        },
      ]}
      a11yNotes={[
        "Follows the tree pattern: up and down arrows move, right opens and left closes.",
        "Typing letters jumps to the next matching item.",
        "A partly checked parent is announced as mixed.",
      ]}
    />
  )
}
