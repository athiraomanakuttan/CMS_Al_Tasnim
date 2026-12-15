export const projectsExample={
  "data": {
    "hero": {
      "image": "https://res.cloudinary.com/example/image/upload/v123/al-tasnim/example.png",
      "heading": "Projects",
      "subHeading": "Built for production. Proven in Oman."
    },
    "miningInfrastructure": {
      "sectionLabel": "PROJECTS",
      "heading": "Mining Infrastructure Built for Production",
      "description": "Project infrastructure overview",
      "image": "https://res.cloudinary.com/example/image/upload/v123/al-tasnim/example.png",
      "highlightValue": "1 Mtpa",
      "highlightDescription": "Processing plant delivered, 2024"
    },
    "developmentScope": {
      "mainHeading": "Our Project Development Scope",
      "items": [
        {
          "number": 1,
          "heading": "Civil works",
          "description": "Foundations and civil works"
        }
      ]
    },
    "caseStudies": {
      "sectionLabel": "OUR WORK",
      "mainHeading": "Case Studies",
      "subHeading": "Al Hadeetha Copper Processing Plant",
      "description": "Project overview",
      "projectDetails": [
        {
          "heading": "PROJECT",
          "description": "Al Hadeetha Copper & Gold Mine, Oman"
        }
      ],
      "glanceHeading": "Project Development at a Glance",
      "highlights": [
        {
          "highlightValue": "1 Mtpa",
          "highlightDescription": "Processing plant delivered"
        }
      ],
      "referenceDescription": "Reference: project construction works"
    },
    "trackRecord": {
      "sectionLabel": "OUR RECORD",
      "mainHeading": "Track Record",
      "subHeading": "What we have already delivered",
      "description": "Track record overview",
      "cards": [
        {
          "number": 1,
          "heading": "Metal Mining",
          "description": "Contract mining in Oman"
        }
      ],
      "projects": [
        {
          "tabName": "Al Hadeetha Copper & Gold Mine",
          "image": "https://res.cloudinary.com/example/image/upload/v123/al-tasnim/example.png",
          "imageHighlightValue": "23 Mt",
          "imageHighlightDescription": "Mined to date",
          "location": "Oman",
          "commodities": "Base metals",
          "ourRole": "",
          "description": "Project overview",
          "statistics": [
            {
              "heading": "Contract term",
              "value": "10 years"
            },
            {
              "heading": "Contract volume",
              "value": "62 Mt"
            },
            {
              "heading": "Production",
              "value": "3,000 t/day of ore at a 1:5 strip ratio"
            }
          ],
          "detailedDescriptionHeading": "Integrated delivery in practice.",
          "detailedDescription": "Project details"
        },
        {
          "tabName": "OMCO Block 4 Copper Project",
          "image": "https://res.cloudinary.com/example/image/upload/v123/al-tasnim/example.png",
          "imageHighlightValue": "4.5 Mt",
          "imageHighlightDescription": "Mined to date",
          "location": "Oman",
          "commodities": "Base metals",
          "ourRole": "Mining contractor",
          "description": "Project overview",
          "statistics": [
            {
              "heading": "Contract term",
              "value": "4 years"
            },
            {
              "heading": "Contract volume",
              "value": "14 Mt"
            },
            {
              "heading": "Mined to date",
              "value": "4.5 Mt"
            },
            {
              "heading": "Status",
              "value": "On hold"
            }
          ],
          "detailedDescriptionHeading": "",
          "detailedDescription": ""
        }
      ]
    }
  }
};
export const projectsPaths={
  "/projects": {
    "get": {
      "summary": "Get Projects page",
      "description": "Returns all five sections; unsaved sections are null. Development scope items and track record cards sort by number ascending; other lists retain saved order. Optional project fields are empty strings. Images are absolute URLs.",
      "responses": {
        "200": {
          "description": "Projects page content",
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "data"
                ],
                "properties": {
                  "data": {
                    "type": "object",
                    "required": [
                      "hero",
                      "miningInfrastructure",
                      "developmentScope",
                      "caseStudies",
                      "trackRecord"
                    ],
                    "properties": {
                      "hero": {
                        "type": "object",
                        "properties": {
                          "image": {
                            "type": "string",
                            "format": "uri"
                          },
                          "heading": {
                            "type": "string"
                          },
                          "subHeading": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "image",
                          "heading",
                          "subHeading"
                        ],
                        "nullable": true
                      },
                      "miningInfrastructure": {
                        "type": "object",
                        "properties": {
                          "sectionLabel": {
                            "type": "string"
                          },
                          "heading": {
                            "type": "string"
                          },
                          "description": {
                            "type": "string"
                          },
                          "image": {
                            "type": "string",
                            "format": "uri"
                          },
                          "highlightValue": {
                            "type": "string"
                          },
                          "highlightDescription": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "sectionLabel",
                          "heading",
                          "description",
                          "image",
                          "highlightValue",
                          "highlightDescription"
                        ],
                        "nullable": true
                      },
                      "developmentScope": {
                        "type": "object",
                        "properties": {
                          "mainHeading": {
                            "type": "string"
                          },
                          "items": {
                            "type": "array",
                            "maxItems": 500,
                            "items": {
                              "type": "object",
                              "properties": {
                                "number": {
                                  "type": "integer",
                                  "minimum": 0
                                },
                                "heading": {
                                  "type": "string"
                                },
                                "description": {
                                  "type": "string"
                                }
                              },
                              "required": [
                                "number",
                                "heading",
                                "description"
                              ]
                            }
                          }
                        },
                        "required": [
                          "mainHeading",
                          "items"
                        ],
                        "nullable": true
                      },
                      "caseStudies": {
                        "type": "object",
                        "properties": {
                          "sectionLabel": {
                            "type": "string"
                          },
                          "mainHeading": {
                            "type": "string"
                          },
                          "subHeading": {
                            "type": "string"
                          },
                          "description": {
                            "type": "string"
                          },
                          "projectDetails": {
                            "type": "array",
                            "maxItems": 500,
                            "items": {
                              "type": "object",
                              "properties": {
                                "heading": {
                                  "type": "string"
                                },
                                "description": {
                                  "type": "string"
                                }
                              },
                              "required": [
                                "heading",
                                "description"
                              ]
                            }
                          },
                          "glanceHeading": {
                            "type": "string"
                          },
                          "highlights": {
                            "type": "array",
                            "maxItems": 500,
                            "items": {
                              "type": "object",
                              "properties": {
                                "highlightValue": {
                                  "type": "string"
                                },
                                "highlightDescription": {
                                  "type": "string"
                                }
                              },
                              "required": [
                                "highlightValue",
                                "highlightDescription"
                              ]
                            }
                          },
                          "referenceDescription": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "sectionLabel",
                          "mainHeading",
                          "subHeading",
                          "description",
                          "projectDetails",
                          "glanceHeading",
                          "highlights",
                          "referenceDescription"
                        ],
                        "nullable": true
                      },
                      "trackRecord": {
                        "type": "object",
                        "properties": {
                          "sectionLabel": {
                            "type": "string"
                          },
                          "mainHeading": {
                            "type": "string"
                          },
                          "subHeading": {
                            "type": "string"
                          },
                          "description": {
                            "type": "string"
                          },
                          "cards": {
                            "type": "array",
                            "maxItems": 500,
                            "items": {
                              "type": "object",
                              "properties": {
                                "number": {
                                  "type": "integer",
                                  "minimum": 0
                                },
                                "heading": {
                                  "type": "string"
                                },
                                "description": {
                                  "type": "string"
                                }
                              },
                              "required": [
                                "number",
                                "heading",
                                "description"
                              ]
                            }
                          },
                          "projects": {
                            "type": "array",
                            "maxItems": 500,
                            "items": {
                              "type": "object",
                              "properties": {
                                "tabName": {
                                  "type": "string"
                                },
                                "image": {
                                  "type": "string",
                                  "format": "uri"
                                },
                                "imageHighlightValue": {
                                  "type": "string"
                                },
                                "imageHighlightDescription": {
                                  "type": "string"
                                },
                                "location": {
                                  "type": "string"
                                },
                                "commodities": {
                                  "type": "string"
                                },
                                "ourRole": {
                                  "type": "string",
                                  "description": "Optional; empty string if not supplied"
                                },
                                "description": {
                                  "type": "string"
                                },
                                "statistics": {
                                  "type": "array",
                                  "maxItems": 500,
                                  "items": {
                                    "type": "object",
                                    "properties": {
                                      "heading": {
                                        "type": "string"
                                      },
                                      "value": {
                                        "type": "string"
                                      }
                                    },
                                    "required": [
                                      "heading",
                                      "value"
                                    ]
                                  }
                                },
                                "detailedDescriptionHeading": {
                                  "type": "string",
                                  "description": "Optional; empty string if not supplied"
                                },
                                "detailedDescription": {
                                  "type": "string",
                                  "description": "Optional; empty string if not supplied"
                                }
                              },
                              "required": [
                                "tabName",
                                "image",
                                "imageHighlightValue",
                                "imageHighlightDescription",
                                "location",
                                "commodities",
                                "ourRole",
                                "description",
                                "statistics",
                                "detailedDescriptionHeading",
                                "detailedDescription"
                              ]
                            }
                          }
                        },
                        "required": [
                          "sectionLabel",
                          "mainHeading",
                          "subHeading",
                          "description",
                          "cards",
                          "projects"
                        ],
                        "nullable": true
                      }
                    }
                  }
                }
              },
              "example": {
                "data": {
                  "hero": {
                    "image": "https://res.cloudinary.com/example/image/upload/v123/al-tasnim/example.png",
                    "heading": "Projects",
                    "subHeading": "Built for production. Proven in Oman."
                  },
                  "miningInfrastructure": {
                    "sectionLabel": "PROJECTS",
                    "heading": "Mining Infrastructure Built for Production",
                    "description": "Project infrastructure overview",
                    "image": "https://res.cloudinary.com/example/image/upload/v123/al-tasnim/example.png",
                    "highlightValue": "1 Mtpa",
                    "highlightDescription": "Processing plant delivered, 2024"
                  },
                  "developmentScope": {
                    "mainHeading": "Our Project Development Scope",
                    "items": [
                      {
                        "number": 1,
                        "heading": "Civil works",
                        "description": "Foundations and civil works"
                      }
                    ]
                  },
                  "caseStudies": {
                    "sectionLabel": "OUR WORK",
                    "mainHeading": "Case Studies",
                    "subHeading": "Al Hadeetha Copper Processing Plant",
                    "description": "Project overview",
                    "projectDetails": [
                      {
                        "heading": "PROJECT",
                        "description": "Al Hadeetha Copper & Gold Mine, Oman"
                      }
                    ],
                    "glanceHeading": "Project Development at a Glance",
                    "highlights": [
                      {
                        "highlightValue": "1 Mtpa",
                        "highlightDescription": "Processing plant delivered"
                      }
                    ],
                    "referenceDescription": "Reference: project construction works"
                  },
                  "trackRecord": {
                    "sectionLabel": "OUR RECORD",
                    "mainHeading": "Track Record",
                    "subHeading": "What we have already delivered",
                    "description": "Track record overview",
                    "cards": [
                      {
                        "number": 1,
                        "heading": "Metal Mining",
                        "description": "Contract mining in Oman"
                      }
                    ],
                    "projects": [
                      {
                        "tabName": "Al Hadeetha Copper & Gold Mine",
                        "image": "https://res.cloudinary.com/example/image/upload/v123/al-tasnim/example.png",
                        "imageHighlightValue": "23 Mt",
                        "imageHighlightDescription": "Mined to date",
                        "location": "Oman",
                        "commodities": "Base metals",
                        "ourRole": "",
                        "description": "Project overview",
                        "statistics": [
                          {
                            "heading": "Contract term",
                            "value": "10 years"
                          },
                          {
                            "heading": "Contract volume",
                            "value": "62 Mt"
                          },
                          {
                            "heading": "Production",
                            "value": "3,000 t/day of ore at a 1:5 strip ratio"
                          }
                        ],
                        "detailedDescriptionHeading": "Integrated delivery in practice.",
                        "detailedDescription": "Project details"
                      },
                      {
                        "tabName": "OMCO Block 4 Copper Project",
                        "image": "https://res.cloudinary.com/example/image/upload/v123/al-tasnim/example.png",
                        "imageHighlightValue": "4.5 Mt",
                        "imageHighlightDescription": "Mined to date",
                        "location": "Oman",
                        "commodities": "Base metals",
                        "ourRole": "Mining contractor",
                        "description": "Project overview",
                        "statistics": [
                          {
                            "heading": "Contract term",
                            "value": "4 years"
                          },
                          {
                            "heading": "Contract volume",
                            "value": "14 Mt"
                          },
                          {
                            "heading": "Mined to date",
                            "value": "4.5 Mt"
                          },
                          {
                            "heading": "Status",
                            "value": "On hold"
                          }
                        ],
                        "detailedDescriptionHeading": "",
                        "detailedDescription": ""
                      }
                    ]
                  }
                }
              }
            }
          }
        },
        "500": {
          "description": "Server error"
        }
      }
    }
  }
};
