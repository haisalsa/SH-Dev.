# Stage 1: Build React frontend
FROM node:24-alpine AS frontend-build

WORKDIR /frontend

COPY SH.Dev.Client/package*.json ./

RUN npm ci

COPY SH.Dev.Client/ ./

ENV VITE_API_URL=/api

RUN npm run build


# Stage 2: Build ASP.NET Core backend
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS backend-build

WORKDIR /src

COPY SH.Dev.Api/SH.Dev.Api.csproj SH.Dev.Api/

RUN dotnet restore SH.Dev.Api/SH.Dev.Api.csproj

COPY SH.Dev.Api/ SH.Dev.Api/

RUN dotnet publish SH.Dev.Api/SH.Dev.Api.csproj \
    -c Release \
    -o /app/publish \
    --no-restore

# Copy compiled React frontend
COPY --from=frontend-build /frontend/dist/ /app/publish/wwwroot/


# Stage 3: Production runtime
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime

WORKDIR /app

COPY --from=backend-build /app/publish/ ./

ENV ASPNETCORE_ENVIRONMENT=Production
ENV ASPNETCORE_HTTP_PORTS=10000

EXPOSE 10000

USER $APP_UID

ENTRYPOINT ["dotnet", "SH.Dev.Api.dll"]