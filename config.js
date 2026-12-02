/* =====================================================================
   MOKI CAT ($MOKICAT) — SITE CONFIG
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to update links & the contract
   address. Save the file, redeploy (or re-upload), done.

   • Leave a value as "" (empty) and the site shows a clean
     "Coming Soon — Stay Ready" state automatically.
   • You can use a plain handle OR a full link:
         x: "mokicoin"                  → https://x.com/mokicoin
         x: "https://x.com/mokicoin"    → used as-is
         telegram: "mokiportal"         → https://t.me/mokiportal
         telegram: "https://t.me/+AbCd" → used as-is (invite links work)
   ===================================================================== */
window.MOKI_CONFIG = {

  // ---- Token basics --------------------------------------------------
  name: "Moki Cat",
  ticker: "$MOKICAT",

  // Launch moment (UTC). Format: YYYY-MM-DDTHH:MM:SSZ
  launchDate: "2027-02-20T00:00:00Z",

  // ---- Social links (add later) -------------------------------------
  x: "",          // e.g. "mokicoin"  or  "https://x.com/mokicoin"
  telegram: "",   // e.g. "mokiportal" or "https://t.me/mokiportal"

  // ---- Contract Address (add at launch) -----------------------------
  // Paste the real CA between the quotes. Until then the site shows
  // "COMING SOON — LAUNCHING FEB 20, 2027".
  contractAddress: "",

  // ---- Buy button (optional) ----------------------------------------
  // Paste your DEX swap link (Raydium / Jupiter / Uniswap / pump.fun...).
  // While empty, the main button reads "Stay Ready". Once filled, it
  // automatically becomes "Buy $MOKICAT" and opens this link.
  buyUrl: "",

  // Optional extra links shown in the footer once filled in
  chartUrl: "",   // e.g. DexScreener / Birdeye link
  explorerUrl: "" // e.g. Solscan / Etherscan link
};
