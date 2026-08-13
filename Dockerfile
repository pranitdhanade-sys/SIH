FROM node:22-alpine

# Set working directory
WORKDIR /app

# Copy package files first for better Docker caching
COPY Backend/package*.json ./Backend/

# Install dependencies
WORKDIR /app/Backend
RUN npm install

# Copy the rest of the project
WORKDIR /app
COPY Backend ./Backend
COPY Frontend ./Frontend

# Application port
EXPOSE 3000

# Start the server
CMD ["node", "Backend/server.js"]
