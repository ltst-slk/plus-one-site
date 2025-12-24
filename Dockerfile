# 使用基础镜像
FROM docker.1ms.run/nginx:1.21

# 维护者信息（可选）
MAINTAINER ltst-slk

# 复制自定义的 nginx.conf 文件（覆盖默认配置）
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 将生成的静态页面文件复制到nginx的/html目录
COPY build/ /usr/share/nginx/html/

# 容器启动命令
CMD ["nginx", "-g", "daemon off;"]
