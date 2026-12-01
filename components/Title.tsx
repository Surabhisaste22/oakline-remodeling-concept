import { Fragment, type ElementType } from "react";

/** Renders "Recent *rooms*" with the starred word in the italic accent face. */
export function Title({ as: Tag = "h2", text, className = "" }: { as?: ElementType; text: string; className?: string }) {
  return (
    <Tag className={className}>
      {text.split(/\*([^*]+)\*/g).map((part, i) => (i % 2 ? <em key={i}>{part}</em> : <Fragment key={i}>{part}</Fragment>))}
    </Tag>
  );
}
