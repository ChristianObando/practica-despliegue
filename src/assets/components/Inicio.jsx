import React, { useState, useEffect } from 'react';
import './Inicio.css';

const Inicio = () => {
    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchCountries = async () => {
            try {
                const response = await fetch('https://restcountries.com/v3.1/all?fields=name,capital,population,flags,cca3');
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }


                const data = await response.json();
                // Ordenar países alfabéticamente por nombre común
                data.sort((a, b) => a.name.common.localeCompare(b.name.common));
                setCountries(data);
            } catch (e) {
                setError(e.message);
            } finally {


                setLoading(false);
            }
        };

        fetchCountries();
    }, []); // El array vacío asegura que el efecto se ejecute solo una vez

    const filteredCountries = countries.filter(country =>
        country.name.common.toLowerCase().includes(searchTerm.toLowerCase())
    );
    if (loading) {
        return <div className="loading">Cargando países...</div>;
    }

    if (error) {
        return <div className="error">Error al cargar los datos: {error}</div>;
    }

    return (
        <div className="home-container">
            <h1>Lista de Países</h1>
            <form onSubmit={(e) => e.preventDefault()} className="search-form">
                <input
                    type="text"
                    placeholder="Busca un país..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </form>
            <div className="countries-grid">
            {filteredCountries.map((country) => (
                    <div key={country.cca3} className="country-card">
                        <img src={country.flags.svg} alt={`Bandera de ${country.name.common}`} />
                        <h2>{country.name.common}</h2>
                        <p><strong>Capital:</strong> {country.capital ? country.capital[0] : 'N/A'}</p>
                        <p><strong>Población:</strong> {country.population.toLocaleString()}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Inicio;

