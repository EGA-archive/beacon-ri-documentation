# Same structure as the old docu-app Dockerfile. Changes for the new site:
# Node 22 (latest 22.x: Vite needs 22.12+), all dependencies (the build tools
# are devDependencies), and the site/ folder.
FROM node:22

# set working directory
WORKDIR ./site

# add _/usr/src/app/node_modules/.bin_ to $PATH
ENV PATH /site/node_modules/.bin:$PATH

# install app dependencies
COPY . .

RUN yarn install --frozen-lockfile
