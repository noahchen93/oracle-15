document.addEventListener('DOMContentLoaded', function() {
    // Dark mode toggle
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const darkIcon = '<i data-lucide="moon" class="h-5 w-5"></i>';
    const lightIcon = '<i data-lucide="sun" class="h-5 w-5"></i>';

    darkModeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark');
        if (document.body.classList.contains('dark')) {
            darkModeToggle.innerHTML = darkIcon;
        } else {
            darkModeToggle.innerHTML = lightIcon;
        }
        lucide.createIcons();
        
        // Update chart colors if needed
        updateChartColors();
    });

    // Market Impact Chart
    const marketCtx = document.getElementById('marketChart').getContext('2d');
    const marketChart = new Chart(marketCtx, {
        type: 'line',
        data: {
            labels: ['Mar 25', 'Mar 28', 'Apr 1', 'Apr 2', 'Apr 3', 'Apr 5', 'Apr 8', 'Apr 10', 'Apr 12', 'Apr 15'],
            datasets: [{
                label: 'S&P 500',
                data: [5400, 5380, 5320, 5200, 5100, 4900, 4850, 4800, 4650, 4700],
                borderColor: '#ef4444',
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                tension: 0.4,
                fill: true
            }, {
                label: 'Dow Jones',
                data: [39800, 39700, 39500, 39100, 38800, 38200, 38000, 37800, 37600, 37750],
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                intersect: false,
                mode: 'index'
            },
            plugins: {
                title: {
                    display: true,
                    text: 'Major Index Performance Since Tariff Announcement'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) {
                                label += ': ';
                            }
                            label += context.parsed.y;
                            return label;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false
                }
            }
        }
    });

    // US Impact Chart
    const usImpactCtx = document.getElementById('usImpactChart').getContext('2d');
    const usImpactChart = new Chart(usImpactCtx, {
        type: 'bar',
        data: {
            labels: ['GDP Growth', 'Imports', 'Consumer Prices', 'Household Cost', 'Federal Revenue'],
            datasets: [{
                label: 'Percentage Impact',
                data: [-0.9, -25, 2.3, 1.9, 0.8],
                backgroundColor: [
                    'rgba(239, 68, 68, 0.7)', // Red for negative GDP
                    'rgba(239, 68, 68, 0.7)', // Red for import reduction
                    'rgba(239, 68, 68, 0.7)', // Red for price increase
                    'rgba(239, 68, 68, 0.7)', // Red for cost increase
                    'rgba(16, 185, 129, 0.7)'  // Green for revenue increase
                ],
                borderColor: [
                    'rgb(239, 68, 68)',
                    'rgb(239, 68, 68)',
                    'rgb(239, 68, 68)',
                    'rgb(239, 68, 68)',
                    'rgb(16, 185, 129)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            plugins: {
                title: {
                    display: true,
                    text: 'Projected Economic Impact on US (% Change)'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) {
                                label += ': ';
                            }
                            if (context.parsed.x >= 0) {
                                label += '+' + context.parsed.x + '%';
                            } else {
                                label += context.parsed.x + '%';
                            }
                            return label;
                        }
                    }
                }
            }
        }
    });

    // Price Impact Chart
    const priceImpactCtx = document.getElementById('priceImpactChart').getContext('2d');
    const priceImpactChart = new Chart(priceImpactCtx, {
        type: 'bar',
        data: {
            labels: ['Apparel', 'Electronics', 'Furniture', 'Food', 'Footwear', 'Toys', 'Auto Parts'],
            datasets: [{
                label: 'Price Increase (%)',
                data: [17, 12, 9, 2.8, 13, 10, 8],
                backgroundColor: 'rgba(239, 68, 68, 0.7)',
                borderColor: 'rgb(239, 68, 68)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Estimated Consumer Price Increases by Category'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) {
                                label += ': ';
                            }
                            label += '+' + context.parsed.y + '%';
                            return label;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Price Increase (%)'
                    }
                }
            }
        }
    });

    function updateChartColors() {
        const isDarkMode = document.body.classList.contains('dark');
        
        // Update chart text colors for dark mode
        const charts = [marketChart, usImpactChart, priceImpactChart];
        
        charts.forEach(chart => {
            chart.options.plugins.title.color = isDarkMode ? '#f9fafb' : '#111827';
            chart.options.scales.x.ticks.color = isDarkMode ? '#9ca3af' : '#6b7280';
            chart.options.scales.y.ticks.color = isDarkMode ? '#9ca3af' : '#6b7280';
            chart.options.scales.x.grid.color = isDarkMode ? 'rgba(75, 85, 99, 0.2)' : 'rgba(209, 213, 219, 0.2)';
            chart.options.scales.y.grid.color = isDarkMode ? 'rgba(75, 85, 99, 0.2)' : 'rgba(209, 213, 219, 0.2)';
            chart.update();
        });
    }

    // Create the interactive world map
    createWorldMap();

    function createWorldMap() {
        // Load the world map SVG
        fetch('us-map.svg')
            .then(response => response.text())
            .then(svgData => {
                document.getElementById('world-map').innerHTML = svgData;
                
                // Set up country data for reactions
                const countryReactions = {
                    'China': { 
                        status: 'retaliation', 
                        response: 'Implemented 34% retaliatory tariffs on all US goods and export controls on rare earth elements.',
                        source: 'https://www.cnbc.com/2025/04/05/china-says-market-has-spoken-after-trump-tariffs-spark-stocks-rout.html'
                    },
                    'European Union': { 
                        status: 'threatened', 
                        response: 'Preparing €26B in counter-tariffs and considering digital services tax on US tech companies.',
                        source: 'https://www.theguardian.com/us-news/2025/apr/03/donald-trump-global-trade-tariff-rates-by-country-breakdown-asia'
                    },
                    'Canada': { 
                        status: 'retaliation', 
                        response: '25% tariffs on non-CUSMA compliant US vehicles and automotive components.',
                        source: 'https://www.pm.gc.ca/en/news/news-releases/2025/04/03/canada-announces-new-countermeasures-response-tariffs-from-united-states'
                    },
                    'Mexico': { 
                        status: 'neutral', 
                        response: 'Taking "calm" approach, avoiding retaliation while focusing on increasing domestic production.',
                        source: 'https://apnews.com/article/mexico-us-tariffs-trump-stellantis-90a6964f4386f8a002b3f46a16c0f221'
                    },
                    'Japan': { 
                        status: 'concerned', 
                        response: 'Expressed "disappointment" with tariffs while promising to increase US investment to $1T.',
                        source: 'https://www.reuters.com/world/japan/japan-says-it-is-leaving-all-options-open-against-trumps-tariffs-2025-04-03/'
                    },
                    'South Korea': { 
                        status: 'concerned', 
                        response: 'Facing political transition after presidential impeachment; acting president promises "full efforts".',
                        source: 'https://www.reuters.com/world/asia-pacific/leaderless-south-korea-trumps-tariffs-will-overshadow-snap-election-2025-04-04/'
                    },
                    'United Kingdom': { 
                        status: 'threatened', 
                        response: 'Creating product list for potential retaliation; Jaguar Land Rover suspended US shipments.',
                        source: 'https://www.aljazeera.com/news/2025/4/5/trumps-10-percent-tariff-takes-effect-raising-fears-of-global-trade-war'
                    },
                    'Australia': { 
                        status: 'concerned', 
                        response: 'PM Albanese stated tariffs "have no logical basis" and violate partnership principles.',
                        source: 'https://www.whitehouse.gov/presidential-actions/2025/04/regulating-imports-with-a-reciprocal-tariff-to-rectify-trade-practices-that-contribute-to-large-and-persistent-annual-united-states-goods-trade-deficits/'
                    },
                    'Taiwan': { 
                        status: 'concerned', 
                        response: 'Government announced NT$88B aid for affected industries facing 32% tariff rate.',
                        source: 'https://www.whitehouse.gov/presidential-actions/2025/04/regulating-imports-with-a-reciprocal-tariff-to-rectify-trade-practices-that-contribute-to-large-and-persistent-annual-united-states-goods-trade-deficits/'
                    },
                    'Vietnam': { 
                        status: 'concerned', 
                        response: 'Facing one of the highest tariff rates at 46%, seeking diplomatic resolution.',
                        source: 'https://www.theguardian.com/us-news/2025/apr/03/donald-trump-global-trade-tariff-rates-by-country-breakdown-asia'
                    },
                    'United States': { 
                        status: 'source', 
                        response: 'Origin of reciprocal tariff policy, citing need to address trade deficits and security concerns.',
                        source: 'https://www.whitehouse.gov/presidential-actions/2025/04/regulating-imports-with-a-reciprocal-tariff-to-rectify-trade-practices-that-contribute-to-large-and-persistent-annual-united-states-goods-trade-deficits/'
                    }
                };
                
                // Add event listeners to countries
                setTimeout(() => {
                    const countryPaths = document.querySelectorAll('#world-map path[id]');
                    const tooltip = document.getElementById('map-tooltip');
                    
                    countryPaths.forEach(path => {
                        const countryId = path.id;
                        const countryData = countryReactions[countryId];
                        
                        if (countryData) {
                            path.classList.add('country', countryData.status);
                            
                            path.addEventListener('mouseenter', function(e) {
                                const rect = this.getBoundingClientRect();
                                const mapRect = document.getElementById('world-map').getBoundingClientRect();
                                
                                tooltip.querySelector('h4').textContent = countryId;
                                tooltip.querySelector('p').textContent = countryData.response;
                                
                                const tooltipX = rect.left + rect.width/2 - mapRect.left;
                                const tooltipY = rect.top - mapRect.top;
                                
                                tooltip.style.left = `${tooltipX}px`;
                                tooltip.style.top = `${tooltipY - 5}px`;
                                tooltip.style.transform = 'translate(-50%, -100%)';
                                tooltip.classList.remove('hidden');
                            });
                            
                            path.addEventListener('mouseleave', function() {
                                tooltip.classList.add('hidden');
                            });
                        } else {
                            path.classList.add('country');
                        }
                    });
                }, 500);
            })
            .catch(error => {
                console.error('Error loading the map:', error);
                document.getElementById('world-map').innerHTML = '<text x="50%" y="50%" text-anchor="middle">Map data unavailable</text>';
            });
    }
});
