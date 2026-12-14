FROM golang:1.12 AS base

WORKDIR /app

# Copy go.mod (and go.sum if it exists)
COPY go.mod ./
RUN go mod download

# Copy the rest of the source code
COPY . .

# Build the application
RUN go build -o main .

# Final stage - Distroless image
FROM gcr.io/distroless/base

# Copy the binary and static files from the build stage
COPY --from=base /app/main .
COPY --from=base /app/static ./static

EXPOSE 8080
CMD ["./main"]