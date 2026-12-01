import styled from "styled-components";

export const Layout = styled.div`
  width:100%; max-width:1600px; display:grid; grid-template-columns:minmax(300px,380px) minmax(0,1fr); gap:24px;
  @media(max-width:1050px){grid-template-columns:1fr}
`;
export const Composer = styled.section`
  background:var(--color-surface); border:1px solid var(--color-border); border-radius:18px; padding:24px;
  box-shadow:0 8px 28px #0000000a; align-self:start;
  h2{font-size:1.25rem;margin:10px 0 4px;color:var(--color-text)}
  p{color:var(--color-text-secondary);margin:0 0 18px;line-height:1.45}
  label{display:block;font-weight:650;font-size:.9rem;margin:16px 0 7px;color:var(--color-text)}
  input,textarea,select{width:100%;box-sizing:border-box;padding:12px;border:1px solid var(--color-border);border-radius:10px;background:var(--color-background);color:var(--color-text);font:inherit;outline-color:var(--color-primary)}
  textarea{min-height:105px;resize:vertical}
  .choice{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:8px}
  .choice button{padding:12px 8px;border:1px solid var(--color-border);border-radius:11px;background:var(--color-background);color:var(--color-text);font-weight:650;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:7px}
  .choice button.active{border-color:var(--color-primary);background:color-mix(in srgb,var(--color-primary) 12%,var(--color-surface));color:var(--color-primary)}
  .hint{font-size:.8rem;color:var(--color-text-secondary);margin-top:8px}
  .submit{width:100%;margin-top:22px;padding:14px;border:0;border-radius:11px;background:var(--color-primary);color:white;font-weight:750;font-size:1rem;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:9px}
  .submit:disabled{opacity:.55;cursor:wait}.feedback{padding:11px;border-radius:10px;margin-top:12px;background:var(--color-background);font-size:.88rem}
`;
export const Content = styled.div`min-width:0;display:flex;flex-direction:column;gap:18px`;
export const Metrics = styled.div`display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;@media(max-width:600px){grid-template-columns:1fr}`;
export const Metric = styled.div`background:var(--color-surface);border:1px solid var(--color-border);border-radius:15px;padding:16px;display:flex;align-items:center;gap:12px; .icon{width:42px;height:42px;border-radius:12px;background:var(--color-background);display:grid;place-items:center;color:var(--color-primary)}strong{display:block;font-size:1.3rem;color:var(--color-text)}span{font-size:.82rem;color:var(--color-text-secondary)}`;
export const Toolbar = styled.div`display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;.tabs{display:flex;gap:7px;flex-wrap:wrap}button{border:1px solid var(--color-border);background:var(--color-surface);color:var(--color-text);border-radius:10px;padding:10px 13px;font-weight:650;cursor:pointer;display:flex;align-items:center;gap:7px}.tabs button.active{background:var(--color-primary);border-color:var(--color-primary);color:white}.search{display:flex;align-items:center;gap:8px;border:1px solid var(--color-border);background:var(--color-surface);border-radius:10px;padding:0 11px;min-width:220px}.search input{border:0;outline:0;background:transparent;color:var(--color-text);padding:11px 0;width:100%}`;
export const List = styled.div`display:flex;flex-direction:column;gap:9px`;
export const Row = styled.article`display:grid;grid-template-columns:48px minmax(0,1fr) auto auto;align-items:center;gap:13px;background:var(--color-surface);border:1px solid var(--color-border);border-radius:14px;padding:13px 15px;min-width:0;.thumb{width:46px;height:46px;border-radius:12px;background:var(--color-background);display:grid;place-items:center;color:var(--color-primary)}.copy{min-width:0}h3{margin:0 0 4px;font-size:.98rem;color:var(--color-text)}p{margin:0;color:var(--color-text-secondary);font-size:.88rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.meta{font-size:.78rem;color:var(--color-text-secondary);white-space:nowrap}.status{font-size:.76rem;font-weight:700;padding:6px 10px;border-radius:30px;background:#dcfce7;color:#166534;white-space:nowrap}.status.deleted{background:#e5e7eb;color:#374151}.actions{display:flex;gap:5px}button{width:36px;height:36px;border:1px solid var(--color-border);border-radius:9px;background:var(--color-background);color:var(--color-text);display:grid;place-items:center;cursor:pointer}button:disabled{opacity:.5;cursor:wait}@media(max-width:850px){grid-template-columns:42px minmax(0,1fr) auto;.meta{grid-column:2}.status{grid-column:3;grid-row:1}.actions{grid-column:2/-1;justify-content:flex-end}}`;
export const Empty = styled.div`padding:38px 20px;text-align:center;border:1px dashed var(--color-border);border-radius:14px;color:var(--color-text-secondary);background:var(--color-surface)`;

