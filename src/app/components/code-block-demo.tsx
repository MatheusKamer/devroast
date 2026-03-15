import { CodeBlock } from "@/components/ui/code-block";

export function CodeBlockDemo() {
  return (
    <div>
      <CodeBlock
        code={`function calculateTotal(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    total = total + items[i].price;
  }
  return total;
}`}
        language="javascript"
        filename="calculate.js"
        className="border border-[#27272a] rounded-md overflow-hidden max-w-lg"
      />
    </div>
  );
}
