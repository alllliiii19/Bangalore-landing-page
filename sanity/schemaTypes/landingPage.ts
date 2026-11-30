import { defineType, defineField } from 'sanity'

// Shared by the two country-card lists (Permanent Residency and Immigration Countries)
const countryCardFields = [
  defineField({ name: 'flag', title: 'Flag (round icon)', type: 'image' }),
  defineField({ name: 'flagAlt', title: 'Flag Description (Alt Text)', type: 'string' }),
  defineField({
    name: 'name',
    title: 'Country Name',
    type: 'string',
    validation: (Rule) => Rule.required(),
  }),
  defineField({ name: 'description', title: 'Description', type: 'text', rows: 4 }),
  defineField({
    name: 'linkLabel',
    title: 'Link Text',
    type: 'string',
    description: 'e.g. Explore Canada Visa Services (shown with an arrow, not clickable)',
  }),
  defineField({
    name: 'image',
    title: 'Landmark / Skyline Image',
    type: 'image',
    options: { hotspot: true },
  }),
  defineField({ name: 'imageAlt', title: 'Image Description (Alt Text)', type: 'string' }),
]

const countryCards = (memberName: string) =>
  defineField({
    name: 'cards',
    title: 'Country Cards',
    type: 'array',
    of: [
      {
        type: 'object',
        name: memberName,
        title: 'Country Card',
        fields: countryCardFields,
        preview: { select: { title: 'name', subtitle: 'description', media: 'flag' } },
      },
    ],
  })

