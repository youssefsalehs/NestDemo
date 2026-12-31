export default () => ({
  port: parseInt(process.env.PORT ?? '', 10) || 5000,
  database: {
    url: process.env.MONGODB_URL,
  },
  nodemailer: {
    user: process.env.NODEMAILER_USER,
    pass: process.env.NODEMAILER_PASS,
  },
  redis: {
    url: process.env.REDIS_URL,
  },
});
