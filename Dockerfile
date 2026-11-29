FROM node:22-alpine AS base

WORKDIR /home/node/app
COPY package.json package-lock.json ./
# husky's prepare hook needs a git repo, which the image doesn't have.
RUN npm ci --ignore-scripts
COPY . ./

FROM base AS build
RUN npm run build

FROM nginx:alpine AS production
COPY --from=build /home/node/app/dist /usr/share/nginx/html
EXPOSE 80
