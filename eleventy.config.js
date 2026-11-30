export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/admin");
  eleventyConfig.addFilter("mapsUrl", (l) =>
    "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(`${l.venue}, ${l.street}, ${l.suburb}`));
  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
