docker image pull node:20-alpine
docker image pull node:22-alpine
docker build -t demo .

docker commit {dockerid} demo2


docker run -p 8080:80 --name web nginx
docker exec -it {} /bin/bash
docker run -p 8080:80 -d -v /Users/maurobernal/undercode2025/example3:/usr/share/nginx/html --name web3 nginx

docker volume create --driver local \
  --opt type=none \
  --opt o=bind \
  --opt device=/Users/maurobernal/undercode2025/example3 \
  misitio

docker run -p 8080:80 -d -v misitio:/usr/share/nginx/html --name web3 nginx


docker run -d --name mi_nginx_host --network=host nginx