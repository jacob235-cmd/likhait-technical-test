FROM --platform=linux/arm64 node:20

WORKDIR /app

COPY package*.json ./

# Install including optional dependencies for the container's OS
RUN npm install

COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host"]