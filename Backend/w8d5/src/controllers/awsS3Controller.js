import asyncHandler from "express-async-handler";
export const uploadToS3 = asyncHandler(async (req, res) => {
    res.json({
    success: true,
    message: 'File uploaded to S3',
    url: req.file.location  // S3 URL
  });
});