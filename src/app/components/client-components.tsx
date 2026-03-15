"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CodeHeader } from "@/components/ui/code-header";
import { DiffLine } from "@/components/ui/diff-line";
import { Toggle } from "@/components/ui/toggle";

export function ClientComponents() {
  const [toggleChecked, setToggleChecked] = useState(false);

  return (
    <>
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Button</h2>
        <p className="text-gray-400 mb-6">
          A versatile button component with multiple variants and sizes.
        </p>

        <div className="space-y-8">
          <div>
            <h3 className="text-lg font-medium mb-4">Variants</h3>
            <div className="flex flex-wrap gap-4">
              <Button>Default</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium mb-4">Sizes</h3>
            <div className="flex flex-wrap items-center gap-4">
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium mb-4">States</h3>
            <div className="flex flex-wrap gap-4">
              <Button>Enabled</Button>
              <Button disabled>Disabled</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Toggle</h2>
        <p className="text-gray-400 mb-6">
          A controlled toggle component using Radix UI.
        </p>

        <div className="space-y-8">
          <div>
            <h3 className="text-lg font-medium mb-4">States</h3>
            <div className="flex flex-wrap gap-4">
              <Toggle
                checked={toggleChecked}
                onCheckedChange={setToggleChecked}
                label="roast mode"
              />
              <Toggle
                checked={!toggleChecked}
                onCheckedChange={(checked) => setToggleChecked(!checked)}
                label="roast mode"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Badge</h2>
        <p className="text-gray-400 mb-6">
          Status badges with different severity levels.
        </p>

        <div className="space-y-8">
          <div>
            <h3 className="text-lg font-medium mb-4">Variants</h3>
            <div className="flex flex-wrap items-center gap-4">
              <Badge variant="critical">
                <span className="w-2 h-2 rounded-full bg-red-500" />
                critical
              </Badge>
              <Badge variant="warning">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                warning
              </Badge>
              <Badge variant="good">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                good
              </Badge>
              <Badge variant="verdict">
                <span className="w-2 h-2 rounded-full bg-red-500" />
                needs_serious_help
              </Badge>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Card</h2>
        <p className="text-gray-400 mb-6">
          A generic container component with border and padding.
        </p>

        <div className="space-y-8">
          <div>
            <Card className="border border-[#27272a] p-5 max-w-lg">
              <h3 className="font-mono text-[13px] mb-2">
                using var instead of const/let
              </h3>
              <p className="font-mono text-xs text-gray-400 leading-relaxed">
                the var keyword is function-scoped rather than block-scoped,
                which can lead to unexpected behavior and bugs.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">CodeHeader</h2>
        <p className="text-gray-400 mb-6">
          Header for code blocks with language indicators and filename.
        </p>

        <div className="space-y-8">
          <div>
            <CodeHeader
              language="javascript"
              filename="calculate.js"
              className="border border-[#27272a] border-b-0"
            />
            <CodeHeader
              language="typescript"
              className="border border-[#27272a] border-b-0"
            />
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">DiffLine</h2>
        <p className="text-gray-400 mb-6">
          Line component for displaying code diffs.
        </p>

        <div className="space-y-8">
          <div>
            <div className="border border-[#27272a] rounded-md overflow-hidden max-w-lg">
              <DiffLine type="removed" content="var total = 0;" />
              <DiffLine type="added" content="const total = 0;" />
              <DiffLine
                type="context"
                content="for (let i = 0; i < items.length; i++) {"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
