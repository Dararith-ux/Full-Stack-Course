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

    res.on("finish", () => {
      const duration = Date.now() - start;
      console.log(`${res.statusCode} (${duration} ms)`);
    });

    next();
    
  };

  export default logger;
