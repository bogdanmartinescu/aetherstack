import { LoginBlock } from "@aetherstack/blocks"
import { ConversationStarter, MetricCard } from "@aetherstack/patterns"
import { Badge, badgeVariants, Card, CardContent } from "@aetherstack/ui"
import { Button, buttonVariants } from "@aetherstack/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@aetherstack/ui/tabs"
import { InteractiveDemo } from "./interactive-demo"

/**
 * Deliberately a Server Component: it renders client components from each
 * package and calls class helpers on the server, as App Router consumers do.
 */
export default function Page() {
  return (
    <main className="mx-auto grid max-w-2xl gap-6 p-8">
      <Button>Installed from packed @aetherstack/ui</Button>
      <a href="#login" className={buttonVariants({ variant: "outline" })}>
        Server-styled link
      </a>
      <Card>
        <CardContent>
          <Badge>Server badge</Badge>
          <span className={badgeVariants()}>Server-styled badge</span>
        </CardContent>
      </Card>
      <Tabs defaultValue="first">
        <TabsList>
          <TabsTrigger value="first">First</TabsTrigger>
          <TabsTrigger value="second">Second</TabsTrigger>
        </TabsList>
        <TabsContent value="first">First panel</TabsContent>
        <TabsContent value="second">Second panel</TabsContent>
      </Tabs>
      <MetricCard label="Server metric" value="42" />
      <ConversationStarter
        title="Server starter"
        suggestions={[{ label: "Ask a question", prompt: "Hello" }]}
      />
      <InteractiveDemo />
      <div id="login">
        <LoginBlock />
      </div>
    </main>
  )
}
