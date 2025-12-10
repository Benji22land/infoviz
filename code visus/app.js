// Exemple de données
const data = { A: 30, B: 20, C: 50 };

// Dimensions du graphique
const width = 350;
const height = 350;
const margin = 20;
const radius = Math.min(width, height) / 2 - margin;

// Ajout du SVG dans la div
const svg = d3.select("#simple_pie_chart")
    .append("svg")
    .attr("width", width)
    .attr("height", height)
    .append("g")
    .attr("transform", "translate(" + width / 2 + "," + height / 2 + ")");

// Générateur de couleurs
const color = d3.scaleOrdinal()
    .domain(Object.keys(data))
    .range(d3.schemeCategory10);

// Transformation des données en arcs
const pie = d3.pie()
    .value(d => d.value);

const data_ready = pie(d3.entries(data));

// Création des arcs
svg.selectAll('path')
    .data(data_ready)
    .enter()
    .append('path')
    .attr('d', d3.arc()
        .innerRadius(0)
        .outerRadius(radius)
    )
    .attr('fill', d => color(d.data.key))
    .style("opacity", 0.8);
