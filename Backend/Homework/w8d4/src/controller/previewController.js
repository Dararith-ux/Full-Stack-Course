// This practice handler lets you inspect sanitized values in Postman.
export function preview(req, res) {
  const { password, confirmPassword, ...body } = req.body || {};
  res.json({ success: true, params: req.params, body, query: req.query });
}
