// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Felix About",
  module: "felix",
  enable_history: 0,
  enable_comments: 0,
  doc_structure: [
    {
      node: "felixabout_hero",
      element: DIV,
      data: { class: "py-20 p-2 lg:p-4", animation_duration: 1000 },
      elements: [
        {
          node: "felixabout_hero_row",
          element: ROW,
          data: {
            layout: "[50,50]",
            class: "max-w-6xl mx-auto gap-8",
            spacing: 1,
            col_padding: "p-0",
            horizontal_alignment: "left",
            vertical_alignment: "top",
            row_height: "auto",
            full_height: false,
          },
          elements: [
            {
              node: "felixabout_hero_img_col",
              element: COL,
              data: { animation: "fade-right", animation_duration: 1000 },
              elements: [
                {
                  node: "felixabout_hero_img",
                  element: IMAGE,
                  data: {
                    class: "overflow-hidden",
                    inline_css: "border-top:4px solid #f59e0b;box-shadow:6px 6px 0 rgba(11,18,32,0.9);",
                    animation_duration: 1000,
                    background_image: [
                      {
                        name: "WhatsApp_Image_2026-07-30_at_8.05.56_PM_1_d7mzmw.jpg",
                        created_at: "2026-07-31T01:37:37.566Z",
                        extention: "jpg",
                        type: "image",
                        app: "felix",
                        storage_driver: "reference",
                        external_id: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461400/WhatsApp_Image_2026-07-30_at_8.05.56_PM_1_d7mzmw.jpg",
                        external_url: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461400/WhatsApp_Image_2026-07-30_at_8.05.56_PM_1_d7mzmw.jpg",
                        src: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461400/WhatsApp_Image_2026-07-30_at_8.05.56_PM_1_d7mzmw.jpg",
                        previewSrc: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461400/WhatsApp_Image_2026-07-30_at_8.05.56_PM_1_d7mzmw.jpg",
                      },
                    ],
                  },
                },
              ],
            },
            {
              node: "felixabout_hero_text_col",
              element: COL,
              data: { animation: "fade-left", animation_duration: 1200 },
              elements: [
                {
                  node: "felixabout_hero_text",
                  element: DIV,
                  data: {
                    class: "flex flex-col justify-center h-full w-full text-left p-8",
                    inline_css: "border-left:8px solid #f59e0b;",
                  },
                  elements: [
                    {
                      node: "felixabout_hero_eyebrow",
                      element: HEADING,
                      data: {
                        text: "CONSTRUCTORA FÉLIX RAMÍREZ • YORO, HONDURAS",
                        class: "uppercase tracking-wider text-sm mb-3 self-start",
                        inline_css: "background:#f59e0b;color:#0b1220;display:inline-block;padding:4px 14px;font-weight:bold;",
                        level: "h3",
                        size: "xl",
                      },
                    },
                    {
                      node: "felixabout_hero_title",
                      element: HEADING,
                      data: {
                        text: "Construcción en concreto y bloque, bien hecha desde el primer día",
                        class: "mb-4 font-bold leading-tight uppercase tracking-tight",
                        level: "h1",
                        size: "display",
                      },
                    },
                    {
                      node: "felixabout_hero_p",
                      element: PARAGRAPH,
                      data: {
                        text: "Constructora Félix Ramírez es una empresa de construcción con base en Victoria, Yoro, dedicada a viviendas de concreto y bloque, edificios de apartamentos comerciales, reparaciones, adiciones y ampliaciones. Desde la fundición de zapatas hasta los acabados finales, nos encargamos de cada etapa para que usted no tenga que preocuparse.",
                        class: "text-muted-foreground text-lg mb-6",
                      },
                    },
                    {
                      node: "felixabout_hero_btns_row",
                      element: ROW,
                      data: {
                        layout: "[50,50]",
                        class: "w-full max-w-md gap-4",
                        spacing: 2,
                        col_padding: "p-0",
                        horizontal_alignment: "left",
                        vertical_alignment: "top",
                        row_height: "auto",
                        full_height: false,
                      },
                      elements: [
                        {
                          node: "felixabout_hero_btn1_col",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "felixabout_hero_btn1",
                              element: LINK,
                              data: {
                                label: "Nuestros Servicios",
                                class: "inline-block w-full text-center px-8 py-4 font-bold uppercase tracking-wide",
                                to: "/servicios",
                                variant: "primary",
                                inline_css: "background:#f59e0b;color:#0b1220;",
                              },
                            },
                          ],
                        },
                        {
                          node: "felixabout_hero_btn2_col",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "felixabout_hero_btn2",
                              element: LINK,
                              data: {
                                label: "Contáctenos",
                                class: "inline-block w-full text-center px-8 py-4 font-bold uppercase tracking-wide",
                                to: "/contacto",
                                variant: "secondary",
                                inline_css: "border:2px solid #f59e0b;color:#f59e0b;background:transparent;",
                              },
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "felixabout_stripe1",
      element: DIV,
      data: {
        class: "w-full",
        inline_css: "height:8px;background:repeating-linear-gradient(45deg,#f59e0b 0,#f59e0b 14px,#0b1220 14px,#0b1220 28px);",
      },
    },
    {
      node: "felixabout_story",
      element: SECTION,
      data: { label: "Story", class: "py-16", animation_duration: 1000 },
      elements: [
        {
          node: "felixabout_story_row",
          element: ROW,
          data: {
            layout: "[50,50]",
            class: "max-w-6xl mx-auto gap-12 items-center",
            spacing: 1,
            col_padding: "p-0",
            horizontal_alignment: "left",
            vertical_alignment: "top",
            row_height: "auto",
            full_height: false,
          },
          elements: [
            {
              node: "felixabout_story_text_col",
              element: COL,
              data: {},
              elements: [
                {
                  node: "felixabout_story_block",
                  element: TEXT_BLOCK,
                  data: {},
                  elements: [
                    {
                      node: "felixabout_story_eyebrow",
                      element: HEADING,
                      data: {
                        text: "NUESTRA HISTORIA",
                        class: "uppercase tracking-wider text-sm mb-2 self-start",
                        inline_css: "background:#f59e0b;color:#0b1220;display:inline-block;padding:4px 14px;font-weight:bold;",
                        level: "h3",
                        size: "xl",
                      },
                    },
                    {
                      node: "felixabout_story_title",
                      element: HEADING,
                      data: {
                        text: "Años construyendo con las manos y la palabra en Yoro",
                        class: "mb-4 font-bold uppercase tracking-tight",
                        level: "h2",
                        size: "display",
                      },
                    },
                    {
                      node: "felixabout_story_p1",
                      element: PARAGRAPH,
                      data: {
                        text: "Félix Ramírez empezó como maestro de obra con una idea sencilla: la gente merece un constructor que llegue a tiempo, hable claro y termine lo que empieza.",
                        class: "text-muted-foreground text-lg mb-4",
                      },
                    },
                    {
                      node: "felixabout_story_p2",
                      element: PARAGRAPH,
                      data: {
                        text: "Lo que comenzó con reparaciones y viviendas pequeñas en Victoria hoy es una constructora que levanta casas de concreto y bloque, edificios de apartamentos comerciales, ampliaciones y obra gris en Victoria, Subirana y Cedritos, en el departamento de Yoro.",
                        class: "text-muted-foreground text-base mb-4",
                      },
                    },
                    {
                      node: "felixabout_story_p3",
                      element: PARAGRAPH,
                      data: {
                        text: "En todo este camino, nuestro estándar no ha cambiado: buen armado de hierro, fundiciones bien hechas, precios honestos y una obra limpia y ordenada todos los días.",
                        class: "text-muted-foreground text-base mb-0",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "felixabout_story_img_col",
              element: COL,
              data: { animation: "fade-left", animation_duration: 1200 },
              elements: [
                {
                  node: "felixabout_story_img",
                  element: IMAGE,
                  data: {
                    class: "overflow-hidden",
                    inline_css: "border-top:4px solid #f59e0b;box-shadow:6px 6px 0 rgba(11,18,32,0.9);",
                    animation_duration: 1000,
                    background_image: [
                      {
                        name: "WhatsApp_Image_2026-07-30_at_8.58.17_PM_bukeuc.jpg",
                        created_at: "2026-07-31T01:37:37.568Z",
                        extention: "jpg",
                        type: "image",
                        app: "felix",
                        storage_driver: "reference",
                        external_id: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461404/WhatsApp_Image_2026-07-30_at_8.58.17_PM_bukeuc.jpg",
                        external_url: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461404/WhatsApp_Image_2026-07-30_at_8.58.17_PM_bukeuc.jpg",
                        src: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461404/WhatsApp_Image_2026-07-30_at_8.58.17_PM_bukeuc.jpg",
                        previewSrc: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461404/WhatsApp_Image_2026-07-30_at_8.58.17_PM_bukeuc.jpg",
                      },
                    ],
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "felixabout_mvv",
      element: SECTION,
      data: { label: "MVV", class: "py-16 bg-card/30", animation_duration: 1000 },
      elements: [
        {
          node: "felixabout_mvv_header",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-12 max-w-3xl mx-auto" },
          elements: [
            {
              node: "felixabout_mvv_eyebrow",
              element: HEADING,
              data: {
                text: "LO QUE NOS MUEVE",
                class: "uppercase tracking-wider text-sm mb-2",
                inline_css: "background:#f59e0b;color:#0b1220;display:inline-block;padding:4px 14px;font-weight:bold;",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "felixabout_mvv_title",
              element: HEADING,
              data: {
                text: "Misión, Visión y Valores",
                class: "mb-4 font-bold uppercase tracking-tight",
                level: "h2",
                size: "display",
              },
            },
            {
              node: "felixabout_mvv_p",
              element: PARAGRAPH,
              data: {
                text: "Los principios que guían cómo planificamos, construimos y tratamos a cada cliente.",
                class: "text-muted-foreground text-lg",
              },
            },
          ],
        },
        {
          node: "felixabout_mvv_row",
          element: ROW,
          data: {
            layout: "[33,33,33]",
            spacing: 3,
            class: "max-w-6xl mx-auto",
            col_padding: "p-0",
            horizontal_alignment: "left",
            vertical_alignment: "top",
            row_height: "auto",
            full_height: false,
          },
          elements: [
            {
              node: "mvv_col_0",
              element: COL,
              data: { animation: "fade-up", animation_duration: 1000 },
              elements: [
                {
                  node: "mvv_card_0",
                  element: FEATURE_CARD,
                  data: {
                    text: "Entregar obras de concreto y bloque que duren por generaciones — construidas con honestidad, a tiempo y dentro del presupuesto para cada familia y negocio de Yoro que confía en nosotros.",
                    class: "overflow-hidden h-full",
                    background_image: [
                      {
                        name: "WhatsApp_Image_2026-07-30_at_8.58.17_PM_bukeuc.jpg",
                        created_at: "2026-07-31T01:37:37.568Z",
                        extention: "jpg",
                        type: "image",
                        app: "felix",
                        storage_driver: "reference",
                        external_id: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461404/WhatsApp_Image_2026-07-30_at_8.58.17_PM_bukeuc.jpg",
                        external_url: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461404/WhatsApp_Image_2026-07-30_at_8.58.17_PM_bukeuc.jpg",
                        src: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461404/WhatsApp_Image_2026-07-30_at_8.58.17_PM_bukeuc.jpg",
                        previewSrc: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461404/WhatsApp_Image_2026-07-30_at_8.58.17_PM_bukeuc.jpg",
                      },
                    ],
                    inline_css: "border-top:4px solid #f59e0b;box-shadow:6px 6px 0 rgba(11,18,32,0.9);",
                    animation_duration: 1000,
                    variant: "elevated",
                    icon: "BadgeCheck",
                    icon_size: "lg",
                    icon_opacity: "soft",
                    align: "start",
                    image_height: "h-64",
                    overlay_intensity: "strong",
                    content_position: "outside",
                    hover_effect: 1,
                    title: "Nuestra Misión",
                  },
                },
              ],
            },
            {
              node: "mvv_col_1",
              element: COL,
              data: { animation: "fade-up", animation_duration: 1000, animation_delay: "200" },
              elements: [
                {
                  node: "mvv_card_1",
                  element: FEATURE_CARD,
                  data: {
                    text: "Ser la constructora de mayor confianza en Victoria, Subirana y Cedritos — el nombre que la gente recomienda cuando la calidad, el cumplimiento y la seriedad importan.",
                    class: "overflow-hidden h-full",
                    background_image: [
                      {
                        name: "WhatsApp_Image_2026-07-30_at_8.58.17_PM_1_jcefmf.jpg",
                        created_at: "2026-07-31T01:37:37.569Z",
                        extention: "jpg",
                        type: "image",
                        app: "felix",
                        storage_driver: "reference",
                        external_id: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461403/WhatsApp_Image_2026-07-30_at_8.58.17_PM_1_jcefmf.jpg",
                        external_url: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461403/WhatsApp_Image_2026-07-30_at_8.58.17_PM_1_jcefmf.jpg",
                        src: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461403/WhatsApp_Image_2026-07-30_at_8.58.17_PM_1_jcefmf.jpg",
                        previewSrc: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461403/WhatsApp_Image_2026-07-30_at_8.58.17_PM_1_jcefmf.jpg",
                      },
                    ],
                    inline_css: "border-top:4px solid #f59e0b;box-shadow:6px 6px 0 rgba(11,18,32,0.9);",
                    animation_duration: 1000,
                    variant: "elevated",
                    icon: "BadgeCheck",
                    icon_size: "lg",
                    icon_opacity: "soft",
                    align: "start",
                    image_height: "h-64",
                    overlay_intensity: "strong",
                    content_position: "outside",
                    hover_effect: 1,
                    title: "Nuestra Visión",
                  },
                },
              ],
            },
            {
              node: "mvv_col_2",
              element: COL,
              data: { animation: "fade-up", animation_duration: 1000, animation_delay: "400" },
              elements: [
                {
                  node: "mvv_card_2",
                  element: FEATURE_CARD,
                  data: {
                    text: "Calidad. Honestidad. Cumplimiento. Trato directo con el cliente. No son frases bonitas — es la vara con la que medimos cada proyecto que entregamos.",
                    class: "overflow-hidden h-full",
                    background_image: [
                      {
                        name: "muros-perimetrales-143245.jpg",
                        created_at: "2026-07-31T00:59:17.230Z",
                        extention: "jpg",
                        type: "image",
                        app: "felix",
                        storage_driver: "reference",
                        external_id: "https://mx.habcdn.com/photos/project/medium/muros-perimetrales-143245.jpg",
                        external_url: "https://mx.habcdn.com/photos/project/medium/muros-perimetrales-143245.jpg",
                        src: "https://mx.habcdn.com/photos/project/medium/muros-perimetrales-143245.jpg",
                        previewSrc: "https://mx.habcdn.com/photos/project/medium/muros-perimetrales-143245.jpg",
                      },
                    ],
                    inline_css: "border-top:4px solid #f59e0b;box-shadow:6px 6px 0 rgba(11,18,32,0.9);",
                    animation_duration: 1000,
                    variant: "elevated",
                    icon: "BadgeCheck",
                    icon_size: "lg",
                    icon_opacity: "soft",
                    align: "start",
                    image_height: "h-64",
                    overlay_intensity: "strong",
                    content_position: "outside",
                    hover_effect: 1,
                    title: "Nuestros Valores",
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "felixabout_stats",
      element: SECTION,
      data: {
        label: "AboutStats",
        class: "py-12 w-full",
        animation_duration: 1000,
        inline_css: "background:#0b1220;",
      },
      elements: [
        {
          node: "felixabout_stats_row",
          element: ROW,
          data: {
            layout: "[25,25,25,25]",
            spacing: 3,
            class: "max-w-6xl mx-auto",
            col_padding: "p-0",
            horizontal_alignment: "left",
            vertical_alignment: "top",
            row_height: "auto",
            full_height: false,
          },
          elements: [
            {
              node: "astat_col_0",
              element: COL,
              data: { class: "text-left", animation: "fade-up", animation_duration: 1000 },
              elements: [
                {
                  node: "astat_panel_0",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "AStatPanel0",
                    class: "p-6 text-left h-full",
                    inline_css: "border-left:3px solid #f59e0b;padding-left:16px;",
                  },
                  elements: [
                    {
                      node: "astat_icon_0",
                      element: ICON,
                      data: { icon: "Calendar", class: "mb-3 w-10 h-10", inline_css: "color:#f59e0b;" },
                    },
                    {
                      node: "astat_num_0",
                      element: HEADING,
                      data: { text: "15+", class: "font-bold mb-1", inline_css: "color:#f59e0b;", level: "h2", size: "display" },
                    },
                    {
                      node: "astat_lbl_0",
                      element: PARAGRAPH,
                      data: {
                        text: "Años de experiencia",
                        class: "text-sm uppercase tracking-wide",
                        inline_css: "color:rgba(255,255,255,0.8);",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "astat_col_1",
              element: COL,
              data: { class: "text-left", animation: "fade-up", animation_duration: 1000, animation_delay: "150" },
              elements: [
                {
                  node: "astat_panel_1",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "AStatPanel1",
                    class: "p-6 text-left h-full",
                    inline_css: "border-left:3px solid #f59e0b;padding-left:16px;",
                  },
                  elements: [
                    {
                      node: "astat_icon_1",
                      element: ICON,
                      data: { icon: "House", class: "mb-3 w-10 h-10", inline_css: "color:#f59e0b;" },
                    },
                    {
                      node: "astat_num_1",
                      element: HEADING,
                      data: {
                        text: "120+",
                        class: "font-bold mb-1",
                        inline_css: "color:#f59e0b;",
                        level: "h2",
                        size: "display",
                      },
                    },
                    {
                      node: "astat_lbl_1",
                      element: PARAGRAPH,
                      data: {
                        text: "Proyectos entregados",
                        class: "text-sm uppercase tracking-wide",
                        inline_css: "color:rgba(255,255,255,0.8);",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "astat_col_2",
              element: COL,
              data: { class: "text-left", animation: "fade-up", animation_duration: 1000, animation_delay: "300" },
              elements: [
                {
                  node: "astat_panel_2",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "AStatPanel2",
                    class: "p-6 text-left h-full",
                    inline_css: "border-left:3px solid #f59e0b;padding-left:16px;",
                  },
                  elements: [
                    {
                      node: "astat_icon_2",
                      element: ICON,
                      data: { icon: "MapPin", class: "mb-3 w-10 h-10", inline_css: "color:#f59e0b;" },
                    },
                    {
                      node: "astat_num_2",
                      element: HEADING,
                      data: { text: "3", class: "font-bold mb-1", inline_css: "color:#f59e0b;", level: "h2", size: "display" },
                    },
                    {
                      node: "astat_lbl_2",
                      element: PARAGRAPH,
                      data: {
                        text: "Zonas atendidas en Yoro",
                        class: "text-sm uppercase tracking-wide",
                        inline_css: "color:rgba(255,255,255,0.8);",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "astat_col_3",
              element: COL,
              data: { class: "text-left", animation: "fade-up", animation_duration: 1000, animation_delay: "450" },
              elements: [
                {
                  node: "astat_panel_3",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "AStatPanel3",
                    class: "p-6 text-left h-full",
                    inline_css: "border-left:3px solid #f59e0b;padding-left:16px;",
                  },
                  elements: [
                    {
                      node: "astat_icon_3",
                      element: ICON,
                      data: { icon: "Users", class: "mb-3 w-10 h-10", inline_css: "color:#f59e0b;" },
                    },
                    {
                      node: "astat_num_3",
                      element: HEADING,
                      data: { text: "95%", class: "font-bold mb-1", inline_css: "color:#f59e0b;", level: "h2", size: "display" },
                    },
                    {
                      node: "astat_lbl_3",
                      element: PARAGRAPH,
                      data: {
                        text: "Clientes por recomendación",
                        class: "text-sm uppercase tracking-wide",
                        inline_css: "color:rgba(255,255,255,0.8);",
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "felixabout_stripe2",
      element: DIV,
      data: {
        class: "w-full",
        inline_css: "height:8px;background:repeating-linear-gradient(45deg,#f59e0b 0,#f59e0b 14px,#0b1220 14px,#0b1220 28px);",
      },
    },
    {
      node: "felixabout_sets",
      element: SECTION,
      data: { label: "SetsApart", class: "py-16", animation_duration: 1000 },
      elements: [
        {
          node: "felixabout_sets_header",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-12 max-w-3xl mx-auto" },
          elements: [
            {
              node: "felixabout_sets_eyebrow",
              element: HEADING,
              data: {
                text: "LO QUE NOS DISTINGUE",
                class: "uppercase tracking-wider text-sm mb-2",
                inline_css: "background:#f59e0b;color:#0b1220;display:inline-block;padding:4px 14px;font-weight:bold;",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "felixabout_sets_title",
              element: HEADING,
              data: {
                text: "Por qué la gente elige a Félix Ramírez",
                class: "mb-4 font-bold uppercase tracking-tight",
                level: "h2",
                size: "display",
              },
            },
          ],
        },
        {
          node: "sets_row_0",
          element: ROW,
          data: {
            layout: "[50,50]",
            spacing: 3,
            class: "max-w-6xl mx-auto mb-6",
            col_padding: "p-0",
            horizontal_alignment: "left",
            vertical_alignment: "top",
            row_height: "auto",
            full_height: false,
          },
          elements: [
            {
              node: "sets_col_0_0",
              element: COL,
              data: { animation: "slide-right", animation_duration: 1000 },
              elements: [
                {
                  node: "sets_card_0_0",
                  element: FEATURE_CARD,
                  data: {
                    text: "Cada proyecto lo levanta un equipo local con años en el oficio: armado de hierro, fundición de zapatas, columnas y soleras, y los detalles que hacen que una obra dure.",
                    class: "overflow-hidden h-full",
                    background_image: [
                      {
                        name: "WhatsApp_Image_2026-07-30_at_8.58.17_PM_bukeuc.jpg",
                        created_at: "2026-07-31T01:37:37.568Z",
                        extention: "jpg",
                        type: "image",
                        app: "felix",
                        storage_driver: "reference",
                        external_id: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461404/WhatsApp_Image_2026-07-30_at_8.58.17_PM_bukeuc.jpg",
                        external_url: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461404/WhatsApp_Image_2026-07-30_at_8.58.17_PM_bukeuc.jpg",
                        src: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461404/WhatsApp_Image_2026-07-30_at_8.58.17_PM_bukeuc.jpg",
                        previewSrc: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461404/WhatsApp_Image_2026-07-30_at_8.58.17_PM_bukeuc.jpg",
                      },
                    ],
                    inline_css: "border-top:4px solid #f59e0b;box-shadow:6px 6px 0 rgba(11,18,32,0.9);",
                    animation_duration: 1000,
                    variant: "elevated",
                    icon: "BadgeCheck",
                    icon_size: "lg",
                    icon_opacity: "soft",
                    align: "start",
                    image_height: "h-64",
                    overlay_intensity: "medium",
                    content_position: "outside",
                    hover_effect: 1,
                    title: "Mano de obra con experiencia",
                  },
                },
              ],
            },
            {
              node: "sets_col_0_1",
              element: COL,
              data: { animation: "slide-left", animation_duration: 1000, animation_delay: "200" },
              elements: [
                {
                  node: "sets_card_0_1",
                  element: FEATURE_CARD,
                  data: {
                    text: "Trabajamos con proveedores de confianza y materiales probados — bloque, cemento y hierro de primera — para que su obra aguante el clima y el uso diario por muchos años.",
                    class: "overflow-hidden h-full",
                    background_image: [
                      {
                        name: "WhatsApp_Image_2026-07-30_at_8.58.16_PM_1_fmkhfv.jpg",
                        created_at: "2026-07-31T01:37:37.570Z",
                        extention: "jpg",
                        type: "image",
                        app: "felix",
                        storage_driver: "reference",
                        external_id: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461402/WhatsApp_Image_2026-07-30_at_8.58.16_PM_1_fmkhfv.jpg",
                        external_url: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461402/WhatsApp_Image_2026-07-30_at_8.58.16_PM_1_fmkhfv.jpg",
                        src: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461402/WhatsApp_Image_2026-07-30_at_8.58.16_PM_1_fmkhfv.jpg",
                        previewSrc: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461402/WhatsApp_Image_2026-07-30_at_8.58.16_PM_1_fmkhfv.jpg",
                      },
                    ],
                    inline_css: "border-top:4px solid #f59e0b;box-shadow:6px 6px 0 rgba(11,18,32,0.9);",
                    animation_duration: 1000,
                    variant: "elevated",
                    icon: "BadgeCheck",
                    icon_size: "lg",
                    icon_opacity: "soft",
                    align: "start",
                    image_height: "h-64",
                    overlay_intensity: "medium",
                    content_position: "outside",
                    hover_effect: 1,
                    title: "Materiales de calidad",
                  },
                },
              ],
            },
          ],
        },
        {
          node: "sets_row_2",
          element: ROW,
          data: {
            layout: "[50,50]",
            spacing: 3,
            class: "max-w-6xl mx-auto mb-6",
            col_padding: "p-0",
            horizontal_alignment: "left",
            vertical_alignment: "top",
            row_height: "auto",
            full_height: false,
          },
          elements: [
            {
              node: "sets_col_2_0",
              element: COL,
              data: { animation: "slide-right", animation_duration: 1000 },
              elements: [
                {
                  node: "sets_card_2_0",
                  element: FEATURE_CARD,
                  data: {
                    text: "Desde el primer presupuesto hasta la entrega de llaves, usted habla directamente con Félix: tiempos, precios y avances siempre claros, sin intermediarios.",
                    class: "overflow-hidden h-full",
                    background_image: [
                      {
                        name: "WhatsApp_Image_2026-07-30_at_8.58.15_PM_zwibmx.jpg",
                        created_at: "2026-07-31T01:39:13.038Z",
                        extention: "jpg",
                        type: "image",
                        app: "felix",
                        storage_driver: "reference",
                        external_id: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461402/WhatsApp_Image_2026-07-30_at_8.58.15_PM_zwibmx.jpg",
                        external_url: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461402/WhatsApp_Image_2026-07-30_at_8.58.15_PM_zwibmx.jpg",
                        src: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461402/WhatsApp_Image_2026-07-30_at_8.58.15_PM_zwibmx.jpg",
                        previewSrc: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461402/WhatsApp_Image_2026-07-30_at_8.58.15_PM_zwibmx.jpg",
                      },
                    ],
                    inline_css: "border-top:4px solid #f59e0b;box-shadow:6px 6px 0 rgba(11,18,32,0.9);",
                    animation_duration: 1000,
                    variant: "elevated",
                    icon: "BadgeCheck",
                    icon_size: "lg",
                    icon_opacity: "soft",
                    align: "start",
                    image_height: "h-64",
                    overlay_intensity: "medium",
                    content_position: "outside",
                    hover_effect: 1,
                    title: "Trato directo y comunicación clara",
                  },
                },
              ],
            },
            {
              node: "sets_col_2_1",
              element: COL,
              data: { animation: "slide-left", animation_duration: 1000, animation_delay: "200" },
              elements: [
                {
                  node: "sets_card_2_1",
                  element: FEATURE_CARD,
                  data: {
                    text: "Respondemos por lo que construimos. Obras bien fundidas, bien repelladas y bien terminadas — y si algo no queda a su gusto, lo corregimos.",
                    class: "overflow-hidden h-full",
                    background_image: [
                      {
                        name: "WhatsApp_Image_2026-07-30_at_8.58.17_PM_bukeuc.jpg",
                        created_at: "2026-07-31T01:37:37.568Z",
                        extention: "jpg",
                        type: "image",
                        app: "felix",
                        storage_driver: "reference",
                        external_id: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461404/WhatsApp_Image_2026-07-30_at_8.58.17_PM_bukeuc.jpg",
                        external_url: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461404/WhatsApp_Image_2026-07-30_at_8.58.17_PM_bukeuc.jpg",
                        src: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461404/WhatsApp_Image_2026-07-30_at_8.58.17_PM_bukeuc.jpg",
                        previewSrc: "https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461404/WhatsApp_Image_2026-07-30_at_8.58.17_PM_bukeuc.jpg",
                      },
                    ],
                    inline_css: "border-top:4px solid #f59e0b;box-shadow:6px 6px 0 rgba(11,18,32,0.9);",
                    animation_duration: 1000,
                    variant: "elevated",
                    icon: "BadgeCheck",
                    icon_size: "lg",
                    icon_opacity: "soft",
                    align: "start",
                    image_height: "h-64",
                    overlay_intensity: "medium",
                    content_position: "outside",
                    hover_effect: 1,
                    title: "Trabajo garantizado",
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "felixabout_promise",
      element: SECTION,
      data: { label: "Promise", class: "py-16 bg-card/30", animation_duration: 1000 },
      elements: [
        {
          node: "felixabout_promise_header",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-12 max-w-3xl mx-auto" },
          elements: [
            {
              node: "felixabout_promise_eyebrow",
              element: HEADING,
              data: {
                text: "NUESTRO COMPROMISO CON USTED",
                class: "uppercase tracking-wider text-sm mb-2",
                inline_css: "background:#f59e0b;color:#0b1220;display:inline-block;padding:4px 14px;font-weight:bold;",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "felixabout_promise_title",
              element: HEADING,
              data: {
                text: "Lo que siempre puede esperar",
                class: "mb-4 font-bold uppercase tracking-tight",
                level: "h2",
                size: "display",
              },
            },
          ],
        },
        {
          node: "felixabout_promise_row",
          element: ROW,
          data: {
            layout: "[33,33,33]",
            spacing: 3,
            class: "max-w-6xl mx-auto",
            col_padding: "p-0",
            horizontal_alignment: "left",
            vertical_alignment: "top",
            row_height: "auto",
            full_height: false,
          },
          elements: [
            {
              node: "promise_col_0",
              element: COL,
              data: { animation: "fade-up", animation_duration: 1000 },
              elements: [
                {
                  node: "promise_panel_0",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "PromisePanel0",
                    class: "p-6 h-full",
                    inline_css: "border-top:4px solid #f59e0b;box-shadow:6px 6px 0 rgba(11,18,32,0.9);",
                  },
                  elements: [
                    {
                      node: "promise_tbi_0",
                      element: FEATURE_CARD,
                      data: {
                        icon: "Handshake",
                        text: "Plazos realistas y cumplidos. Si algo cambia en la obra, se lo decimos nosotros primero — no cuando ya vamos atrasados.",
                        animation_duration: 1000,
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Entrega a tiempo",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "promise_col_1",
              element: COL,
              data: { animation: "fade-up", animation_duration: 1000, animation_delay: "200" },
              elements: [
                {
                  node: "promise_panel_1",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "PromisePanel1",
                    class: "p-6 h-full",
                    inline_css: "border-top:4px solid #f59e0b;box-shadow:6px 6px 0 rgba(11,18,32,0.9);",
                  },
                  elements: [
                    {
                      node: "promise_tbi_1",
                      element: FEATURE_CARD,
                      data: {
                        icon: "ShieldCheck",
                        text: "Fundiciones, armados y paredes hechos como debe ser. No recortamos en lo que no se ve: ahí es donde una construcción se sostiene.",
                        animation_duration: 1000,
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Obra bien hecha",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "promise_col_2",
              element: COL,
              data: { animation: "fade-up", animation_duration: 1000, animation_delay: "400" },
              elements: [
                {
                  node: "promise_panel_2",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "PromisePanel2",
                    class: "p-6 h-full",
                    inline_css: "border-top:4px solid #f59e0b;box-shadow:6px 6px 0 rgba(11,18,32,0.9);",
                  },
                  elements: [
                    {
                      node: "promise_tbi_2",
                      element: FEATURE_CARD,
                      data: {
                        icon: "Sparkles",
                        text: "Respetamos su casa y su terreno. Limpieza diaria, materiales ordenados y una entrega limpia al final de cada proyecto.",
                        animation_duration: 1000,
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Obra limpia y ordenada",
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "felixabout_area",
      element: SECTION,
      data: { label: "ServiceArea", class: "py-16", animation_duration: 1000 },
      elements: [
        {
          node: "felixabout_area_panel",
          element: PANEL,
          data: {
            label: "AreaPanel",
            class: "p-10 max-w-5xl mx-auto",
            hidden: 1,
            animation_duration: 1000,
            rounded: "none",
            padding: "none",
            bg_color: "none",
            bg_opacity: "5",
            backdrop_blur: false,
            border_color: "none",
            border_opacity: "20",
            border_width: "1",
            glow_color: "none",
            glow_opacity: "30",
            hoverable: true,
            focusable: true,
            inline_css: "border-left:8px solid #f59e0b;",
          },
          elements: [
            {
              node: "felixabout_area_row",
              element: ROW,
              data: {
                layout: "[60,40]",
                class: "items-center gap-8",
                spacing: 1,
                col_padding: "p-0",
                horizontal_alignment: "left",
                vertical_alignment: "top",
                row_height: "auto",
                full_height: false,
              },
              elements: [
                {
                  node: "felixabout_area_text_col",
                  element: COL,
                  data: {},
                  elements: [
                    {
                      node: "felixabout_area_md",
                      element: MARKDOWN,
                      data: {
                        label: "AreaMd",
                        value: `## Sirviendo con orgullo a Yoro, Honduras

Constructora Félix Ramírez trabaja en **Victoria, Subirana y Cedritos**, en el departamento de Yoro. Conocemos el terreno, los materiales y la forma de construir de nuestra zona — y llegamos donde nos necesiten.

**Trabajamos como debe ser:**

* Presupuesto gratis y sin compromiso
* Trato directo con Félix Ramírez, sin intermediarios
* Construcción en concreto y bloque: obra gris o llave en mano
* Precios claros y acordados por escrito antes de empezar
* Trabajo garantizado en mano de obra y acabados`,
                      },
                    },
                  ],
                },
                {
                  node: "felixabout_area_img_col",
                  element: COL,
                  data: { animation: "fade-left", animation_duration: 1200 },
                  elements: [
                    {
                      node: "felixabout_area_img",
                      element: IMAGE,
                      data: {
                        class: "overflow-hidden",
                        background_image: [
                          {
                            name: "zona-de-trabajo-yoro.jpg",
                            src: "https://images.unsplash.com/photo-1429497419816-9ca5cfb4571a?auto=format&fit=crop&w=1200&q=80",
                          },
                        ],
                        inline_css: "border-top:4px solid #f59e0b;box-shadow:6px 6px 0 rgba(11,18,32,0.9);",
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "felixabout_stripe3",
      element: DIV,
      data: {
        class: "w-full",
        inline_css: "height:8px;background:repeating-linear-gradient(45deg,#f59e0b 0,#f59e0b 14px,#0b1220 14px,#0b1220 28px);",
      },
    },
    {
      node: "felixabout_final_cta",
      element: SECTION,
      data: {
        label: "AboutFinalCta",
        class: "py-20 w-full",
        animation_duration: 1000,
        inline_css: "background:#0b1220;",
      },
      elements: [
        {
          node: "felixabout_final_panel",
          element: PANEL,
          data: {
            label: "FinalPanel",
            class: "max-w-5xl mx-auto text-center p-12",
            animation_duration: 1000,
            rounded: "none",
            padding: "none",
            bg_color: "none",
            bg_opacity: "5",
            backdrop_blur: false,
            border_color: "none",
            border_opacity: "20",
            border_width: "1",
            glow_color: "none",
            glow_opacity: "30",
            hoverable: true,
            focusable: true,
          },
          elements: [
            {
              node: "felixabout_final_eyebrow",
              element: HEADING,
              data: {
                text: "LISTOS PARA EMPEZAR",
                class: "uppercase tracking-wider text-sm mb-2",
                inline_css: "background:#f59e0b;color:#0b1220;display:inline-block;padding:4px 14px;font-weight:bold;",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "felixabout_final_title",
              element: HEADING,
              data: {
                text: "Hablemos de su proyecto",
                class: "mb-4 font-bold uppercase tracking-tight",
                inline_css: "color:#ffffff;",
                level: "h2",
                size: "display",
              },
            },
            {
              node: "felixabout_final_p",
              element: PARAGRAPH,
              data: {
                text: "Presupuesto gratis y sin compromiso. Respuestas honestas, precios justos y una obra que dura. Escríbanos por WhatsApp al +504 9396-4980.",
                class: "text-lg mb-8 max-w-2xl mx-auto",
                inline_css: "color:rgba(255,255,255,0.75);",
              },
            },
            {
              node: "felixabout_final_btns",
              element: ROW,
              data: {
                layout: "[50,50]",
                class: "w-full max-w-md mx-auto gap-4 justify-center",
                spacing: 2,
                col_padding: "p-0",
                horizontal_alignment: "left",
                vertical_alignment: "top",
                row_height: "auto",
                full_height: false,
              },
              elements: [
                {
                  node: "felixabout_final_btn1_col",
                  element: COL,
                  data: { class: "text-center" },
                  elements: [
                    {
                      node: "felixabout_final_btn1",
                      element: LINK,
                      data: {
                        label: "Contáctenos",
                        class: "inline-block w-full text-center px-8 py-4 font-bold uppercase tracking-wide",
                        to: "/contacto",
                        variant: "primary",
                        inline_css: "background:#f59e0b;color:#0b1220;",
                      },
                    },
                  ],
                },
                {
                  node: "felixabout_final_btn2_col",
                  element: COL,
                  data: { class: "text-center" },
                  elements: [
                    {
                      node: "felixabout_final_btn2",
                      element: LINK,
                      data: {
                        label: "Ver Servicios",
                        class: "inline-block w-full text-center px-8 py-4 font-bold uppercase tracking-wide",
                        to: "/servicios",
                        variant: "secondary",
                        inline_css: "border:2px solid #f59e0b;color:#f59e0b;background:transparent;",
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  __ENTITY__: "Page Builder",
});
