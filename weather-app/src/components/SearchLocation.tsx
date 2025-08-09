import React from 'react';
import { Location } from '../types/weather';
import { locations } from '../data/locations';

interface SearchLocationProps {
    onLocationSelect: (location: Location) => void;
}

const SearchLocation: React.FC<SearchLocationProps> = ({ onLocationSelect }) => {
    return (
        <div>
            <select 
                onChange={(e) => {
                    const selectedLocation = locations.find(loc => loc.name === e.target.value);
                    if (selectedLocation) {
                        onLocationSelect(selectedLocation);
                    }
                }}
                defaultValue=""
            >
                <option value="" disabled>Select a location</option>
                {locations.map(location => (
                    <option key={location.name} value={location.name}>
                        {location.name}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default SearchLocation;