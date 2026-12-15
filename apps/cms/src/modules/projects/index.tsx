import SectionEditor,{type Section} from '../../components/SectionEditor';
const sections:Section[]=[
  {
    "key": "hero",
    "label": "Hero",
    "fields": [
      {
        "key": "image",
        "label": "Image",
        "kind": "image"
      },
      {
        "key": "heading",
        "label": "Heading"
      },
      {
        "key": "subHeading",
        "label": "Subheading"
      }
    ]
  },
  {
    "key": "miningInfrastructure",
    "label": "Mining Infrastructure",
    "fields": [
      {
        "key": "sectionLabel",
        "label": "Section label"
      },
      {
        "key": "heading",
        "label": "Heading"
      },
      {
        "key": "description",
        "label": "Description",
        "kind": "textarea",
        "rows": 5,
        "maxLength": 100000
      },
      {
        "key": "image",
        "label": "Image",
        "kind": "image"
      },
      {
        "key": "highlightValue",
        "label": "Highlight value"
      },
      {
        "key": "highlightDescription",
        "label": "Highlight description"
      }
    ]
  },
  {
    "key": "developmentScope",
    "label": "Our Project Development Scope",
    "fields": [
      {
        "key": "mainHeading",
        "label": "Main heading"
      },
      {
        "key": "items",
        "label": "Scope item",
        "repeat": true,
        "group": [
          {
            "key": "number",
            "label": "Number",
            "kind": "number"
          },
          {
            "key": "heading",
            "label": "Heading"
          },
          {
            "key": "description",
            "label": "Description",
            "kind": "textarea",
            "rows": 5,
            "maxLength": 100000
          }
        ]
      }
    ]
  },
  {
    "key": "caseStudies",
    "label": "Case Studies",
    "fields": [
      {
        "key": "sectionLabel",
        "label": "Section label"
      },
      {
        "key": "mainHeading",
        "label": "Main heading"
      },
      {
        "key": "subHeading",
        "label": "Subheading"
      },
      {
        "key": "description",
        "label": "Description",
        "kind": "textarea",
        "rows": 5,
        "maxLength": 100000
      },
      {
        "key": "projectDetails",
        "label": "Project detail",
        "repeat": true,
        "group": [
          {
            "key": "heading",
            "label": "Heading"
          },
          {
            "key": "description",
            "label": "Description",
            "kind": "textarea",
            "rows": 5,
            "maxLength": 100000
          }
        ]
      },
      {
        "key": "glanceHeading",
        "label": "Project Development at a Glance heading"
      },
      {
        "key": "highlights",
        "label": "Highlight",
        "repeat": true,
        "group": [
          {
            "key": "highlightValue",
            "label": "Highlight value"
          },
          {
            "key": "highlightDescription",
            "label": "Highlight description",
            "kind": "textarea",
            "rows": 5,
            "maxLength": 100000
          }
        ]
      },
      {
        "key": "referenceDescription",
        "label": "Reference description",
        "kind": "textarea",
        "rows": 5,
        "maxLength": 100000
      }
    ]
  },
  {
    "key": "trackRecord",
    "label": "Track Record",
    "fields": [
      {
        "key": "sectionLabel",
        "label": "Section label"
      },
      {
        "key": "mainHeading",
        "label": "Main heading"
      },
      {
        "key": "subHeading",
        "label": "Subheading"
      },
      {
        "key": "description",
        "label": "Description",
        "kind": "textarea",
        "rows": 5,
        "maxLength": 100000
      },
      {
        "key": "cards",
        "label": "Track record card",
        "repeat": true,
        "group": [
          {
            "key": "number",
            "label": "Number",
            "kind": "number"
          },
          {
            "key": "heading",
            "label": "Heading"
          },
          {
            "key": "description",
            "label": "Description",
            "kind": "textarea",
            "rows": 5,
            "maxLength": 100000
          }
        ]
      },
      {
        "key": "projects",
        "label": "Project tab",
        "repeat": true,
        "group": [
          {
            "key": "tabName",
            "label": "Tab name"
          },
          {
            "key": "image",
            "label": "Image",
            "kind": "image"
          },
          {
            "key": "imageHighlightValue",
            "label": "Image highlight value"
          },
          {
            "key": "imageHighlightDescription",
            "label": "Image highlight description"
          },
          {
            "key": "location",
            "label": "Location"
          },
          {
            "key": "commodities",
            "label": "Commodities"
          },
          {
            "key": "ourRole",
            "label": "Our role",
            "optional": true
          },
          {
            "key": "description",
            "label": "Description",
            "kind": "textarea",
            "rows": 5,
            "maxLength": 100000
          },
          {
            "key": "statistics",
            "label": "Statistic",
            "repeat": true,
            "group": [
              {
                "key": "heading",
                "label": "Heading"
              },
              {
                "key": "value",
                "label": "Value"
              }
            ]
          },
          {
            "key": "detailedDescriptionHeading",
            "label": "Detailed description heading",
            "optional": true
          },
          {
            "key": "detailedDescription",
            "label": "Detailed description",
            "kind": "textarea",
            "rows": 5,
            "maxLength": 20000,
            "optional": true
          }
        ]
      }
    ]
  }
];
export default function Projects(){return <SectionEditor module="projects" title="Projects" description="Manage all five Projects page sections, case study cards and project tabs." sections={sections}/>;}
