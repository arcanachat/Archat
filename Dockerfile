FROM node:20-alpine
WORKDIR /usr/src/app
COPY server/package.json ./server/package.json
RUN cd server && npm install --production
# Copy everything
COPY . .
ENV NODE_ENV=production
EXPOSE 3000
CMD ["node", "server/index.js"]
