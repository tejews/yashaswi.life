// contentlayer.config.ts
import { defineDocumentType, makeSource } from "contentlayer/source-files";
var JourneyChapter = defineDocumentType(() => ({
  name: "JourneyChapter",
  filePathPattern: "journey/**/*.mdx",
  contentType: "mdx",
  fields: {
    id: { type: "string", required: true },
    order: { type: "number", required: true },
    title: { type: "string", required: true },
    sanskrit: { type: "string", required: true },
    sanskritMeaning: { type: "string", required: true },
    subtitle: { type: "string", required: true },
    ritual: { type: "string", required: true },
    ritualLabel: { type: "string", required: true },
    color: { type: "string", required: true },
    bgColor: { type: "string", required: true },
    slug: { type: "string", required: false }
  },
  computedFields: {
    slug: { type: "string", resolve: (doc) => doc._raw.flattenedPath.replace("journey/", "") }
  }
}));
var WorkProject = defineDocumentType(() => ({
  name: "WorkProject",
  filePathPattern: "work/**/*.mdx",
  contentType: "mdx",
  fields: {
    title: { type: "string", required: true },
    description: { type: "string", required: true },
    role: { type: "string", required: true },
    year: { type: "string", required: true },
    tags: { type: "list", of: { type: "string" }, required: true },
    link: { type: "string", required: false },
    github: { type: "string", required: false },
    image: { type: "string", required: false },
    featured: { type: "boolean", default: false }
  },
  computedFields: {
    slug: { type: "string", resolve: (doc) => doc._raw.flattenedPath.replace("work/", "") }
  }
}));
var Philosophy = defineDocumentType(() => ({
  name: "Philosophy",
  filePathPattern: "philosophy/**/*.mdx",
  contentType: "mdx",
  fields: {
    id: { type: "string", required: true },
    order: { type: "number", required: true },
    title: { type: "string", required: true },
    sanskrit: { type: "string", required: false },
    principle: { type: "string", required: true }
  },
  computedFields: {
    slug: { type: "string", resolve: (doc) => doc._raw.flattenedPath.replace("philosophy/", "") }
  }
}));
var contentlayer_config_default = makeSource({
  contentDirPath: "./content",
  documentTypes: [JourneyChapter, WorkProject, Philosophy]
});
export {
  contentlayer_config_default as default
};
//# sourceMappingURL=compiled-contentlayer-config-JAL2LKZT.mjs.map
