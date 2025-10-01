import { useNavigate, useSearchParams } from 'react-router-dom';
import styles from './Map.module.css'
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from "react-leaflet"
import { useEffect, useState } from 'react';
import { useCities } from '../contexts/CitiesContext';
import { useGeolocation } from '../hooks/useGeolocation';
import Button from "./Button";
import { useUrlPosition } from '../hooks/useUrlPosition';
function Map() {

    const { cities, setClick } = useCities();
    const [mapPosition, setMapPosition] = useState([28.538336, -81.379234])
    const { isLoading: isLoadingPos,
        position: geolocationPosition,
        getPosition } = useGeolocation();

    const [maplat, maplng] = useUrlPosition();




    useEffect(function () {
        if (maplat && maplng)
            setMapPosition([maplat, maplng])
    }, [maplat, maplng])


    useEffect(function () {
        if (geolocationPosition)
            setMapPosition([geolocationPosition.lat, geolocationPosition.lng])
    },
        [geolocationPosition])

    const flagemojiToPNG = (flag) => {
        var countryCode = Array.from(flag, (codeUnit) => codeUnit.codePointAt()).map(char => String.fromCharCode(char - 127397).toLowerCase()).join('')
        return (<img src={`https://flagcdn.com/24x18/${countryCode}.png`} alt='flag' />)
    }
    return (
        <div className={styles.mapContainer}>

            {!geolocationPosition && (<Button type="position" onClick={getPosition}>
                {isLoadingPos ? "....Loading" : "use your position"}
            </Button>)}
            {/* Map
            <h1>Positions:{lat},{lng}</h1>
            <button onClick={() => setSearchParams({ lat: 23, lng: 50 })}>Change pos</button> */}

            <MapContainer
                // center={[maplat, maplng]}
                center={mapPosition}
                zoom={13}
                scrollWheelZoom={true}
                className={styles.map}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
                />
                {cities.map((city) => <Marker
                    position={[city.position.lat, city.position.lng]}
                    key={city.id}
                >
                    <Popup>
                        <span>{flagemojiToPNG(city.emoji)}</span>
                        <span>{city.cityName}</span>
                    </Popup>
                </Marker>)}
                <DetectClick />
                <ChangeCenter position={mapPosition} />
            </MapContainer>
        </div>
    );
}
function ChangeCenter({ position }) {
    const map = useMap();
    map.setView(position);
    return null;
}

function DetectClick() {
    const navigate = useNavigate();
    useMapEvents({
        click: (e) => {
            navigate(`form?lat=${e.latlng.lat}&lng=${e.latlng.lng}`)
        }
    })
}
export default Map; 