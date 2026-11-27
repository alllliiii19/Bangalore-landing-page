import { defineType, defineField } from 'sanity'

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
  ],

  preview: { prepare: () => ({ title: 'Landing Page' }) },
})