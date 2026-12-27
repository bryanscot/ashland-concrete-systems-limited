/* About page content (page: /about/). Edit this file, then run:  node tools/build_pages.mjs
   Every section is hidden until it has entries, so the page never shows an empty box.
   Only add what is true and that you can show: real photos, real documents, real customer words (with permission).
   Photos go in assets/images/about/  (WebP, 1600 x 1000 px, under 300 KB each). */
window.ASHLAND_ABOUT = {
  // One sentence under the page heading.
  lead: "We make and supply concrete products from Murang'a Industrial Park, Makenji, Murang'a, Kenya.",

  // Paragraphs in "Who we are". Add facts such as the year you started only if you can document them.
  story: [
    "Ashland Concrete Systems Limited is a concrete products manufacturer and supplier based at Murang'a Industrial Park, Makenji, in Murang'a, Kenya.",
    "Our range covers cabro and paving blocks, hollow blocks, kerb units, culverts and drainage products. Whether you are a contractor, builder, hardware supplier, developer or homeowner, you can send us the product you have in mind and we will respond with a quotation."
  ],

  // Optional wide photo at the top of the page: { src: "assets/images/about/factory-wide.webp", alt: "…", caption: "…" }
  heroPhoto: {
  src: "assets/images/about/governor-factory-visit.webp",
  alt: "The Governor of Murang'a with Ashland directors and investors inside the Ashland factory",
  caption: "The Governor of Murang'a (in the middle) and his deputy visiting our factory with Ashland directors and investors"
},

  // Optional figures strip. Only documented numbers, for example { value: "3", label: "Product groups" }.
  numbers: [],

  // Photos. Each photo: src, alt (what is visible), caption, group (the heading it appears under).
  // Add "wide: true" to make a photo twice as wide. Groups appear in the order they are first used.
  photos: [
    // { src: "assets/images/about/factory-yard.webp", alt: "The Ashland yard with stacked cabro pavers", caption: "Our yard at Makenji", group: "Our factory and yard" },
    // { src: "assets/images/about/block-machine.webp", alt: "Hollow block machine in operation", caption: "Block-making machine", group: "How we make our products" },
  ],

  // Finished jobs: { title, place, products, photo, alt, note }
  projects: [
    // { title: "Driveway paving", place: "Murang'a", products: "Cabro 60", photo: "assets/images/about/project-driveway.webp", alt: "Cabro 60 driveway", note: "Short factual sentence." },
  ],

  // Certificates and permits you can show: { title, detail, image, file }  (image and file are optional)
  documents: [
    // { title: "KEBS permit", detail: "Permit no. … valid to …", image: "assets/images/about/kebs-permit.webp" },
  ],

  // People: { name, role, photo, alt }
  team: [],

  // Real customer comments, used with permission: { quote, name, role }
  testimonials: []
};
