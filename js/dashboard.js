'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const graphiqueInscriptions = document.querySelector('#graph-inscriptions');
  const graphiqueFilieres = document.querySelector('#graph-filieres');

  if (typeof Chart === 'undefined') {
    console.error('Chart.js n’a pas pu être chargé. Vérifiez votre connexion Internet.');
    return;
  }

  if (graphiqueInscriptions) {
    new Chart(graphiqueInscriptions, {
      type: 'line',
      data: {
        labels: ['Sept.', 'Oct.', 'Nov.', 'Déc.'],
        datasets: [{
          label: 'Inscriptions',
          data: [32, 45, 28, 19],
          borderColor: '#6366f1',
          backgroundColor: 'rgba(99, 102, 241, 0.12)',
          borderWidth: 3,
          fill: true,
          tension: 0.38,
          pointRadius: 4,
          pointHoverRadius: 6,
          pointBackgroundColor: '#6366f1'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, grid: { color: '#f0f1f6' }, ticks: { precision: 0 } },
          x: { grid: { display: false } }
        }
      }
    });
  }

  if (graphiqueFilieres) {
    new Chart(graphiqueFilieres, {
      type: 'doughnut',
      data: {
        labels: ['DMN', 'Développement', 'Réseaux'],
        datasets: [{
          data: [54, 42, 28],
          backgroundColor: ['#6366f1', '#22c5a5', '#f5b84b'],
          borderWidth: 0,
          hoverOffset: 7
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '68%',
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: (context) => ` ${context.label} : ${context.raw} étudiants` } }
        }
      }
    });
  }
});
