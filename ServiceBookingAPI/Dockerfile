FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

COPY ["ServiceBookingAPI.csproj", "./"]
RUN dotnet restore "ServiceBookingAPI.csproj"

COPY . .
RUN dotnet publish "ServiceBookingAPI.csproj" -c Release -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app

ENV ASPNETCORE_URLS=http://+:${PORT:-10000}
EXPOSE 10000

COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "ServiceBookingAPI.dll"]