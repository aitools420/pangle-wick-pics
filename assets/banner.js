/* Pangle beta banner — SINGLE SOURCE OF TRUTH for every page that shows it.
   Injected in-place via document.write during parse, so it lands in normal flow
   with no layout shift and no per-page markup to keep in sync. To change the
   banner anywhere on the site, edit ONLY this file (and bump the ?v= param on
   every including page). */
function pangleCopyCA(el){
  var CA = "0x8CDaf3d630Da9E1450832924D5701CC0500E9cfC";
  var reset = function(){ setTimeout(function(){ el.textContent = "$WICK CA · " + CA; }, 1300); };
  try{
    navigator.clipboard.writeText(CA).then(function(){
      el.textContent = "✓ Copied — official $WICK contract address"; reset();
    }).catch(function(){
      el.textContent = "Copy failed — select the address manually"; reset();
    });
  }catch(e){ el.textContent = "Copy failed — select the address manually"; reset(); }
}
document.write(
  '<style>'
+ '.beta-banner{position:relative;z-index:11;text-align:center;padding:.95rem clamp(1.1rem,4vw,2.4rem);background:linear-gradient(180deg,rgba(255,184,77,.11),rgba(255,184,77,.035));border-bottom:1px solid rgba(255,196,92,.28);box-shadow:0 1px 0 rgba(255,196,92,.10);backdrop-filter:blur(7px);font-family:Inter,system-ui,sans-serif;}'
+ '.beta-banner .beta-tag{display:inline-block;font-size:.66rem;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:#ffcf5c;background:rgba(255,196,92,.12);border:1px solid rgba(255,196,92,.32);padding:.24rem .72rem;border-radius:999px;margin-bottom:.55rem;}'
+ '.beta-banner p{max-width:700px;margin:.5rem auto 0;color:#e0d4ba;font-size:.86rem;line-height:1.55;}'
+ '.beta-banner p:first-of-type{margin-top:0;}'
+ '.beta-banner .beta-ca{max-width:760px;color:#9a8e76;font-size:.66rem;letter-spacing:.03em;word-break:break-all;cursor:pointer;user-select:all;}'
+ '</style>'
+ '<div class="beta-banner">'
+ '<span class="beta-tag">Early access · Live on mainnet</span>'
+ '<p>Pangle is in early access — the $PANG token is live on PulseChain mainnet — and intended for early testers who understand the network is young and under active development.</p>'
+ '<p><b style="color:#fff;">$WICK is the only tradeable token officially associated with Pangle</b> — $PANG is our deliberately-valueless in-network beta reward token (never sold, no liquidity pool), so any <i>tradeable</i> token claiming to represent this project is not ours. Always verify against the contract address below.</p>'
+ '<p class="beta-ca" onclick="pangleCopyCA(this)" title="Click to copy the official $WICK contract address">$WICK CA · 0x8CDaf3d630Da9E1450832924D5701CC0500E9cfC</p>'
+ '</div>'
);
