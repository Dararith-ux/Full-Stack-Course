const logger = (req, res, next) => {
  const start = Date.now();
  const timeStamp = new Date().toISOString();
  const httpMethod = req.method;
  const url = req.originalUrl;
  const headers = req.headers;
  const body = req.body;

  console.log(`${timeStamp} -> ${httpMethod} ${url}`);
  console.log(`IP: ${req.ip}`);
  console.log("Headers:", headers);
  console.log("Body:", body);

  res.on('finish', () => {
    const duration = Date.now() - start;
    const color = res.statusCode < 400 ? '\x1b[32m' : '\x1b[31m';
    const reset = '\x1b[0m';

    console.log(`${color}${res.statusCode}${reset} (${duration} ms)`);
  });

  next();

};

export default logger;
