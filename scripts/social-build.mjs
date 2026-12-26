// Keep clip catalog, scoring engine, Reels player and routing intact.
// Swap only the Social Media Algorithm views (`vp`, `yp`, `Sp`, `Cp`, `wp`, `Tp`, `em`, `rm`, `im`, `om`)
// and inject pure helper utilities, failing fast if bundle boundaries change.
export function wireSocial(app, read) {
  const src = read("src/features/social-lab.js");
  function section(name) {
    const startTag = `// === ${name}_START ===`;
    const endTag = `// === ${name}_END ===`;
    const a = src.indexOf(startTag);
    const b = src.indexOf(endTag, a + startTag.length);
    if (a < 0 || b < 0) throw Error("Missing social-lab section: " + name);
    return src.slice(a + startTag.length, b).trim();
  }
  function replaceRange(startMarker, endMarker, replacement, label) {
    const a = app.indexOf(startMarker);
    if (a < 0 || app.indexOf(startMarker, a + 1) !== -1) {
      throw Error("Social lab start anchor changed (" + label + "): " + startMarker);
    }
    const b = app.indexOf(endMarker, a + startMarker.length);
    if (b < 0) {
      throw Error("Social lab end anchor changed (" + label + "): " + endMarker);
    }
    app = app.slice(0, a) + replacement + "\n" + app.slice(b);
  }

  const helpers = section("SOCIAL_HELPERS");
  const vpYp = section("SOCIAL_VP_YP");
  const spToTp = section("SOCIAL_SP_TO_TP");
  const emCode = section("SOCIAL_EM");
  const rmImOm = section("SOCIAL_RM_IM_OM");

  replaceRange(
    "function vp({r:e,n:t,on:n,marked:r=!1,meta:i,big:a=!1}){",
    "function bp({",
    helpers + "\n" + vpYp,
    "helpers+vp+yp"
  );
  replaceRange(
    "function Sp({rows:e}){",
    "function Ep({series:e,step:t,own:n}){",
    spToTp,
    "Sp+Cp+wp+Tp"
  );
  replaceRange(
    "function em({s:e,u:t}){",
    "var tm=[",
    emCode,
    "em"
  );
  replaceRange(
    "function rm({s:e,u:t,go:n}){",
    "function sm({s:e,u:t,k:n,go:r,openJournal:i}){",
    rmImOm,
    "rm+im+om"
  );
  return app;
}
