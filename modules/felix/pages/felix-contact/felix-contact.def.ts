// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Felix Contact",
  module: "felix",
  enable_history: 0,
  enable_comments: 0,
  doc_structure: [
    {
      node: "felixcontact_section",
      element: SECTION,
      data: { label: "Section1", class: "py-10" },
      elements: [
        {
          node: "felixcontact_stripe1",
          element: DIV,
          data: {
            class: "w-full mb-10",
            inline_css: "height:8px;background:repeating-linear-gradient(45deg,#f59e0b 0,#f59e0b 14px,#0b1220 14px,#0b1220 28px);",
          },
        },
        {
          node: "felixcontact_row",
          element: ROW,
          data: {
            layout: "[50,50]",
            spacing: 1,
            col_padding: "p-0",
            horizontal_alignment: "left",
            vertical_alignment: "top",
            row_height: "auto",
            full_height: false,
          },
          elements: [
            {
              node: "felixcontact_col1",
              element: COL,
              data: { class: "pr-6", inline_css: "border-left:8px solid #f59e0b;padding-left:24px;" },
              elements: [
                {
                  node: "felixcontact_md",
                  element: MARKDOWN,
                  data: {
                    label: "ContactInfo",
                    value: `# Contáctenos

## Hablemos de su proyecto

En **Constructora Félix Ramírez** estamos listos para ayudarle a planificar su próxima construcción o reparación. Ya sea una vivienda nueva de concreto y bloque, un edificio de apartamentos comerciales, una ampliación o una reparación, le explicamos sus opciones con precios claros y tiempos realistas.

## Póngase en contacto

Escríbanos o llámenos y coordinamos una visita a su terreno u obra, sin costo y sin compromiso.

**Teléfono / WhatsApp**
[+504 9396-4980](https://wa.me/50493964980)

**Zona de servicio**
Victoria, Subirana y Cedritos, en el departamento de Yoro, Honduras.

## Horario de atención

**Lunes a viernes:** 7:00 AM – 5:00 PM
**Sábado:** 7:00 AM – 12:00 M
**Domingo:** Cerrado

Visitas de campo y presupuestos en sitio con cita previa.

## Por qué elegir a Constructora Félix Ramírez

* Construcción completa en concreto y bloque
* Viviendas, apartamentos comerciales, adiciones y reparaciones
* Obra gris, fundición de losas, repello y acabados
* Presupuesto gratis y precios claros por escrito
* Trato directo con el maestro de obra, de principio a fin

## Empecemos

Si está listo para construir o mejorar su propiedad con trabajo de calidad, nos encantaría escucharle. Contacte hoy a **Constructora Félix Ramírez** y arranquemos su proyecto con el pie derecho.`,
                  },
                },
              ],
            },
            {
              node: "felixcontact_col2",
              element: COL,
              data: { class: "p-8", inline_css: "border:2px solid #f59e0b;box-shadow:8px 8px 0 rgba(11,18,32,0.9);" },
              elements: [
                {
                  node: "felixcontact_form_title",
                  element: HEADING,
                  data: {
                    text: "ESCRÍBANOS",
                    class: "uppercase tracking-wider text-sm mb-4 self-start",
                    inline_css: "background:#f59e0b;color:#0b1220;display:inline-block;padding:4px 14px;font-weight:bold;",
                    animation_duration: 1000,
                    level: "h3",
                    size: "xl",
                  },
                },
                {
                  node: "felixcontact_form",
                  element: CONTACT_FORM,
                  data: {
                    button_text: "Enviar mensaje",
                    show_reset_button: 1,
                    animation_duration: 1000,
                    entity: "Contact Form",
                  },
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
