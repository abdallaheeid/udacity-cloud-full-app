# Full Stack Apps on AWS Project

You have been hired as a software engineer to develop an application that will help the FBI find missing people.  The application will upload images to the FBI cloud database hosted in AWS. This will allow the FBI to run facial recognition software on the images to detect a match. You will be developing a NodeJS server and deploying it on AWS Elastic Beanstalk. 
You will build upon the application we've developed during the lessons in this course. You'll complete a REST API endpoint in a backend service that processes incoming image URLs.

## Getting Started

You can clone this repo to run the project locally, or navigate to the workspace in the Udacity course.

## Project Instructions

To complete this project, you will need to:

* Set up node environment
* Create a new endpoint in the server.js file
* Deploying your system

## Deployed Endpoint

The server is deployed on AWS Elastic Beanstalk:

**Base URL:** http://udacity-cloud-full-project-dev.us-east-1.elasticbeanstalk.com

**Filter an image:**

```
GET /filteredimage?image_url={{URL}}
```

Example:

http://udacity-cloud-full-project-dev.us-east-1.elasticbeanstalk.com/filteredimage?image_url=https://picsum.photos/id/237/600/400.jpg

```bash
curl -o filtered.jpg "http://udacity-cloud-full-project-dev.us-east-1.elasticbeanstalk.com/filteredimage?image_url=https://picsum.photos/id/237/600/400.jpg"
```

Responses:

| Status | When |
|---|---|
| `200` | Returns the filtered image (256x256, greyscale JPEG) |
| `400` | `image_url` is missing or isn't a valid http(s) URL |
| `422` | The URL couldn't be downloaded or isn't an image |

## Testing

Successful URL responses should have a 200 code. Ensure that you include error codes for the scenario that someone uploads something other than an image and for other common errors.

## License

[License](LICENSE.txt)
