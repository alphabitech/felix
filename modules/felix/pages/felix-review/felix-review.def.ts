// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Felix Review",
  module: "felix",
  doc_structure: [
    {
      node: "felixreview_section",
      element: SECTION,
      data: { label: "ReviewSection", animation_duration: 1000, class: "py-10" },
      elements: [
        {
          node: "felixreview_stripe1",
          element: DIV,
          data: {
            class: "w-full mb-8",
            inline_css: "height:8px;background:repeating-linear-gradient(45deg,#f59e0b 0,#f59e0b 14px,#0b1220 14px,#0b1220 28px);",
          },
        },
        {
          node: "felixreview_eyebrow",
          element: HEADING,
          data: {
            text: "LO QUE DICEN NUESTROS CLIENTES",
            class: "uppercase tracking-wider text-sm mb-6 self-start",
            inline_css: "background:#f59e0b;color:#0b1220;display:inline-block;padding:4px 14px;font-weight:bold;",
            level: "h3",
            size: "xl",
          },
        },
        {
          node: "felixreview_widget",
          element: REVIEW,
          data: {
            animation_duration: 1000,
            show_avg: 1,
            show_form: 1,
            require_rating: 1,
            message: "¿Trabajamos en su proyecto? Nos encantaría conocer su opinión.",
            reviews: [],
          },
        },
      ],
    },
  ],
  __ENTITY__: "Page Builder",
});
