import { matchedData } from 'express-validator';

// Show only fields that were validated for this route.
export function preview(req, res) {
  const { password, confirmPassword, ...body } = matchedData(req, { locations: ['body'] });
  const query = matchedData(req, { locations: ['query'] });
  res.json({ success: true, params: req.params, body, query });
}
