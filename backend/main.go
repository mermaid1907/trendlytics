package main

import (
	"encoding/json"
	"net/http"
	"time"
	"github.com/gorilla/mux"
)

type DataPoint struct {
	Timestamp time.Time `json:"timestamp"`
	Value     float64   `json:"value"`
	Category  string    `json:"category"`
}

var dataBuffer []DataPoint

func main() {
	r := mux.NewRouter()
	
	// Endpoint to receive data
	r.HandleFunc("/api/ingest", ingestData).Methods("POST")
	// Endpoint for frontend to fetch data
	r.HandleFunc("/api/analytics", getAnalytics).Methods("GET")

	http.ListenAndServe(":8080", r)
}

func ingestData(w http.ResponseWriter, r *http.Request) {
	var dp DataPoint
	json.NewDecoder(r.Body).Decode(&dp)
	dp.Timestamp = time.Now()
	dataBuffer = append(dataBuffer, dp)
	w.WriteHeader(http.StatusCreated)
}

func getAnalytics(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(dataBuffer)
}