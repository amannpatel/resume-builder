import { OpenAPIV3 } from 'openapi-types';

const openApiSpec: OpenAPIV3.Document = {
  openapi: '3.0.0',
  info: {
    title: 'Resume Builder API',
    version: '1.0.0',
    description:
      'Service that accepts resume data, generates a PDF, uploads it to S3, and stores metadata in MongoDB.',
  },
  servers: [
    {
      url: 'http://localhost:4000',
      description: 'Local development server',
    },
  ],
  tags: [
    {
      name: 'Resume',
      description: 'Endpoints related to resume generation and retrieval',
    },
  ],
  paths: {
    '/generate-resume': {
      post: {
        tags: ['Resume'],
        summary: 'Generate resume PDF',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/ResumeRequest',
              },
              examples: {
                Default: {
                  value: {
                    name: 'John Doe',
                    email: 'john.doe@example.com',
                    phone: '1234567890',
                    address: '123 Main St, City, Country',
                    education: [
                      {
                        degree: 'BSc Computer Science',
                        institution: 'XYZ University',
                        year: '2018-2022',
                      },
                    ],
                    workExperience: [
                      {
                        jobTitle: 'Software Developer',
                        company: 'ABC Corp',
                        years: '2022-Present',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        responses: {
          201: {
            description: 'Resume generated successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ResumeResponse',
                },
              },
            },
          },
          400: {
            description: 'Validation failed',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          500: {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
    },
    '/resume/{userId}': {
      get: {
        tags: ['Resume'],
        summary: 'Retrieve generated resume link by userId',
        parameters: [
          {
            name: 'userId',
            in: 'path',
            required: true,
            schema: {
              type: 'string',
            },
            description: 'Identifier returned when the resume was generated',
          },
        ],
        responses: {
          200: {
            description: 'Resume link retrieved',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ResumeLinkResponse',
                },
              },
            },
          },
          404: {
            description: 'Resume not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
    },
  },
  components: {
    schemas: {
      EducationItem: {
        type: 'object',
        required: ['degree', 'institution', 'year'],
        properties: {
          degree: { type: 'string' },
          institution: { type: 'string' },
          year: { type: 'string' },
        },
      },
      WorkExperienceItem: {
        type: 'object',
        required: ['jobTitle', 'company', 'years'],
        properties: {
          jobTitle: { type: 'string' },
          company: { type: 'string' },
          years: { type: 'string' },
        },
      },
      ResumeRequest: {
        type: 'object',
        required: [
          'name',
          'email',
          'phone',
          'address',
          'education',
          'workExperience',
        ],
        properties: {
          name: { type: 'string' },
          email: { type: 'string', format: 'email' },
          phone: { type: 'string' },
          address: { type: 'string' },
          education: {
            type: 'array',
            items: { $ref: '#/components/schemas/EducationItem' },
          },
          workExperience: {
            type: 'array',
            items: { $ref: '#/components/schemas/WorkExperienceItem' },
          },
        },
      },
      ResumeResponse: {
        type: 'object',
        required: ['message', 'userId', 'downloadUrl'],
        properties: {
          message: { type: 'string' },
          userId: { type: 'string' },
          downloadUrl: {
            type: 'string',
            format: 'uri',
            description: 'Pre-signed URL valid for 5 minutes.',
          },
        },
      },
      ResumeLinkResponse: {
        type: 'object',
        required: ['downloadUrl'],
        properties: {
          downloadUrl: {
            type: 'string',
            format: 'uri',
            description: 'Pre-signed URL valid for 5 minutes.',
          },
        },
      },
      ErrorResponse: {
        type: 'object',
        required: ['message'],
        properties: {
          message: { type: 'string' },
          details: {
            type: 'object',
            additionalProperties: true,
          },
        },
      },
    },
  },
};

export default openApiSpec;
