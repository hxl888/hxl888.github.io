#!/usr/bin/env sh

# 确保脚本抛出遇到的错误
set -e

# 生成静态文件
npm run build

# 进入生成的文件夹
cd dist

# 如果是发布到自定义域名
# echo 'www.example.com' > CNAME

git init
git add -A
git commit -m 'deploy'

# GitHub Pages 发布源是 gh-pages（不是 master）
git push -f git@github.com:hxl888/hxl888.github.io.git HEAD:gh-pages

# 可选：同步自有服务器（SSH 不通时会超时，不影响 GitHub Pages）
# scp -r ./* root@188.131.134.233:/webPro/hxlgo/

cd -
