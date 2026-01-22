FROM node:22.18.0

WORKDIR /app

COPY package.json yarn.lock ./
RUN yarn install

COPY . .

# Build TS to JS
RUN yarn build

# Use the same port your app binds to (read from env)
ENV PORT=3000
EXPOSE 3000

# Run built JS
CMD ["node", "dist/server.js"]
