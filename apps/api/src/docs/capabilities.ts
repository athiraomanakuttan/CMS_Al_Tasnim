export const capabilitiesExample={
  "data": {
    "hero": {
      "image": "https://res.cloudinary.com/example/image/upload/v123/al-tasnim/example.png",
      "heading": "Capabilities",
      "subHeading": "Four services. One delivery partner."
    },
    "integratedCapabilities": {
      "sectionLabel": "INTEGRATED CAPABILITIES",
      "mainHeading": "Four services. One delivery partner",
      "description": "Example description",
      "cards": [
        {
          "number": 1,
          "heading": "Contract Mining",
          "image": "https://res.cloudinary.com/example/image/upload/v123/al-tasnim/example.png",
          "items": [
            {
              "text": "Mine planning and grade control"
            },
            {
              "text": "Open-pit mining"
            }
          ]
        }
      ]
    },
    "projectSupport": {
      "mainHeading": "Project Support",
      "tabs": [
        {
          "icon": "https://res.cloudinary.com/example/image/upload/v123/al-tasnim/example.png",
          "tabName": "Engineering and surveying",
          "image": "https://res.cloudinary.com/example/image/upload/v123/al-tasnim/example.png",
          "heading": "Engineering and surveying",
          "description": "Example description"
        }
      ]
    },
    "resources": {
      "mainHeading": "The Resources to Deliver Your Project",
      "description": "Example description",
      "cards": [
        {
          "icon": "https://res.cloudinary.com/example/image/upload/v123/al-tasnim/example.png",
          "heading": "Specialist Teams",
          "description": "Example description"
        }
      ]
    },
    "operationalCapacity": {
      "mainHeading": "Operational Capacity and Group Strength",
      "groups": [
        {
          "groupHeading": "Al Tasnim",
          "cards": [
            {
              "heading": "Mining fleet",
              "highlightValue": "25,000 m³/day",
              "subHeading": "",
              "descriptionHeading": "",
              "description": ""
            }
          ],
          "footerDescription": ""
        }
      ],
      "highlightValue": "2.9 Mtpa",
      "highlightDescription": "Combined crushing"
    }
  }
};
export const capabilitiesPaths={
  "/capabilities": {
    "get": {
      "summary": "Get Capabilities page",
      "description": "Returns five sections; unsaved sections are null. Integrated cards sorted by number ascending; all other arrays retain saved order. Image URLs are absolute. Optional capacity fields return empty strings.",
      "responses": {
        "200": {
          "description": "Capabilities content",
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "data": {
                    "type": "object",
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
                      "integratedCapabilities": {
                        "type": "object",
                        "properties": {
                          "sectionLabel": {
                            "type": "string"
                          },
                          "mainHeading": {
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
                                "image": {
                                  "type": "string",
                                  "format": "uri"
                                },
                                "items": {
                                  "type": "array",
                                  "maxItems": 500,
                                  "items": {
                                    "type": "object",
                                    "properties": {
                                      "text": {
                                        "type": "string"
                                      }
                                    },
                                    "required": [
                                      "text"
                                    ]
                                  }
                                }
                              },
                              "required": [
                                "number",
                                "heading",
                                "image",
                                "items"
                              ]
                            }
                          }
                        },
                        "required": [
                          "sectionLabel",
                          "mainHeading",
                          "description",
                          "cards"
                        ],
                        "nullable": true
                      },
                      "projectSupport": {
                        "type": "object",
                        "properties": {
                          "mainHeading": {
                            "type": "string"
                          },
                          "tabs": {
                            "type": "array",
                            "maxItems": 500,
                            "items": {
                              "type": "object",
                              "properties": {
                                "icon": {
                                  "type": "string",
                                  "format": "uri"
                                },
                                "tabName": {
                                  "type": "string"
                                },
                                "image": {
                                  "type": "string",
                                  "format": "uri"
                                },
                                "heading": {
                                  "type": "string"
                                },
                                "description": {
                                  "type": "string"
                                }
                              },
                              "required": [
                                "icon",
                                "tabName",
                                "image",
                                "heading",
                                "description"
                              ]
                            }
                          }
                        },
                        "required": [
                          "mainHeading",
                          "tabs"
                        ],
                        "nullable": true
                      },
                      "resources": {
                        "type": "object",
                        "properties": {
                          "mainHeading": {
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
                                "icon": {
                                  "type": "string",
                                  "format": "uri"
                                },
                                "heading": {
                                  "type": "string"
                                },
                                "description": {
                                  "type": "string"
                                }
                              },
                              "required": [
                                "icon",
                                "heading",
                                "description"
                              ]
                            }
                          }
                        },
                        "required": [
                          "mainHeading",
                          "description",
                          "cards"
                        ],
                        "nullable": true
                      },
                      "operationalCapacity": {
                        "type": "object",
                        "properties": {
                          "mainHeading": {
                            "type": "string"
                          },
                          "groups": {
                            "type": "array",
                            "maxItems": 500,
                            "items": {
                              "type": "object",
                              "properties": {
                                "groupHeading": {
                                  "type": "string"
                                },
                                "cards": {
                                  "type": "array",
                                  "maxItems": 500,
                                  "items": {
                                    "type": "object",
                                    "properties": {
                                      "heading": {
                                        "type": "string"
                                      },
                                      "highlightValue": {
                                        "type": "string"
                                      },
                                      "subHeading": {
                                        "type": "string",
                                        "description": "Optional input; empty string if not supplied"
                                      },
                                      "descriptionHeading": {
                                        "type": "string",
                                        "description": "Optional input; empty string if not supplied"
                                      },
                                      "description": {
                                        "type": "string",
                                        "description": "Optional input; empty string if not supplied"
                                      }
                                    },
                                    "required": [
                                      "heading",
                                      "highlightValue",
                                      "subHeading",
                                      "descriptionHeading",
                                      "description"
                                    ]
                                  }
                                },
                                "footerDescription": {
                                  "type": "string",
                                  "description": "Optional input; empty string if not supplied"
                                }
                              },
                              "required": [
                                "groupHeading",
                                "cards",
                                "footerDescription"
                              ]
                            }
                          },
                          "highlightValue": {
                            "type": "string"
                          },
                          "highlightDescription": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "mainHeading",
                          "groups",
                          "highlightValue",
                          "highlightDescription"
                        ],
                        "nullable": true
                      }
                    },
                    "required": [
                      "hero",
                      "integratedCapabilities",
                      "projectSupport",
                      "resources",
                      "operationalCapacity"
                    ]
                  }
                },
                "required": [
                  "data"
                ]
              },
              "example": {
                "data": {
                  "hero": {
                    "image": "https://res.cloudinary.com/example/image/upload/v123/al-tasnim/example.png",
                    "heading": "Capabilities",
                    "subHeading": "Four services. One delivery partner."
                  },
                  "integratedCapabilities": {
                    "sectionLabel": "INTEGRATED CAPABILITIES",
                    "mainHeading": "Four services. One delivery partner",
                    "description": "Example description",
                    "cards": [
                      {
                        "number": 1,
                        "heading": "Contract Mining",
                        "image": "https://res.cloudinary.com/example/image/upload/v123/al-tasnim/example.png",
                        "items": [
                          {
                            "text": "Mine planning and grade control"
                          },
                          {
                            "text": "Open-pit mining"
                          }
                        ]
                      }
                    ]
                  },
                  "projectSupport": {
                    "mainHeading": "Project Support",
                    "tabs": [
                      {
                        "icon": "https://res.cloudinary.com/example/image/upload/v123/al-tasnim/example.png",
                        "tabName": "Engineering and surveying",
                        "image": "https://res.cloudinary.com/example/image/upload/v123/al-tasnim/example.png",
                        "heading": "Engineering and surveying",
                        "description": "Example description"
                      }
                    ]
                  },
                  "resources": {
                    "mainHeading": "The Resources to Deliver Your Project",
                    "description": "Example description",
                    "cards": [
                      {
                        "icon": "https://res.cloudinary.com/example/image/upload/v123/al-tasnim/example.png",
                        "heading": "Specialist Teams",
                        "description": "Example description"
                      }
                    ]
                  },
                  "operationalCapacity": {
                    "mainHeading": "Operational Capacity and Group Strength",
                    "groups": [
                      {
                        "groupHeading": "Al Tasnim",
                        "cards": [
                          {
                            "heading": "Mining fleet",
                            "highlightValue": "25,000 m³/day",
                            "subHeading": "",
                            "descriptionHeading": "",
                            "description": ""
                          }
                        ],
                        "footerDescription": ""
                      }
                    ],
                    "highlightValue": "2.9 Mtpa",
                    "highlightDescription": "Combined crushing"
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
