// OpenAPI document for the live Swagger UI. Kept inline so the serverless bundle
// never has to ship a separate JSON file.
export const openApiDocument = {
  openapi: '3.0.3',
  info: {
    title: 'Mini E-Commerce API',
    version: '1.0.0',
    description:
      'Express + TypeScript + MongoDB shop API. Register or sign in under /user to get a JWT, then use Authorize for the cart routes.',
  },
  tags: [
    { name: 'Products', description: 'Catalogue' },
    { name: 'Users', description: 'Register and sign in' },
    { name: 'Cart', description: 'Cart operations, JWT required' },
  ],
  paths: {
    '/products': {
      get: {
        tags: ['Products'],
        summary: 'List products',
        responses: {
          200: {
            description: 'Array of products',
            content: {
              'application/json': {
                example: [
                  { _id: '65f...', title: 'Dell Laptop', price: 15000, stock: 10 },
                ],
              },
            },
          },
        },
      },
    },
    '/user/register': {
      post: {
        tags: ['Users'],
        summary: 'Create an account',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  firstName: { type: 'string', example: 'Demo' },
                  lastName: { type: 'string', example: 'User' },
                  email: { type: 'string', example: 'demo@example.com' },
                  password: { type: 'string', example: 'P@ssword123' },
                },
                required: ['firstName', 'lastName', 'email', 'password'],
              },
            },
          },
        },
        responses: { 201: { description: 'Account created' }, 400: { description: 'Validation error' } },
      },
    },
    '/user/login': {
      post: {
        tags: ['Users'],
        summary: 'Sign in and receive a JWT',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  email: { type: 'string', example: 'demo@example.com' },
                  password: { type: 'string', example: 'P@ssword123' },
                },
                required: ['email', 'password'],
              },
            },
          },
        },
        responses: { 200: { description: 'Signed in, returns a token' }, 401: { description: 'Wrong credentials' } },
      },
    },
    '/cart/items': {
      post: {
        tags: ['Cart'],
        summary: 'Add a product to the cart',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  productId: { type: 'string', example: '65f0a1b2c3d4e5f6a7b8c9d0' },
                  quantity: { type: 'number', example: 2 },
                },
                required: ['productId', 'quantity'],
              },
            },
          },
        },
        responses: { 200: { description: 'Item added' }, 401: { description: 'Missing or invalid token' } },
      },
      delete: {
        tags: ['Cart'],
        summary: 'Clear the cart',
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: 'Cart cleared' }, 401: { description: 'Missing or invalid token' } },
      },
    },
  },
  components: {
    securitySchemes: {
      bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
    },
  },
} as const;
