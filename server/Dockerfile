# Use an official Node.js runtime as a parent image
FROM node:alpine

# set the working directory in the container
WORKDIR /app

# copy the package.json and package-lock.json files to the working directory in the container
COPY package*.json ./

# for node modules to be installed in the container
RUN npm install

# copy the file from the current directory to the working directory in the container
COPY . .

# expose the port that the app runs on
EXPOSE 4000

# run the command to start the app
CMD ["npm", "start"]