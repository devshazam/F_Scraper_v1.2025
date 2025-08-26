
import express from 'express';
import mainRoutes from "./routes/mainRoutes";
import { errorHandler } from "./middleware/errorHandling";
// var timeout = require('connect-timeout'); //express v4

const app = express();


// app.use(timeout(500000));


app.use(express.json());


// Routes
app.use('/api', mainRoutes);

// Error handling middleware
app.use(errorHandler);


export default app;

