import "dotenv/config";
import app from './src/app.js';
import connectDB from './src/config/db/index.js';

connectDB().then(() => {
  app.listen(3000, () => {
    console.log('App listening on port 3000');
  });
});