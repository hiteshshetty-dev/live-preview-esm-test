import "../../chunk-5WRI5ZAA.js";

// src/visualBuilder/utils/resolvePageContext.ts
import Config from "../../configManager/configManager.js";
var PAGE_CONTEXT_META_NAMES = {
  entryUid: "contentstack:entry-uid",
  contentTypeUid: "contentstack:content-type-uid",
  compositionUid: "contentstack:composition-uid"
};
function readMetaTag(name) {
  var _a;
  return ((_a = document.querySelector(`meta[name="${name}"]`)) == null ? void 0 : _a.getAttribute("content")) ?? void 0;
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
  const firstOf = (field) => {
    var _a;
    return ((_a = sources.find((source) => (source == null ? void 0 : source[field]) != null)) == null ? void 0 : _a[field]) ?? void 0;
  };
  const entryUid = firstOf("entryUid");
  const templateSource = entryUid ? sources.find(
    (source) => (source == null ? void 0 : source.entryUid) === entryUid && Boolean(source.compositionUid)
  ) : void 0;
  return {
    entryUid,
    contentTypeUid: firstOf("contentTypeUid"),
    compositionUid: templateSource == null ? void 0 : templateSource.compositionUid
  };
}
export {
  resolvePageContext
};
//# sourceMappingURL=resolvePageContext.js.map