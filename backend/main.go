package main

import (
	"backend/internal/handlers"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func main() {

	url := "https://raw.githubusercontent.com/FloydanTheBeast/hse-lyceum-web-2025/3d256c2e6d62dac4c59ab318cc0d180e7cfad7df/homework/assets/countries.json"

	router := gin.Default()

	router.Use(cors.Default())

	router.GET("/countries", handlers.GetAll(url))
	router.GET("/countries/:countryName", handlers.GetOne(url))
	router.Run("localhost:8080")
}
