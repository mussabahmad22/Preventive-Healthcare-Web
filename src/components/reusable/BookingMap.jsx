import { useEffect, useRef, useState } from 'react'
import { Map, Marker, useMap, useMapsLibrary } from '@vis.gl/react-google-maps'
import { bookingTokens } from '@/theme'

const DEFAULT_CENTER = { lat: 31.5497, lng: 74.3436 } // Lahore

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
    <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
    <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
)
const CrosshairIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
    <path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
)

const PlacesAutocomplete = ({ onPlace }) => {
  const places = useMapsLibrary('places')
  const inputRef = useRef(null)

  useEffect(() => {
    if (!places || !inputRef.current) return
    const autocomplete = new places.Autocomplete(inputRef.current, {
      fields: ['geometry', 'formatted_address', 'name'],
      componentRestrictions: { country: 'pk' },
    })
    const listener = autocomplete.addListener('place_changed', () => {
      const place = autocomplete.getPlace()
      if (place.geometry?.location) {
        onPlace({
          lat: place.geometry.location.lat(),
          lng: place.geometry.location.lng(),
          address: place.formatted_address ?? place.name ?? '',
        })
      }
    })
    return () => listener.remove()
  }, [places, onPlace])

  return (
    <div className="relative">
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-soft)]">
        <SearchIcon />
      </span>
      <input
        ref={inputRef}
        type="text"
        placeholder="Search location, e.g. KFC Johar Town"
        className={`${bookingTokens.fieldInput} pl-11`}
      />
    </div>
  )
}

const MapRecenter = ({ position }) => {
  const map = useMap()
  useEffect(() => {
    if (map && position) {
      map.panTo(position)
      map.setZoom(15)
    }
  }, [map, position])
  return null
}

export const BookingMap = ({ location, onLocationChange }) => {
  const [status, setStatus] = useState('')

  const handleCurrentLocation = () => {
    if (!navigator.geolocation) {
      setStatus('Geolocation not supported')
      return
    }
    setStatus('Locating…')
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        onLocationChange({ lat: pos.coords.latitude, lng: pos.coords.longitude })
        setStatus('')
      },
      () => setStatus('Could not get location'),
      { enableHighAccuracy: true, timeout: 10000 },
    )
  }

  return (
    <div className="flex flex-col gap-3">
      <PlacesAutocomplete onPlace={onLocationChange} />

      <div className={bookingTokens.mapFrame}>
        <Map
          defaultCenter={location ?? DEFAULT_CENTER}
          defaultZoom={location ? 15 : 12}
          gestureHandling="greedy"
          disableDefaultUI={false}
          clickableIcons={false}
          mapTypeControl={false}
          streetViewControl={false}
          fullscreenControl={false}
          onClick={(e) => {
            if (e.detail.latLng) {
              onLocationChange({ lat: e.detail.latLng.lat, lng: e.detail.latLng.lng })
            }
          }}
        >
          {location && <Marker position={location} />}
          <MapRecenter position={location} />
        </Map>
        {status && <div className={bookingTokens.mapOverlay}>{status}</div>}
        <button
          type="button"
          onClick={handleCurrentLocation}
          className={bookingTokens.mapLocateBtn}
        >
          <CrosshairIcon />
          Current Location
        </button>
      </div>
    </div>
  )
}
