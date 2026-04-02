const { z } = require('zod');

// --- Zod Schemas ---

const areaSchema = z.object({
  name: z.string().min(1, 'Area name is required').max(100, 'Area name must be under 100 characters'),
});

const smeSchema = z.object({
  name: z.string().min(1, 'SME name is required').max(150),
  contact: z.string().min(1, 'Contact info is required').max(200),
  portfolio_link: z.string().url('Must be a valid URL').max(500).optional().or(z.literal('')),
});

const productSchema = z.object({
  sme_id: z.number().int().positive('SME ID must be a positive integer'),
  name: z.string().min(1, 'Product name is required').max(200),
  description: z.string().optional().or(z.literal('')),
  price: z.number().min(0, 'Price cannot be negative'),
  category: z.string().min(1, 'Category is required').max(100),
  status: z.enum(['available', 'unavailable']).optional(),
});

const residentSchema = z.object({
  name: z.string().min(1, 'Name is required').max(150),
  area_id: z.number().int().positive('Area ID must be a positive integer'),
  age_group: z.string().min(1, 'Age group is required').max(30),
  gender: z.string().min(1, 'Gender is required').max(20),
  interests: z.string().optional().or(z.literal('')),
});

const voteSchema = z.object({
  resident_id: z.number().int().positive('Resident ID required'),
  product_id: z.number().int().positive('Product ID required'),
  value: z.enum(['Yes', 'No'], { errorMap: () => ({ message: 'Vote must be Yes or No' }) }),
});

// --- Validation Middleware ---

function validate(schema) {
  return (req, res, next) => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          success: false,
          errors: err.errors.map((e) => ({
            field: e.path.join('.'),
            message: e.message,
          })),
        });
      }
      next(err);
    }
  };
}

module.exports = {
  validate,
  areaSchema,
  smeSchema,
  productSchema,
  residentSchema,
  voteSchema,
};
