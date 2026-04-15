"use strict";

// Selecteer het canvas element
const chartElement = document.getElementById("grade-graph");

// De plugin voor de onvoldoende zone (rode achtergrond onder de 5.5)
const chartArea = {
    id: 'chartArea',
    beforeDraw: function(chart, args, options) {
        const ctx = chart.ctx;
        const chartArea = chart.chartArea;
        const yScale = chart.scales.y; // y-as schaal
        const yValue = 5.5; // grens voor onvoldoende (meestal 5.5)
        const yPixel = yScale.getPixelForValue(yValue); // vind de pixelwaarde voor 5.5

        // Bewaar de staat van de context
        ctx.save();
        
        // Opties ophalen uit de plugin configuratie
        ctx.strokeStyle = options.borderColor || 'red';
        ctx.lineWidth = options.borderWidth || 2;
        ctx.setLineDash(options.borderDash || [5, 5]);
        ctx.lineDashOffset = options.borderDashOffset || 2;

        // Vul de rechthoek (onvoldoende zone)
        ctx.fillStyle = 'rgba(255, 0, 0, 0.2)'; // Lichtrode vulling
        ctx.fillRect(chartArea.left, yPixel, chartArea.right - chartArea.left, chartArea.bottom - yPixel);

        // Voeg een stippellijn toe aan de bovenkant van de rechthoek
        ctx.beginPath();
        ctx.moveTo(chartArea.left, yPixel);
        ctx.lineTo(chartArea.right, yPixel);
        ctx.stroke();

        ctx.restore();
    }
};

// Data voor de vakken met verschillende kleuren
const data = {
    labels: ["p1", "p2", "p3", "p4"],
    datasets: [
        {
            label: "Frontend",
            data: [6.5, 7.2, 8.5, 9.0],
            borderColor: '#3498db', // Blauw
            backgroundColor: '#3498db',
            tension: 0.3
        },
        {
            label: "Backend",
            data: [5.0, 6.0, 7.5, 8.0],
            borderColor: '#e67e22', // Oranje
            backgroundColor: '#e67e22',
            tension: 0.3
        },
        {
            label: "UX/UI Design",
            data: [8.0, 7.5, 9.0, 8.5],
            borderColor: '#9b59b6', // Paars
            backgroundColor: '#9b59b6',
            tension: 0.3
        },
        {
            label: "Databases",
            data: [4.5, 5.5, 6.5, 7.0],
            borderColor: '#2ecc71', // Groen
            backgroundColor: '#2ecc71',
            tension: 0.3
        }
    ]
};

// Configuratie van de grafiek
const config = {
    type: 'line',
    data: data,
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: {
                title: {
                    display: true,
                    text: 'Periodes',
                    color: '#ffffff'
                },
                ticks: {
                    color: '#aaaaaa'
                }
            },
            y: {
                min: 0, // Minimale waarde
                max: 10, // Maximale waarde
                title: {
                    display: true,
                    text: 'Cijfers',
                    color: '#ffffff'
                },
                ticks: {
                    color: '#aaaaaa'
                },
                grid: {
                    color: 'rgba(255, 255, 255, 0.1)'
                }
            }
        },
        plugins: {
            legend: {
                labels: {
                    color: '#ffffff'
                }
            },
            chartArea: {
                borderColor: 'red',
                borderWidth: 2,
                borderDash: [5, 5],
                borderDashOffset: 2,
            }
        }
    },
    plugins: [chartArea] // Voeg de zelfgemaakte plugin toe
};

// Maak de grafiek aan op het element
const myChart = new Chart(
    chartElement,
    config
);
