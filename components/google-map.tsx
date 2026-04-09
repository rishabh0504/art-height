"use client"

import { useEffect, useRef } from "react"
import { Loader } from "@googlemaps/js-api-loader"

interface GoogleMapProps {
  address: string
  zoom?: number
  height?: string
  className?: string
}

export function GoogleMap({ address, zoom = 15, height = "400px", className }: GoogleMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // In a real app, you would use an environment variable for the API key
    const apiKey = "YOUR_GOOGLE_MAPS_API_KEY" // Replace with your actual API key

    const loader = new Loader({
      apiKey,
      version: "weekly",
    })

    loader.load().then(() => {
      if (!mapRef.current) return

      const geocoder = new google.maps.Geocoder()

      geocoder.geocode({ address }, (results, status) => {
        if (status === "OK" && results && results[0]) {
          const map = new google.maps.Map(mapRef.current, {
            center: results[0].geometry.location,
            zoom,
            mapTypeControl: false,
            streetViewControl: false,
            fullscreenControl: true,
            zoomControl: true,
            styles: [
              {
                featureType: "administrative",
                elementType: "all",
                stylers: [{ saturation: "-100" }],
              },
              {
                featureType: "administrative.province",
                elementType: "all",
                stylers: [{ visibility: "off" }],
              },
              {
                featureType: "landscape",
                elementType: "all",
                stylers: [{ saturation: -100 }, { lightness: 65 }, { visibility: "on" }],
              },
              {
                featureType: "poi",
                elementType: "all",
                stylers: [{ saturation: -100 }, { lightness: "50" }, { visibility: "simplified" }],
              },
              {
                featureType: "road",
                elementType: "all",
                stylers: [{ saturation: "-100" }],
              },
              {
                featureType: "road.highway",
                elementType: "all",
                stylers: [{ visibility: "simplified" }],
              },
              {
                featureType: "road.arterial",
                elementType: "all",
                stylers: [{ lightness: "30" }],
              },
              {
                featureType: "road.local",
                elementType: "all",
                stylers: [{ lightness: "40" }],
              },
              {
                featureType: "transit",
                elementType: "all",
                stylers: [{ saturation: -100 }, { visibility: "simplified" }],
              },
              {
                featureType: "water",
                elementType: "geometry",
                stylers: [{ hue: "#ffff00" }, { lightness: -25 }, { saturation: -97 }],
              },
              {
                featureType: "water",
                elementType: "labels",
                stylers: [{ lightness: -25 }, { saturation: -100 }],
              },
            ],
          })

          new google.maps.Marker({
            map,
            position: results[0].geometry.location,
            animation: google.maps.Animation.DROP,
          })
        } else {
          console.error("Geocode was not successful for the following reason: " + status)

          // Fallback to a default location (Dubai)
          const defaultLocation = { lat: 25.2048, lng: 55.2708 }
          const map = new google.maps.Map(mapRef.current, {
            center: defaultLocation,
            zoom,
          })

          new google.maps.Marker({
            map,
            position: defaultLocation,
          })
        }
      })
    })
  }, [address, zoom])

  return <div ref={mapRef} style={{ height, width: "100%" }} className={className} />
}

// Fallback component when Google Maps API is not available
export function GoogleMapFallback({ height = "400px", className }: { height?: string; className?: string }) {
  return (
    <div style={{ height, width: "100%" }} className={`bg-muted flex items-center justify-center ${className}`}>
      <p className="text-muted-foreground">Map loading...</p>
    </div>
  )
}

