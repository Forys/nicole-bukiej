module.exports = function (eleventyConfig) {
  eleventyConfig.watchIgnores.add("**/assets/**");
  eleventyConfig.watchIgnores.add("**/node_modules/**");
  eleventyConfig.watchIgnores.add("**/_site/**");

  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("regulamin.html");
  eleventyConfig.addPassthroughCopy("polityka-prywatnosci.html");
  eleventyConfig.addPassthroughCopy("style.css");
  eleventyConfig.addPassthroughCopy("script.js");
  eleventyConfig.addPassthroughCopy({ "src/css": "css" });
  eleventyConfig.addPassthroughCopy({ "src/js": "js" });

  return {
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
  };
};
