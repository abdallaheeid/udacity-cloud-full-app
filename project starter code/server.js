import express from 'express';
import bodyParser from 'body-parser';
import {filterImageFromURL, deleteLocalFiles} from './util/util.js';



  // Init the Express application
  const app = express();

  // Set the network port
  const port = process.env.PORT || 8082;
  
  // Use the body parser middleware for post requests
  app.use(bodyParser.json());

  // @TODO1 IMPLEMENT A RESTFUL ENDPOINT
  // GET /filteredimage?image_url={{URL}}
  // endpoint to filter an image from a public url.
  // IT SHOULD
  //    1
  //    1. validate the image_url query
  //    2. call filterImageFromURL(image_url) to filter the image
  //    3. send the resulting file in the response
  //    4. deletes any files on the server on finish of the response
  // QUERY PARAMATERS
  //    image_url: URL of a publicly accessible image
  // RETURNS
  //   the filtered image file [!!TIP res.sendFile(filteredpath); might be useful]

  app.get("/filteredimage", async (req, res) => {
    const { image_url } = req.query;

    // 1. validate the image_url query
    if (!image_url) {
      return res.status(400).send({ message: "image_url query parameter is required" });
    }
    try {
      const parsed = new URL(image_url);
      if (!["http:", "https:"].includes(parsed.protocol)) {
        throw new Error("invalid protocol");
      }
    } catch {
      return res.status(400).send({ message: "image_url must be a valid http(s) URL" });
    }

    // 2. filter the image
    let filteredPath;
    try {
      filteredPath = await filterImageFromURL(image_url);
    } catch (error) {
      return res.status(422).send({ message: "Unable to process image at the provided URL" });
    }

    // 3. send the resulting file, 4. delete it once the response finishes
    res.sendFile(filteredPath, async (err) => {
      try {
        await deleteLocalFiles([filteredPath]);
      } catch (cleanupErr) {
        console.error("Failed to delete temp file:", cleanupErr);
      }
      if (err && !res.headersSent) {
        res.status(500).send({ message: "Failed to send filtered image" });
      }
    });
  });

    /**************************************************************************** */

  //! END @TODO1
  
  // Root Endpoint
  // Displays a simple message to the user
  app.get( "/", async (req, res) => {
    res.send("try GET /filteredimage?image_url={{}}")
  } );
  

  // Start the Server
  app.listen( port, () => {
      console.log( `server running http://localhost:${ port }` );
      console.log( `press CTRL+C to stop server` );
  } );
