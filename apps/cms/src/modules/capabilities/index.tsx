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
    "key": "integratedCapabilities",
    "label": "Integrated Capabilities",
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
        "key": "description",
        "label": "Description",
        "kind": "textarea",
        "rows": 5,
        "maxLength": 100000
      },
      {
        "key": "cards",
        "label": "Capability card",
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
            "key": "image",
            "label": "Background image",
            "kind": "image"
          },
          {
            "key": "items",
            "label": "List item",
            "repeat": true,
            "group": [
              {
                "key": "text",
                "label": "Text"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "key": "projectSupport",
    "label": "Project Support",
    "fields": [
      {
        "key": "mainHeading",
        "label": "Main heading"
      },
      {
        "key": "tabs",
        "label": "Support tab",
        "repeat": true,
        "group": [
          {
            "key": "icon",
            "label": "Icon",
            "kind": "image"
          },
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
    "key": "resources",
    "label": "Resources to Deliver Your Project",
    "fields": [
      {
        "key": "mainHeading",
        "label": "Main heading"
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
        "label": "Resource card",
        "repeat": true,
        "group": [
          {
            "key": "icon",
            "label": "Icon",
            "kind": "image"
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
    "key": "operationalCapacity",
    "label": "Operational Capacity and Group Strength",
    "fields": [
      {
        "key": "mainHeading",
        "label": "Main heading"
      },
      {
        "key": "groups",
        "label": "Capacity group",
        "repeat": true,
        "group": [
          {
            "key": "groupHeading",
            "label": "Group heading"
          },
          {
            "key": "cards",
            "label": "Capacity card",
            "repeat": true,
            "group": [
              {
                "key": "heading",
                "label": "Heading"
              },
              {
                "key": "highlightValue",
                "label": "Highlight value"
              },
              {
                "key": "subHeading",
                "label": "Subheading",
                "optional": true
              },
              {
                "key": "descriptionHeading",
                "label": "Description heading",
                "optional": true
              },
              {
                "key": "description",
                "label": "Description",
                "kind": "textarea",
                "rows": 5,
                "maxLength": 20000,
                "optional": true
              }
            ]
          },
          {
            "key": "footerDescription",
            "label": "Footer description",
            "kind": "textarea",
            "rows": 5,
            "maxLength": 20000,
            "optional": true
          }
        ]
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
  }
];
export default function Capabilities(){return <SectionEditor module="capabilities" title="Capabilities" description="Manage all five Capabilities page sections." sections={sections}/>;}
