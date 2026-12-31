import React from 'react';

/** Renderiza marcações de destaque (<u>, <b>) preservadas de livros e provas, sem HTML arbitrário. */
const TOKEN = /(<u>|<\/u>|<b>|<\/b>)/g;

export const FormattedText: React.FC<{ text: string }> = ({ text }) => {
  if (!/(<u>|<b>)/.test(text)) return <>{text}</>;

  const nodes: React.ReactNode[] = [];
  let underline = false;
  let bold = false;
  const parts = text.split(TOKEN).filter((p) => p !== '');

  parts.forEach((part, idx) => {
    if (part === '<u>') { underline = true; return; }
    if (part === '</u>') { underline = false; return; }
    if (part === '<b>') { bold = true; return; }
    if (part === '</b>') { bold = false; return; }
    let node: React.ReactNode = part;
    if (underline) node = <u key={`u-${idx}`}>{node}</u>;
    if (bold) node = <strong key={`b-${idx}`}>{node}</strong>;
    nodes.push(node);
  });

  return <>{nodes}</>;
};
