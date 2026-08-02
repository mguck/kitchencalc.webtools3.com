
function $(sel){ return document.querySelector(sel); }
function $$(sel){ return document.querySelectorAll(sel); }

// 简单的数字格式化
function fmt(n, d=1){ return Number(n).toFixed(d).replace(/\.0$/,''); }

// 显示/隐藏结果
function showResult(id){ $(id).classList.add('active'); }
function hideResult(id){ $(id).classList.remove('active'); }

// 通用的输入验证
function getFloat(id, def=0){ const v=parseFloat($(id)?.value); return isNaN(v)?def:v; }
function getInt(id, def=0){ const v=parseInt($(id)?.value); return isNaN(v)?def:v; }

// 复制到剪贴板
async function copyText(text){
  try{ await navigator.clipboard.writeText(text); alert('Copied to clipboard!'); }
  catch(e){ /* fallback ignored */ }
}

// 平滑滚动到结果
function scrollToResult(id){ setTimeout(()=>$(id)?.scrollIntoView({behavior:'smooth', block:'nearest'}), 100); }

// 移动端菜单切换（预留）
function toggleMenu(){ document.body.classList.toggle('menu-open'); }
