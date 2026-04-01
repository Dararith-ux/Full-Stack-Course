import asyncHandler from "express-async-handler";
export const uploadToS3 = asyncHandler(async (req, res) => {
  return res.status(200).json({
    success: true,
    message: 'File uploaded to S3',
    url: req.file.location
  });
});
export const s3Multiple = asyncHandler(async (req, res) => {
  console.log(req.files);
  console.log(req.body);

  return res.json({
    message: 'Files uploaded successfully',
    files: req.files
  });
});

