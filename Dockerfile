# Use Node.js 21.7.3 as base image
FROM node:21.7.3-alpine

# Set working directory inside container
WORKDIR /app

# Copy package files first (for better caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy TypeScript config and source code
COPY tsconfig.json ./
COPY src ./src

# Expose the port your app runs on (change if needed)
EXPOSE 3003

# Start the application in development mode
CMD ["npm", "run", "dev"]
