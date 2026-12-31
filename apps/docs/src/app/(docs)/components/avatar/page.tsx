import { Avatar, AvatarImage, AvatarFallback, AvatarGroup } from "@aetherstack/ui"
import { ComponentPage } from "@/components/component-page"
import { AVATAR_SOURCE } from "@/lib/registry-source"

export default function AvatarPage() {
  return (
    <ComponentPage
      name="Avatar"
      description="A circular image element with an automatic fallback to initials or a placeholder when the image is unavailable."
      radixSource="https://www.radix-ui.com/primitives/docs/components/avatar"
      features={[
        "Graceful fallback — shows initials or placeholder when image fails or is absent",
        "AvatarGroup stacks multiple avatars with configurable max and overflow count",
        "Optional status shows a StatusDot on the corner",
        "Consistent 40×40 px default size, fully overridable via className",
        "Forwards refs to underlying Radix primitives",
      ]}
      preview={
        <div className="flex flex-wrap items-center gap-4">
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
            <AvatarFallback>SC</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <AvatarGroup max={3}>
            <Avatar>
              <AvatarFallback>A</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>B</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>C</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>D</AvatarFallback>
            </Avatar>
          </AvatarGroup>
        </div>
      }
      previewCode={`import { Avatar, AvatarImage, AvatarFallback, AvatarGroup } from "@/components/ui/avatar"

export function AvatarDemo() {
  return (
    <div className="flex items-center gap-4">
      {/* With image */}
      <Avatar>
        <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
        <AvatarFallback>SC</AvatarFallback>
      </Avatar>

      {/* Fallback initials */}
      <Avatar>
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>

      {/* Group with overflow */}
      <AvatarGroup max={3}>
        <Avatar><AvatarFallback>A</AvatarFallback></Avatar>
        <Avatar><AvatarFallback>B</AvatarFallback></Avatar>
        <Avatar><AvatarFallback>C</AvatarFallback></Avatar>
        <Avatar><AvatarFallback>D</AvatarFallback></Avatar>
      </AvatarGroup>
    </div>
  )
}`}
      cliInstall={`npx @aetherstack/cli add avatar`}
      manualInstallCode={AVATAR_SOURCE}
      manualSteps={[
        {
          title: "Install dependencies",
          code: `npm install @radix-ui/react-avatar`,
          filename: "terminal",
        },
        {
          title: "Registry dependency",
          code: `npx @aetherstack/cli add status-dot`,
          filename: "terminal",
        },
      ]}
      examples={[
        {
          title: "With image",
          description:
            "Provide a src URL via AvatarImage. If the image loads successfully, AvatarFallback is hidden.",
          preview: (
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
              <AvatarFallback>SC</AvatarFallback>
            </Avatar>
          ),
          code: `<Avatar>
  <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
  <AvatarFallback>SC</AvatarFallback>
</Avatar>`,
        },
        {
          title: "With status",
          description: "Pass status to render a StatusDot on the bottom-right corner.",
          preview: (
            <Avatar status="finished">
              <AvatarFallback>AM</AvatarFallback>
            </Avatar>
          ),
          code: `<Avatar status="finished">
  <AvatarFallback>AM</AvatarFallback>
</Avatar>`,
        },
        {
          title: "Fallback initials",
          description:
            "When no image src is provided, or the image fails to load, AvatarFallback is shown instead.",
          preview: (
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>AB</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>MR</AvatarFallback>
              </Avatar>
            </div>
          ),
          code: `<Avatar>
  <AvatarFallback>JD</AvatarFallback>
</Avatar>

<Avatar>
  <AvatarFallback>AB</AvatarFallback>
</Avatar>`,
        },
        {
          title: "AvatarGroup with max",
          description:
            "Stack multiple avatars together. Set max to limit visible avatars — excess are shown as a +N overflow badge.",
          preview: (
            <AvatarGroup max={3}>
              <Avatar>
                <AvatarFallback>AL</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>BK</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>CM</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>DN</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>EO</AvatarFallback>
              </Avatar>
            </AvatarGroup>
          ),
          code: `<AvatarGroup max={3}>
  <Avatar><AvatarFallback>AL</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>BK</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>CM</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>DN</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>EO</AvatarFallback></Avatar>
</AvatarGroup>
{/* Shows 3 avatars + "+2" overflow */}`,
        },
        {
          title: "Sizes and shapes",
          description: "Square suits companies and workspaces.",
          preview: (
            <div className="flex flex-wrap items-center gap-3">
              {(["xs", "sm", "default", "lg", "xl"] as const).map((size) => (
                <Avatar key={size} size={size}>
                  <AvatarFallback>AL</AvatarFallback>
                </Avatar>
              ))}
              <Avatar shape="square" size="lg">
                <AvatarFallback>NW</AvatarFallback>
              </Avatar>
            </div>
          ),
          code: `<div className="flex flex-wrap items-center gap-3">
  {(["xs", "sm", "default", "lg", "xl"] as const).map((size) => (
    <Avatar key={size} size={size}>
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
  ))}
  <Avatar shape="square" size="lg">
    <AvatarFallback>NW</AvatarFallback>
  </Avatar>
</div>`,
        },
        {
          title: "Group with a total",
          description: "Pass the first few people and the real number.",
          preview: (
            <div className="w-full max-w-sm">
              <AvatarGroup size="sm" total={48}>
                {["AL", "BK", "CM"].map((initials) => (
                  <Avatar key={initials}>
                    <AvatarFallback>{initials}</AvatarFallback>
                  </Avatar>
                ))}
              </AvatarGroup>
            </div>
          ),
          code: `<AvatarGroup size="sm" total={48}>
  {["AL", "BK", "CM"].map((initials) => (
    <Avatar key={initials}>
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
  ))}
</AvatarGroup>`,
        },
      ]}
      props={[
        {
          name: "size",
          type: '"xs" | "sm" | "default" | "lg" | "xl"',
          default: '"default"',
          description: "24, 32, 40, 48 or 64px. Inside AvatarGroup it follows the group.",
        },
        {
          name: "shape",
          type: '"circle" | "square"',
          default: '"circle"',
          description: "Square suits companies.",
        },

        {
          name: "status",
          type: "StatusDotStatus",
          description: "Shows a StatusDot on the corner.",
        },
        {
          name: "className",
          type: "string",
          description:
            "Additional class names applied to the Avatar root (40×40 circle by default).",
        },
        {
          name: "...props",
          type: "React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Root>",
          description: "All Radix Avatar Root props are forwarded.",
        },
      ]}
      propGroups={[
        {
          title: "AvatarImage",
          props: [
            {
              name: "src",
              type: "string",
              description: "URL of the avatar image.",
            },
            {
              name: "alt",
              type: "string",
              description: "Alt text for the image — important for screen readers.",
            },
            {
              name: "className",
              type: "string",
              description: "Additional class names applied to the image element.",
            },
          ],
        },
        {
          title: "AvatarFallback",
          props: [
            {
              name: "children",
              type: "ReactNode",
              description: "Content shown when the image is unavailable. Typically 1–2 initials.",
            },
            {
              name: "className",
              type: "string",
              description: "Additional class names applied to the fallback element.",
            },
          ],
        },
        {
          title: "AvatarGroup",
          props: [
            {
              name: "size",
              type: "AvatarSize",
              default: '"default"',
              description: "Size of every avatar in the group.",
            },
            {
              name: "total",
              type: "number",
              description: "Real number of people, when you pass only the first few.",
            },

            {
              name: "children",
              type: "ReactNode",
              required: true,
              description: "Avatar elements to display in the group.",
            },
            {
              name: "max",
              type: "number",
              description: "Maximum number of avatars to show. Excess is rendered as a +N badge.",
            },
            {
              name: "className",
              type: "string",
              description: "Additional class names applied to the group container.",
            },
          ],
        },
      ]}
      a11yNotes={[
        "Always provide a meaningful alt on AvatarImage for screen readers.",
        "AvatarFallback is announced when no image is present — keep initials short and meaningful.",
        "The avatar circle has overflow: hidden applied — decorative images need no extra aria attributes.",
      ]}
    />
  )
}
