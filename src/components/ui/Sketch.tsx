/** Plain line symbols for products we have no picture of. They show the type of machine, not the model. */
const S = {
  split: <><rect x="8" y="22" width="80" height="26" rx="5" /><path d="M14 41h68M26 58c-3 5 3 7 0 13M48 58c-3 5 3 7 0 13M70 58c-3 5 3 7 0 13" /></>,
  top: <><rect x="24" y="24" width="48" height="62" rx="3" /><path d="M24 52h48M34 24v-5h28v5M32 60v18M40 60v18M48 60v18M56 60v18M64 60v18M38 12c0-4 4-4 4-8M54 12c0-4 4-4 4-8" /></>,
  side: <><rect x="20" y="8" width="56" height="78" rx="3" /><circle cx="44" cy="28" r="14" /><circle cx="44" cy="66" r="14" /><path d="M66 16v62M44 28l8-7M44 28l-10-2M44 28l2 11M44 66l8-7M44 66l-10-2M44 66l2 11" /></>,
  air: <><rect x="6" y="38" width="84" height="38" rx="3" /><path d="M14 38v-9h20v9M38 38v-9h20v9M62 38v-9h20v9M14 48l12 18M26 48 14 66M34 48l12 18M46 48 34 66M58 46v22M66 46v22M74 46v22M82 46v22M12 76v8M84 76v8M24 20c0-4 4-4 4-8M48 20c0-4 4-4 4-8M72 20c0-4 4-4 4-8" /></>,
  water: <><rect x="8" y="18" width="80" height="24" rx="12" /><rect x="8" y="50" width="80" height="24" rx="12" /><path d="M20 18v24M76 18v24M20 50v24M76 50v24M36 42v8M60 42v8M18 74v10M78 74v10M88 30h6M88 62h6" /></>,
};
export type SketchId = keyof typeof S;
export const Sketch = ({ id }: { id: SketchId }) => <svg className="sketch" viewBox="0 0 96 96" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{S[id]}</svg>;
