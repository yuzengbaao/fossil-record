// The Fossil Record — RustChain Attestation Stratigraphy
// Bounty: #2311 (75 RTC)

const CONFIG = {
    margin: { top: 40, right: 40, bottom: 60, left: 120 },
    width: 1200,
    height: 600
};

// Load data
async function loadData() {
    try {
        const response = await fetch('data/mock-attestations.json');
        return await response.json();
    } catch (error) {
        console.error('Failed to load data:', error);
        return null;
    }
}

// Render stratigraphy
function renderStratigraphy(data) {
    const { margin, width, height } = CONFIG;
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    // Clear previous
    d3.select('#strata-viz').selectAll('*').remove();

    const svg = d3.select('#strata-viz')
        .attr('width', width)
        .attr('height', height);

    const g = svg.append('g')
        .attr('transform', `translate(${margin.left},${margin.top})`);

    // Scales
    const xScale = d3.scaleLinear()
        .domain([0, data.current_epoch])
        .range([0, innerWidth]);

    const yScale = d3.scaleBand()
        .domain(data.architectures.map(d => d.name))
        .range([innerHeight, 0])
        .padding(0.1);

    // Color scale
    const colorScale = d3.scaleOrdinal()
        .domain(data.architectures.map(d => d.name))
        .range(data.architectures.map(d => d.color));

    // Draw strata layers
    data.architectures.forEach(arch => {
        const archData = data.attestations.filter(a => a.arch === arch.name);
        
        // Layer background
        g.append('rect')
            .attr('x', 0)
            .attr('y', yScale(arch.name))
            .attr('width', innerWidth)
            .attr('height', yScale.bandwidth())
            .attr('fill', arch.color)
            .attr('opacity', 0.3);

        // Attestation points
        g.selectAll(`.point-${arch.name}`)
            .data(archData)
            .enter()
            .append('circle')
            .attr('class', `point-${arch.name}`)
            .attr('cx', d => xScale(d.epoch))
            .attr('cy', yScale(arch.name) + yScale.bandwidth() / 2)
            .attr('r', d => Math.sqrt(d.rtc) * 2)
            .attr('fill', arch.color)
            .attr('stroke', '#fff')
            .attr('stroke-width', 1)
            .on('mouseover', function(event, d) {
                showTooltip(event, d, arch);
            })
            .on('mouseout', hideTooltip);
    });

    // X axis
    g.append('g')
        .attr('transform', `translate(0,${innerHeight})`)
        .call(d3.axisBottom(xScale).tickFormat(d => `Epoch ${d}`))
        .selectAll('text')
        .style('fill', '#888');

    // Y axis
    g.append('g')
        .call(d3.axisLeft(yScale))
        .selectAll('text')
        .style('fill', '#e0e0e0')
        .style('font-size', '12px');

    // Milestone lines
    data.milestones.forEach(m => {
        g.append('line')
            .attr('x1', xScale(m.epoch))
            .attr('x2', xScale(m.epoch))
            .attr('y1', 0)
            .attr('y2', innerHeight)
            .attr('stroke', '#fff')
            .attr('stroke-width', 1)
            .attr('stroke-dasharray', '5,5')
            .attr('opacity', 0.5);

        g.append('text')
            .attr('x', xScale(m.epoch))
            .attr('y', -10)
            .attr('text-anchor', 'middle')
            .attr('fill', '#fff')
            .attr('font-size', '10px')
            .text(m.event);
    });

    // Axis labels
    svg.append('text')
        .attr('transform', 'rotate(-90)')
        .attr('y', 20)
        .attr('x', -(height / 2))
        .attr('text-anchor', 'middle')
        .attr('fill', '#888')
        .text('Architecture (oldest at bottom)');

    svg.append('text')
        .attr('x', width / 2)
        .attr('y', height - 10)
        .attr('text-anchor', 'middle')
        .attr('fill', '#888')
        .text('Time →');
}

// Tooltip
function showTooltip(event, d, arch) {
    const tooltip = d3.select('#tooltip');
    
    tooltip.html(`
        <strong>${d.miner}</strong><br/>
        Architecture: ${d.arch}<br/>
        Epoch: ${d.epoch}<br/>
        RTC Earned: ${d.rtc}<br/>
        Fingerprint: ${(d.fingerprint_quality * 100).toFixed(1)}%
    `);
    
    tooltip.style('opacity', 1)
        .style('left', (event.pageX + 10) + 'px')
        .style('top', (event.pageY - 10) + 'px');
}

function hideTooltip() {
    d3.select('#tooltip').style('opacity', 0);
}

// Render legend
function renderLegend(data) {
    const legend = d3.select('#legend');
    
    data.architectures.forEach(arch => {
        const item = legend.append('div')
            .attr('class', 'legend-item');
        
        item.append('div')
            .attr('class', 'legend-color')
            .style('background-color', arch.color);
        
        item.append('span')
            .text(`${arch.name} (${arch.miners} miners)`);
    });
}

// Update stats
function updateStats(data) {
    document.getElementById('total-epochs').textContent = data.current_epoch.toLocaleString();
    document.getElementById('total-miners').textContent = data.attestations.length;
    document.getElementById('total-attestations').textContent = data.attestations.length * 100; // Estimate
    document.getElementById('arch-count').textContent = data.architectures.length;
}

// Initialize
async function init() {
    const data = await loadData();
    if (!data) return;
    
    renderStratigraphy(data);
    renderLegend(data);
    updateStats(data);
    
    console.log('[Fossil Record] Initialized');
}

// Start
init();
