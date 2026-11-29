const app = require('./app');
const { registerWithEureka } = require('./eureka');

const PORT = parseInt(process.env.PORT || '8083', 10);

app.listen(PORT, () => {
  console.log(`Meeting running on port ${PORT}`);
  registerWithEureka(PORT);
});