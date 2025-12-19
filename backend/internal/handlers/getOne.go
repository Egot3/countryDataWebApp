package handlers

import (
	"backend/internal/utils"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func GetOne(url string) gin.HandlerFunc {
	return func(c *gin.Context) {
		JSONData, err := utils.GetEXPANDEDJSON(url)
		if err != nil {
			c.JSON(http.StatusInternalServerError, err.Error())
		}

		countryName := c.Param("countryName")

		for _, country := range JSONData {
			if name, ok := country.Name["common"].(string); ok { //ok
				if strings.EqualFold(name, countryName) {
					c.JSON(http.StatusOK, country)
					return
				}
			}
		}
		c.JSON(http.StatusNotFound, gin.H{"found": "nil"})
	}
}
