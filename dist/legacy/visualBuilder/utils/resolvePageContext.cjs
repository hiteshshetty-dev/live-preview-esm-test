"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/visualBuilder/utils/resolvePageContext.ts
var resolvePageContext_exports = {};
__export(resolvePageContext_exports, {
  resolvePageContext: () => resolvePageContext
});
module.exports = __toCommonJS(resolvePageContext_exports);
var import_configManager = __toESM(require("../../configManager/configManager.cjs"), 1);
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
    import_configManager.default.get().pageContext,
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  resolvePageContext
});
//# sourceMappingURL=resolvePageContext.cjs.map