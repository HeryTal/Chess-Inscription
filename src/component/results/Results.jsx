import React, { useState, useEffect } from 'react';
import Papa from 'papaparse';

const Results = () => {
  const [results, setResults] = useState([]);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('chessResults');
    if (stored) setResults(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem('chessResults', JSON.stringify(results));
  }, [results]);

  const handleFile = (file) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (res) => setResults(res.data),
    });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file?.type === 'text/csv') handleFile(file);
    else alert('Veuillez importer un fichier CSV.');
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #23213a 0%, #1F1c2c 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '50px 20px',
        fontFamily: 'Poppins, sans-serif',
        color: '#23213a',
        transition: '0.3s',
      }}
    >
      <div
        style={{
          background: dragging ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.88)',
          border: dragging ? '3px dashed #928DAB' : '2px solid #928DAB',
          borderRadius: '20px',
          boxShadow: '0 10px 40px rgba(146,141,171,0.35)',
          padding: '40px 32px',
          width: '90%',
          maxWidth: '750px',
          textAlign: 'center',
          backdropFilter: 'blur(10px)',
          transition: 'all 0.3s ease-in-out',
        }}
      >
        <h2
          style={{
            fontSize: '2.3rem',
            fontWeight: 700,
            letterSpacing: 1,
            marginBottom: '12px',
            background: 'linear-gradient(90deg, #928DAB, #23213a)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontFamily: 'Montserrat, sans-serif',
          }}
        >
          Glissez-déposez un fichier CSV ici
        </h2>

        <p style={{ fontSize: '1.1rem', color: '#555', marginBottom: 18 }}>
          ou cliquez pour en sélectionner un manuellement
        </p>

        <label
          htmlFor="csv-upload"
          style={{
            display: 'inline-block',
            padding: '12px 28px',
            background: 'linear-gradient(90deg, #23213a, #928DAB)',
            color: '#fff',
            borderRadius: '14px',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '1rem',
            transition: '0.3s',
            boxShadow: '0 4px 14px #23213a33',
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'scale(1.05)';
            e.target.style.boxShadow = '0 8px 24px #928DAB66';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'scale(1)';
            e.target.style.boxShadow = '0 4px 14px #23213a33';
          }}
        >
          Sélectionner un fichier CSV
          <input
            id="csv-upload"
            type="file"
            accept=".csv"
            onChange={(e) => handleFile(e.target.files[0])}
            style={{ display: 'none' }}
          />
        </label>

        {results.length > 0 && (
          <div
            style={{
              marginTop: '30px',
              overflowX: 'auto',
              borderRadius: '14px',
              boxShadow: '0 6px 24px rgba(146,141,171,0.25)',
            }}
          >
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontFamily: 'Poppins, sans-serif',
                borderRadius: '14px',
                overflow: 'hidden',
                background: '#fff',
              }}
            >
              <thead>
                <tr>
                  {Object.keys(results[0]).map((key, index) => (
                    <th
                      key={index}
                      style={{
                        padding: '14px 10px',
                        background: 'linear-gradient(90deg, #23213a, #928DAB)',
                        color: '#fff',
                        fontWeight: 700,
                        fontSize: '1rem',
                        textTransform: 'uppercase',
                        letterSpacing: 0.8,
                      }}
                    >
                      {key}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {results.map((row, rowIndex) => (
                  <tr
                    key={rowIndex}
                    style={{
                      background: rowIndex % 2 === 0 ? '#f4f4f9' : '#fff',
                      transition: 'background 0.3s ease',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = '#e0e7f8'}
                    onMouseLeave={(e) => e.currentTarget.style.background = rowIndex % 2 === 0 ? '#f4f4f9' : '#fff'}
                  >
                    {Object.values(row).map((value, cellIndex) => (
                      <td
                        key={cellIndex}
                        style={{
                          padding: '12px 10px',
                          textAlign: 'center',
                          color: '#333',
                          fontSize: '0.95rem',
                        }}
                      >
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Results;
