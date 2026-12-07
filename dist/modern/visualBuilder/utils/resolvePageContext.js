import "../../chunk-5WRI5ZAA.js";

// src/visualBuilder/utils/resolvePageContext.ts
import Config from "../../configManager/configManager.js";
var PAGE_CONTEXT_META_NAMES = {
  entryUid: "contentstack:entry-uid",
  contentTypeUid: "contentstack:content-type-uid",
  compositionUid: "contentstack:composition-uid"
};
function readMetaTag(name) {
  return document.querySelector(`meta[name="${name}"]`)?.getAttribute("content") ?? void 0;
}
function pageContextFromMetaTags() {
  return {
    entryUid: readMetaTag(PAGE_CONTEXT_META_NAMES.entryUid),
    contentTypeUid: readMetaTag(PAGE_CONTEXT_META_NAMES.contentTypeUid),
    compositionUid: readMetaTag(PAGE_CONTEXT_META_NAMES.compositionUid)
  };
}
function resolvePageContext() {
  const sources = [
    Config.get().pageContext,
    window.__CS_PAGE_CONTEXT__,
    pageContextFromMetaTags()
  ];
  const firstOf = (field) => sources.find((source) => source?.[field] != null)?.[field] ?? void 0;
  const entryUid = firstOf("entryUid");
  const templateSource = entryUid ? sources.find(
    (source) => source?.entryUid === entryUid && Boolean(source.compositionUid)
  ) : void 0;
  return {
    entryUid,
    contentTypeUid: firstOf("contentTypeUid"),
    compositionUid: templateSource?.compositionUid
  };
}
export {
  resolvePageContext
};
//# sourceMappingURL=resolvePageContext.js.map