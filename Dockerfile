# --- Stage 1: Build the React App ---
# Use an official Node.js 20 image (LTS)
FROM node:20-alpine AS builder 
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm install
COPY . .
RUN npm run build

# --- Stage 2: Serve the App with Nginx ---
# Use a lightweight Nginx image
FROM nginx:1.25-alpine
# Copy only the built files from the 'builder' stage
COPY --from=builder /app/dist /usr/share/nginx/html
# We need to copy a custom Nginx config for React Router
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
