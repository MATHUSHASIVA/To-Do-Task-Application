FROM node:16

WORKDIR /app

COPY package.json ./
COPY package-lock.json ./

RUN npm install --legacy-peer-deps

COPY . .

ENV HOST=0.0.0.0
ENV PORT=3000
ENV GENERATE_SOURCEMAP=false
ENV SKIP_PREFLIGHT_CHECK=true

CMD ["npm", "start"]

EXPOSE 3000