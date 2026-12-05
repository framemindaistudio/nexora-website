/** Case studies. Only real work goes here, with no invented results. */
export const caseStudies = [
  {
    slug: "nexora-built-from-zero",
    title: "Nexora itself: built from zero",
    status: "In progress · filmed as a live series",
    client: "Nexora Creative",
    disciplines: ["Brand identity", "Logo system", "Website"],
    summary:
      "Our own brand is our first case study. We started from an AI-generated sketch of the logo and rebuilt it as clean, exact geometry, then turned it into a brand system and this website.",
    chapters: [
      {
        title: "From raster sketch to vector system",
        body: "An auto-trace of the textured sketch produced hundreds of wobbly paths, so we rebuilt the mark by hand in code: a 45° N, a single-curve swoosh, an arrow that rises out of the right stem, and a camera-aperture O for the photo and video work.",
      },
      {
        title: "A brand system you can build with",
        body: "Colours taken from the sketch and snapped to the Matte + Grain palette, four typefaces, a grain texture that never touches the logo, and motifs (arrow, aperture, swoosh) reused across the site.",
      },
      {
        title: "A website made for phones first",
        body: "Designed at 360 px first, quick to load on mobile data, and honest by design: no invented clients, numbers or testimonials.",
      },
    ],
    results: null as null | string, // added only when there are real, measurable results
  },
] as const;