export const landingPage = defineType({
  name: 'landingPage',
  title: 'Landing Page',
  type: 'document',

  fields: [
    // HERO SECTION
    defineField({
      name: 'hero',
      title: 'Hero Section',
      type: 'object',
      fields: [
        defineField({
          name: 'heading',
          title: 'Heading',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'description',
          title: 'Description',
          type: 'text',
        }),
        defineField({
          name: 'image',
          title: 'Hero Image',
          type: 'image',
          options: { hotspot: true },
        }),
        defineField({
          name: 'imageAlt',
          title: 'Image Description (Alt Text)',
          type: 'string',
        }),
        defineField({
          name: 'primaryButtonLabel',
          title: 'Primary Button Label',
          type: 'string',
        }),
        defineField({
          name: 'secondaryButtonLabel',
          title: 'Secondary Button Label',
          type: 'string',
        }),
      ],
    }),

    // CONSULTATION FORM CONTENT
    defineField({
      name: 'consultation',
      title: 'Expert Visa Guidance Form',
      type: 'object',
      fields: [
        defineField({
          name: 'heading',
          title: 'Form Heading',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'nameLabel',
          title: 'Name Field Label',
          type: 'string',
        }),
        defineField({
          name: 'phoneLabel',
          title: 'Phone Field Label',
          type: 'string',
        }),
        defineField({
          name: 'emailLabel',
          title: 'Email Field Label',
          type: 'string',
        }),
        defineField({
          name: 'visaServiceLabel',
          title: 'Visa Service Field Label',
          type: 'string',
        }),
        defineField({
          name: 'visaServices',
          title: 'Visa Service Options',
          type: 'array',
          of: [{ type: 'string' }],
        }),
        defineField({
          name: 'destinationLabel',
          title: 'Destination Country Field Label',
          type: 'string',
        }),
        defineField({
          name: 'destinations',
          title: 'Destination Country Options',
          type: 'array',
          of: [{ type: 'string' }],
        }),
        defineField({
          name: 'submitButtonLabel',
          title: 'Submit Button Label',
          type: 'string',
        }),
      ],
    }),

    // TRUSTED IMMIGRATION SECTION
    defineField({
      name: 'trustedImmigration',
      title: 'Trusted Immigration Services Section',
      type: 'object',
      fields: [
        defineField({
          name: 'heading',
          title: 'Heading',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'paragraphs',
          title: 'Paragraphs',
          type: 'array',
          of: [{ type: 'text' }],
        }),
        defineField({
          name: 'image',
          title: 'Consultant Image',
          type: 'image',
          options: { hotspot: true },
        }),
        defineField({
          name: 'imageAlt',
          title: 'Image Description (Alt Text)',
          type: 'string',
        }),
      ],
    }),

    // VISA CONSULTANCY SERVICES SECTION (new)
    defineField({
      name: 'services',
      title: 'Visa Consultancy Services Section',
      type: 'object',
      fields: [
        defineField({
          name: 'heading',
          title: 'Heading',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'description',
          title: 'Description',
          type: 'text',
        }),
        defineField({
          name: 'buttonLabel',
          title: 'Button Label',
          type: 'string',
        }),
        defineField({
          name: 'cards',
          title: 'Service Cards',
          type: 'array',
          of: [
            {
              type: 'object',
              name: 'serviceCard',
              title: 'Service Card',
              fields: [
                defineField({
                  name: 'icon',
                  title: 'Icon',
                  type: 'image',
                }),
                defineField({
                  name: 'iconAlt',
                  title: 'Icon Description (Alt Text)',
                  type: 'string',
                }),
                defineField({
                  name: 'number',
                  title: 'Number in corner (e.g. 01)',
                  type: 'string',
                  description: 'Leave empty to number the cards 01, 02, 03... in order.',
                }),
                defineField({
                  name: 'title',
                  title: 'Title',
                  type: 'string',
                  validation: (Rule) => Rule.required(),
                }),
                defineField({
                  name: 'description',
                  title: 'Description',
                  type: 'text',
                  rows: 3,
                }),
              ],
              preview: {
                select: { title: 'title', subtitle: 'description', media: 'icon' },
              },
            },
          ],
        }),
      ],
    }),

    // PERMANENT RESIDENCY SECTION (new)
    defineField({
      name: 'permanentResidency',
      title: 'Permanent Residency Opportunities Section',
      type: 'object',
      fields: [
        defineField({
          name: 'heading',
          title: 'Heading',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
        defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 }),
        countryCards('prCountryCard'),
        defineField({
          name: 'banner',
          title: 'Blue Banner ("Confused about which country for PR?")',
          type: 'object',
          fields: [
            defineField({ name: 'heading', title: 'Heading', type: 'string' }),
            defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 }),
            defineField({ name: 'buttonLabel', title: 'Button Label', type: 'string' }),
            defineField({
              name: 'image',
              title: 'Passport / Tickets Image (transparent PNG works best)',
              type: 'image',
            }),
            defineField({ name: 'imageAlt', title: 'Image Description (Alt Text)', type: 'string' }),
            defineField({
              name: 'backgroundImage',
              title: 'Background Pattern Image (optional)',
              type: 'image',
              description: 'Optional, e.g. the dotted world map. Shown faintly behind the blue.',
            }),
          ],
        }),
      ],
    }),

    // IMMIGRATION COUNTRIES SECTION (new)
    defineField({
      name: 'countries',
      title: 'Immigration Countries Section',
      type: 'object',
      fields: [
        defineField({
          name: 'heading',
          title: 'Heading',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'paragraphs',
          title: 'Paragraphs',
          type: 'array',
          of: [{ type: 'text' }],
        }),
        countryCards('countryCard'),
        defineField({ name: 'buttonLabel', title: 'Button Label', type: 'string' }),
      ],
    }),

    // GLOBAL OPPORTUNITY REPORT SECTION (new)
    defineField({
      name: 'globalOpportunity',
      title: 'Global Opportunity Report Section',
      type: 'object',
      fields: [
        defineField({
          name: 'heading',
          title: 'Heading (black part)',
          type: 'string',
          description: 'e.g. The answer to all your International Career Questions',
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'highlight',
          title: 'Heading (red part)',
          type: 'string',
          description: 'e.g. In One Global Opportunity Report.',
        }),
        defineField({ name: 'description', title: 'Description', type: 'text', rows: 4 }),
        defineField({
          name: 'items',
          title: 'Feature List (8 items: fills left column first, then right)',
          type: 'array',
          of: [
            {
              type: 'object',
              name: 'featureItem',
              title: 'Feature',
              fields: [
                defineField({ name: 'icon', title: 'Red Icon', type: 'image' }),
                defineField({ name: 'iconAlt', title: 'Icon Description (Alt Text)', type: 'string' }),
                defineField({
                  name: 'text',
                  title: 'Text',
                  type: 'string',
                  validation: (Rule) => Rule.required(),
                }),
              ],
              preview: { select: { title: 'text', media: 'icon' } },
            },
          ],
        }),
        defineField({ name: 'buttonLabel', title: 'Button Label', type: 'string' }),
        defineField({
          name: 'backgroundImage',
          title: 'Background Image (sky and skyline)',
          type: 'image',
          description: 'The wide sky picture behind the section, without the woman or the thought bubbles (they are separate images below).',
        }),
        defineField({
          name: 'bubbles',
          title: 'Thought Bubble Texts (5, in this order)',
          type: 'array',
          of: [{ type: 'string' }],
          description: '1 Which country is right for my future? 2 Where can I earn better? 3 What career opportunities await me? 4 Am I eligible to move abroad? 5 Is there a better opportunity for my profile?',
        }),
        defineField({
          name: 'bubbleImage',
          title: 'Thought Bubble Image (empty cloud, used 5 times)',
          type: 'image',
        }),
        defineField({
          name: 'personImage',
          title: 'Person Image (woman with laptop, transparent PNG)',
          type: 'image',
        }),
        defineField({ name: 'personAlt', title: 'Person Image Description (Alt Text)', type: 'string' }),
        defineField({
          name: 'booksImage',
          title: 'Books Image (Germany, Australia, Canada reports, transparent PNG)',
          type: 'image',
        }),
        defineField({ name: 'booksAlt', title: 'Books Image Description (Alt Text)', type: 'string' }),
        defineField({
          name: 'arrowImage',
          title: 'White Curved Arrow Image (transparent PNG, shown above the books pointing to the heading, laptop and up)',
          type: 'image',
        }),
        defineField({
          name: 'scribbleImage',
          title: 'Scribble Image (black tangle next to the last thought bubble, transparent PNG, laptop and up)',
          type: 'image',
        }),
      ],
    }),

    // WHY CHOOSE SECTION (new)
    defineField({
      name: 'whyChoose',
      title: 'Why Choose World Visa Section',
      type: 'object',
      fields: [
        defineField({
          name: 'heading',
          title: 'Heading',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
        defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 }),
        defineField({
          name: 'cards',
          title: 'Cards (6: they fill left to right, row by row)',
          type: 'array',
          of: [
            {
              type: 'object',
              name: 'whyCard',
              title: 'Card',
              fields: [
                defineField({ name: 'icon', title: 'Red Icon', type: 'image' }),
                defineField({ name: 'iconAlt', title: 'Icon Description (Alt Text)', type: 'string' }),
                defineField({
                  name: 'number',
                  title: 'Number in corner (e.g. 01)',
                  type: 'string',
                  description: 'Leave empty to number the cards 01, 02, 03... in order.',
                }),
                defineField({
                  name: 'title',
                  title: 'Title',
                  type: 'string',
                  validation: (Rule) => Rule.required(),
                }),
                defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 }),
              ],
              preview: { select: { title: 'title', subtitle: 'description', media: 'icon' } },
            },
          ],
        }),
        defineField({ name: 'image', title: 'Large Image (globe, passport, signpost)', type: 'image' }),
        defineField({ name: 'imageAlt', title: 'Image Description (Alt Text)', type: 'string' }),
      ],
    }),

    // EXPERIENCES / REVIEWS SECTION (new)
    defineField({
      name: 'experiences',
      title: 'Experiences (Reviews) Section',
      type: 'object',
      fields: [
        defineField({
          name: 'heading',
          title: 'Heading',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
        defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 }),
        defineField({
          name: 'reviews',
          title: 'Reviews (scroll sideways on the site)',
          type: 'array',
          of: [
            {
              type: 'object',
              name: 'review',
              title: 'Review',
              fields: [
                defineField({ name: 'photo', title: 'Photo', type: 'image', options: { hotspot: true } }),
                defineField({ name: 'photoAlt', title: 'Photo Description (Alt Text)', type: 'string' }),
                defineField({
                  name: 'name',
                  title: 'Name',
                  type: 'string',
                  validation: (Rule) => Rule.required(),
                }),
                defineField({
                  name: 'subtitle',
                  title: 'Blue Line (e.g. 190 Skilled Nominated)',
                  type: 'string',
                }),
                defineField({
                  name: 'rating',
                  title: 'Stars (1 to 5)',
                  type: 'number',
                  initialValue: 4,
                  validation: (Rule) => Rule.min(1).max(5).integer(),
                }),
                defineField({ name: 'text', title: 'Review Text', type: 'text', rows: 4 }),
              ],
              preview: { select: { title: 'name', subtitle: 'subtitle', media: 'photo' } },
            },
          ],
        }),
      ],
    }),

    // FAQ SECTION (new)
    defineField({
      name: 'faq',
      title: 'FAQ Section',
      type: 'object',
      fields: [
        defineField({
          name: 'heading',
          title: 'Heading (grey line)',
          type: 'string',
          initialValue: 'Have Question?',
          validation: (Rule) => Rule.required(),
        }),
        defineField({ name: 'highlight', title: 'Heading (red line)', type: 'string', initialValue: 'Ask Us!' }),
        defineField({
          name: 'items',
          title: 'Questions and Answers (click to open on the site)',
          type: 'array',
          of: [
            {
              type: 'object',
              name: 'faqItem',
              title: 'Question',
              fields: [
                defineField({
                  name: 'question',
                  title: 'Question',
                  type: 'string',
                  validation: (Rule) => Rule.required(),
                }),
                defineField({ name: 'answer', title: 'Answer', type: 'text', rows: 4 }),
              ],
              preview: { select: { title: 'question', subtitle: 'answer' } },
            },
          ],
        }),
      ],
    }),
  ],

  preview: { prepare: () => ({ title: 'Landing Page' }) },
})