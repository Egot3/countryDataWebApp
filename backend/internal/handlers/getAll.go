package handlers

import (
	"backend/internal/utils"
	"net/http"

	"github.com/gin-gonic/gin"
)

func GetAll(url string) gin.HandlerFunc {
	return func(ctx *gin.Context) { //вот и замыкание пригодилось
		JSONData, err := utils.GetJSON(url)
		if err != nil {
			ctx.JSON(http.StatusInternalServerError, err.Error())
			return
		}
		ctx.JSON(http.StatusOK, JSONData)
	}
}
