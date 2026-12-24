// The GSM shop on a phone: the real category page (title, chips, bottom bar and product photos are captures of gsm.ir)
// with ten shelves the visitor can try to sell from.
const GS = (() => {
  const FA = ['گوشی موبایل', 'لپ‌تاپ', 'ساعت هوشمند', 'هندزفری', 'لوازم جانبی', 'کارت هدیه', 'یخچال', 'لباسشویی', 'طلا', 'جاروبرقی'];
  const css = '.gs{position:absolute;inset:0;background:#fff;color:#0F1222}.gs .ti{position:absolute;left:0;top:47px;width:390px;height:57px;background:url(asset:g-title.webp) 0 0/390px auto no-repeat}.gs .ch{position:absolute;left:0;top:105px;width:390px;height:60px;background:url(asset:g-chips.webp) 0 0/390px auto no-repeat}'
    + '.gs .grid{position:absolute;left:10px;right:10px;top:172px;display:grid;grid-template-columns:repeat(3,1fr);gap:4px 2px}.gs .grid button{display:flex;flex-direction:column;align-items:center;gap:6px;padding:7px 0 6px;border-radius:20px;font-size:14.5px;font-weight:600;text-align:center;color:#0F1222}'
    + '.gs .ph{position:relative;width:86px;height:86px;border-radius:50%;background:#fff;border:2px solid #A5CBFA;padding:5px}.gs .ph::before{content:"";position:absolute;inset:5px;border-radius:50%;background:#F4F5F8}.gs .ph span{position:absolute;inset:11px;background:url(asset:g-goods.webp) 0 0/1000% 100% no-repeat;mix-blend-mode:multiply}'
    + '.gs .no .ph{border:2px dashed #C9CDD8}.gs .no .ph span{filter:grayscale(1);opacity:.38}.gs .no{color:#8A8FA0}.gs .ph em{position:absolute;left:50%;bottom:-9px;transform:translateX(-50%);padding:1px 11px 2px;border-radius:999px;background:#3F7DF6;color:#fff;font-style:normal;font-size:12.5px;font-weight:700;border:2px solid #fff}.gs .no .ph em{background:#8A8FA0}'
    + '.gs .nv{position:absolute;left:0;bottom:0;width:390px;height:108px;background:linear-gradient(rgba(255,255,255,0),#fff 40%)}.gs .nv::after{content:"";position:absolute;inset:0;background:url(asset:g-nav.webp) 0 0/390px auto no-repeat;filter:drop-shadow(0 6px 14px rgba(20,30,70,.16))}';
  const tile = (i, st) => '<span class="ph"><span style="background-position:' + (i / 9 * 100).toFixed(3) + '% 0"></span>' + (st === 'new' ? '<em>جدید</em>' : st === 'no' ? '<em>به‌زودی</em>' : '') + '</span>' + FA[i];
  return { css: css, FA: FA, tile: tile, wrap: (h) => '<div class="gs"><div class="ti"></div><div class="ch"></div><div class="grid">' + h + '</div><div class="nv"></div></div>' };
})();
if (typeof module !== 'undefined') module.exports = GS;
