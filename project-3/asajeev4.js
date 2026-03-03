const margin = { top: 20, right: -100, bottom: 20, left: 40 };
const width = 500 - margin.left - margin.right;
const height = 400 - margin.top - margin.bottom;

const svg = d3.select("#scatterplot_div").append("svg")
        .attr("width", width + margin.left + margin.right + 100)
        .attr("height", height + margin.top + margin.bottom);

const svg_box = d3.select("#boxplot_div").append("svg")
        .attr("width", width + margin.left + margin.right + 200)
        .attr("height", height + margin.top + margin.bottom)
        .append("g")
        .attr("transform", "translate(40, 0)");

var old_data;
var scatter_button = 0;
var colorScale;

const csv_location = {
    'penguin': 'penguins_cleaned.csv', 'pokemon': 'Pokemon.csv', 'test1': 'testing/data/Test1.csv', 'test2': 'testing/data/Test2.csv'
};
const quant_options = {};
const categ_options = {};

var x1;
var y1;
var c1; 
var z1;


// CSV Parsing
for (const csv in csv_location) {
    fetch(csv_location[csv])
    .then(response => response.text())
    .then(csvData => {
        const lines = csvData.split('\n');

        const header = lines[0].trim().split(',');
        const quantitative = [];
        const categorical = [];

        for (let i = 1; i < lines.length; i++) {
            const values = lines[i].trim().split(',');
            for (let j = 0; j < values.length; j++) {
                const value = values[j].trim();
                if (!isNaN(parseFloat(value))) {
                    if (!quantitative.includes(header[j])) {
                        quantitative.push(header[j]);
                    }
                } else {
                    if (!categorical.includes(header[j])) {
                        categorical.push(header[j]);
                    }
                }
            }
        }
        quant_options[csv] = quantitative;
        categ_options[csv] = categorical;
        
    })
}


// Button Functions
const dataset = document.getElementById("dataset");
const x_attr = document.getElementById("xAttribute");
const y_attr = document.getElementById("yAttribute");
const color_attr = document.getElementById("colorAttribute");
const box_attr = document.getElementById("boxplotAttribute");

dataset.addEventListener("change", eventUpdate);
x_attr.addEventListener("change", newGraph);
y_attr.addEventListener("change", newGraph);
color_attr.addEventListener("change", newGraph);
box_attr.addEventListener("change", newGraph);

function newGraph() {
    if (scatter_button == 1) {
        svg.selectAll("*").remove();
        svg_box.selectAll("*").style("opacity", 0);
        scatterPlot();
    }
}

// Change dropdown values on dataset change
function eventUpdate() {
    const selectedValue = dataset.value;
    scatter_button = 0;

    svg.selectAll("*").remove();
    svg_box.selectAll("*").style("opacity", 0);
    d3.selectAll("*").interrupt();
    
    x_attr.innerHTML = '';
    y_attr.innerHTML = '';
    color_attr.innerHTML = '';
    box_attr.innerHTML = '';

    quant_options[selectedValue].forEach(option => {
        const optionElement1 = document.createElement("option");
        optionElement1.text = option;
        optionElement1.value = option;
        x_attr.appendChild(optionElement1);

        const optionElement2 = document.createElement("option");
        optionElement2.text = option;
        optionElement2.value = option;
        y_attr.appendChild(optionElement2);
        
        const optionElement3 = document.createElement("option");
        optionElement3.text = option;
        optionElement3.value = option;
        box_attr.appendChild(optionElement3);
    })

    categ_options[selectedValue].forEach(option => {
        const optionElement1 = document.createElement("option");
        optionElement1.text = option;
        optionElement1.value = option;
        color_attr.appendChild(optionElement1);

    old_data = null;
    })}


// ScatterPlot Function
function scatterPlot() {

    scatter_button = 1;
    svg.selectAll("*").remove();
    svg_box.selectAll("*").style("opacity", 0);
    d3.selectAll("*").interrupt()

    x1 = x_attr.value;
    y1 = y_attr.value;
    c1 = color_attr.value;
    z1 = box_attr.value;
    var data1 = []
    fetch(csv_location[dataset.value])
        .then(response => response.text())
        .then(csvData => {
            const lines = csvData.split('\n');

            var td = [];
            const column1Index = lines[0].trim().split(',').indexOf(x1);
            const column2Index = lines[0].trim().split(',').indexOf(y1);
            const column3Index = lines[0].trim().split(',').indexOf(c1);
            const column4Index = lines[0].trim().split(',').indexOf(z1);

            for (let i = 1; i < lines.length; i++) {
                const values = lines[i].trim().split(',');
                
                if (values.length > column1Index && values.length > column2Index && values.length > column3Index) {
                    const x = parseFloat(values[column1Index]);
                    const y = parseFloat(values[column2Index]);
                    const c = values[column3Index];

                    if (!isNaN(x) && !isNaN(y)) {
                        td.push({ x, y, c, i });
                    }
                }
            }
            
            const xScale = d3.scaleLinear()
                .domain([d3.min(td, d => d.x)*0.9, d3.max(td, d => d.x)*1.1])
                .range([margin.left, width - margin.right - 100]);

            const yScale = d3.scaleLinear()
                .domain([d3.min(td, d => d.y)*0.9, d3.max(td, d => d.y)*1.1])
                .range([height - margin.bottom, margin.top]);

            colorScale = d3.scaleOrdinal()
                .domain(td)
                .range(d3.schemeObservable10.concat(d3.schemeObservable10));

            // Axes
            svg.append("g")
                .attr("transform", `translate(0, ${height - margin.bottom})`)
                .call(d3.axisBottom(xScale));

            svg.append("g")
                .attr("transform", `translate(${margin.left}, 0)`)
                .call(d3.axisLeft(yScale));

            svg.append("text")
                .attr("x", 230)
                .attr("y", 375)
                .text("◀" + "─".repeat(2) + "  " + x1.replace(/"/g, '') + "  " + "─".repeat(2) + "▶")
                .style("font-size", 11);
        
            svg.append("text")
                .attr("x", 180)
                .attr("y", 378)
                .attr("transform", "rotate(-90,20,390)")
                .text("◀" + "─".repeat(2) + "  " + y1.replace(/"/g, '') + "  " + "─".repeat(2) + "▶")
                .style("font-size", 11);

            // Scatterplots
            const circle = svg.selectAll("circle")
                .data(td)
                .enter()
                .append("circle")
                .attr("class", "dot")
                .attr("id", (d, i) => `circle-${i}`)
                .attr("cx", d => xScale(d.x))
                .attr("cy", d => yScale(d.y))
                .attr("r", 2)
                .style("fill", d => colorScale(d.c));

            // Legend
            const uniqueC = [...new Set(td.map(item => item.c))];
            uniqueC.forEach((d, i) => {
                svg.append("rect")
                    .attr("x", 520)
                    .attr("y", i * 10 + 10)
                    .attr("width", 20)
                    .attr("height", 5)
                    .style("fill", colorScale(d));
            
                svg.append("text")
                    .attr("x", 545)
                    .attr("y", i * 10 + 15)
                    .text(d.replace(/"/g, ''))
                    .style("font-size", 9);
            });

            // Lasso
            let coords = [];
            const lineGenerator = d3.line();

            const lasso = svg.append("path")
                    .attr("d", lineGenerator(coords))
                    .attr("class", "lasso")
                    .style("stroke", "black")
                    .style("stroke-width", 1)
                    .style("fill-opacity", 0);

            const pointInPolygon = function (point, vs) {
                var x = point[0], y = point[1];
                var inside = false;
                for (var i = 0, j = vs.length - 1; i < vs.length; j = i++) {
                    var xi = vs[i][0],
                        yi = vs[i][1];
                    var xj = vs[j][0],
                        yj = vs[j][1];

                    var intersect =
                        yi > y != yj > y &&
                        x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
                    if (intersect) inside = !inside;
                }
                return inside;
            };

            var onePoint;

            function drawPath() {
                lasso.attr("d", lineGenerator(coords));
            }

            function dragStart() {

                coords = [];
                onePoint = 0;
                svg.selectAll("text.selection").remove();
                circle.attr("opacity", 1);
                circle.attr("fill", "steelblue");
                d3.select("#lasso").remove();
                d3.select("#scatterplot_div")
                    .append("path")
                    .attr("id", "lasso");
            }

            function dragMove(event) {
                onePoint = 1;
                svg.selectAll("path.lasso").attr("opacity", 1);
                let mouseX = event.sourceEvent.offsetX;
                let mouseY = event.sourceEvent.offsetY;
                coords.push([mouseX, mouseY]);
                drawPath();
            }

            old_data = null;

            // Lasso Selection
            function dragEnd() {
                if(onePoint != 0) {
                    let selectedDots = [];
                    let lassoDots = [];
                    circle.each((d, i) => {
                        let point = [
                            xScale(d.x),
                            yScale(d.y),
                        ];
                        if (pointInPolygon(point, coords)) {
                            selectedDots.push(d.i);
                            lassoDots.push(i);
                        }
                    });

                    circle.attr("opacity", 0.2);
                    lassoDots.forEach(index => {
                        svg.select(`#circle-${index}`).attr("opacity", 1);
                    });

                    td2 = []
                    for (const i of selectedDots) {
                        const values = lines[i].trim().split(',');
                        
                        if (values.length > column4Index) {
                            const z = parseFloat(values[column4Index]);
                            const c = (values[column3Index]);
        
                            if (!isNaN(z)) {
                                td2.push({c,z});
                            }
                        }
                    }
                    const groupedData = {};

                    td2.forEach(entry => {
                        const { c, z } = entry;
                        
                        if (!groupedData[c]) {
                            groupedData[c] = [];
                        }
                        
                        groupedData[c].push(z);
                    });

                    const convertedData = Object.entries(groupedData).map(([c, z]) => ({ c, z }));

                    const uniqueValues = [];

                    circle.each(function(d) {
                        const cValue = d.c;
                        if (!uniqueValues.includes(cValue)) {
                        uniqueValues.push(cValue);
                        }
                    });
                    
                    uniqueValues.forEach(value => {
                        const found = convertedData.some(item => item.c === value);
                        if (!found) {
                            convertedData.push({ c: value, z: [] });
                        }
                    });

                    const sortedData = convertedData.slice().sort((a, b) => {
                        return a.c.localeCompare(b.c);
                    })
                    box_plot(sortedData);
                }
                else {
                    svg.selectAll("path.lasso").attr("opacity", 0);
                }
            }

            const drag = d3
                .drag()
                .on("start", dragStart)
                .on("drag", dragMove)
                .on("end", dragEnd);

            d3.select("#scatterplot_div").call(drag);
                });
}


// BoxPlot Function
function box_plot(groupedData) {

    svg_box.selectAll("g.x-axis").remove();
    svg_box.selectAll("g.y-axis").remove();
    svg_box.selectAll("circle").remove();

    svg_box.selectAll("text").remove();
    svg.append("text")
        .attr("class","selection")
        .attr("x", 220)
        .attr("y", margin.top)
        .text("Selected points = " + groupedData.reduce((acc, current) => acc + current.z.length, 0))
        .style("font-size", 14);

    const xScale = d3.scaleBand()
        .domain(groupedData.map(d => d.c))
        .range([20, width])
        .padding(0.1);
    
    const yScale = d3.scaleLinear()
        .domain([d3.min(groupedData, d => d3.min(d.z))*0.9, d3.max(groupedData, d => d3.max(d.z))])
        .range([height, margin.bottom]);


    groupedData.forEach((d, i) => {
        
    if (d.z != null && d.z.length > 0) {
        d.z.sort(d3.ascending);
        const q1 = d3.quantile(d.z, 0.25);
        const median = d3.quantile(d.z, 0.5);
        const q3 = d3.quantile(d.z, 0.75);
        const iqr = q3 - q1;
        const min = d3.min(d.z);
        const max = d3.max(d.z);
        const mean = d3.mean(d.z);

    svg_box.transition().delay(100);
    if (old_data != null) {

        const boxWidth = Math.min(xScale.bandwidth()*0.5, 20);

        // Existing non-empty box to new non-empty box --> Transition
        if(old_data[i].z.length > 0) {
            svg_box.selectAll("circle.point" + d.c.replace(/"/g, ''))
                .data(d.z)
                .enter()
                .append("circle")
                .attr("class", "point"+d.c.replace(/"/g, ''))
                .attr("cy", z => yScale(z))
                .attr("cx", z => xScale(d.c) + (xScale.bandwidth() - boxWidth) / 2 + Math.random()*boxWidth)
                .attr("r", 1.5)
                .style("fill", colorScale(d.c))
                .style("stroke", "black")
                .style("stroke-width", 0.1)
                .style("opacity", 0)
                .transition()
                .delay(i*150)
                .duration(500)
                .style("opacity", 1);
            svg_box.selectAll("line.max-point"+d.c.replace(/"/g, ''))
                .transition()
                .delay(i*150)
                .duration(500)
                .style("opacity", 0)
                .transition()
                .delay(500)
                .duration(500)
                .attr("y1", yScale(max))
                .attr("y2", yScale(max));
            svg_box.selectAll("line.min-point"+d.c.replace(/"/g, ''))
                .transition()
                .delay(i*150)
                .duration(500)
                .style("opacity", 0)
                .transition()
                .delay(500)
                .duration(500)
                .attr("y1", yScale(min))
                .attr("y2", yScale(min));
            svg_box.selectAll("line.max-min-line"+d.c.replace(/"/g, ''))
                .transition()
                .delay(i*150 + 500)
                .duration(500)
                .attr("x1", xScale(d.c) + xScale.bandwidth() / 2)
                .attr("y1", yScale(min))
                .attr("x2", xScale(d.c) + xScale.bandwidth() / 2)
                .attr("y2", yScale(max))
                .style("opacity", 1);
            svg_box.selectAll("rect.box"+d.c.replace(/"/g, ''))
                .transition()
                .delay(i*150 + 1000)
                .duration(500)
                .attr("x", xScale(d.c) + (xScale.bandwidth() - boxWidth) / 2)
                .attr("y", yScale(q3))
                .attr("height", yScale(q1) - yScale(q3))
                .style("opacity", 1)
            svg_box.selectAll("line.median"+d.c.replace(/"/g, ''))
                .transition()
                .delay(i*150 + 1000)
                .duration(500)
                .attr("x1", xScale(d.c) + (xScale.bandwidth() - boxWidth) / 2)
                .attr("y1", yScale(median))
                .attr("x2", xScale(d.c) + (xScale.bandwidth() - boxWidth) / 2 + boxWidth)
                .attr("y2", yScale(median))
                .style("opacity", 1);
            svg_box.selectAll("line.max-point"+d.c.replace(/"/g, ''))
                .transition()
                .delay(i*150 + 1500)
                .duration(500)
                .style("opacity", 1);
            svg_box.selectAll("line.min-point"+d.c.replace(/"/g, ''))
                .transition()
                .delay(i*150 + 1500)
                .duration(500)
                .style("opacity", 1);

        }

        // Existing empty box to new non-empty box --> Grow
        else {
            svg_box.selectAll("circle.point" + d.c.replace(/"/g, ''))
                .data(d.z)
                .enter()
                .append("circle")
                .attr("class", "point"+d.c.replace(/"/g, ''))
                .attr("cy", z => yScale(z))
                .attr("cx", z => xScale(d.c) + (xScale.bandwidth() - boxWidth) / 2 + Math.random()*boxWidth)
                .attr("r", 1.5)
                .style("fill", colorScale(d.c))
                .style("stroke", "black")
                .style("stroke-width", 0.1)
                .style("opacity", 0)
                .transition()
                .delay(i*150)
                .duration(500)
                .style("opacity", 1)
            svg_box.selectAll("line.max-min-line"+d.c.replace(/"/g, ''))
                .transition()
                .delay(i*150 + 500)
                .duration(500)
                .attr("x1", xScale(d.c) + xScale.bandwidth() / 2)
                .attr("y1", yScale(min))
                .attr("x2", xScale(d.c) + xScale.bandwidth() / 2)
                .attr("y2", yScale(max))
                .style("opacity", 1);
            svg_box.selectAll("rect.box"+d.c.replace(/"/g, ''))
                .attr("width", 0)
                .attr("height", 0)
                .attr("x", xScale(d.c) + (xScale.bandwidth() - boxWidth) / 2)
                .attr("y", yScale(q3))
                .style("fill", colorScale(d.c))
                .transition()
                .delay(i*150)
                .duration(500)
                .style("opacity", 1)
                .attr("width", boxWidth)
                .attr("height", yScale(q1) - yScale(q3));
            svg_box.selectAll("line.median"+d.c.replace(/"/g, ''))
                .transition()
                .delay(i*150 + 500)
                .duration(500)
                .attr("x1", xScale(d.c) + (xScale.bandwidth() - boxWidth) / 2)
                .attr("y1", yScale(median))
                .attr("x2", xScale(d.c) + (xScale.bandwidth() - boxWidth) / 2 + boxWidth)
                .attr("y2", yScale(median))
                .style("opacity", 1);
            svg_box.selectAll("line.max-point"+d.c.replace(/"/g, ''))
                .attr("y1", yScale(max))
                .attr("y2", yScale(max))
                .transition()
                .delay(i*150 + 500)
                .duration(500)
                .style("opacity", 1);
            svg_box.selectAll("line.min-point"+d.c.replace(/"/g, ''))
                .attr("y1", yScale(min))
                .attr("y2", yScale(min))
                .transition()
                .delay(i*150 + 500)
                .duration(500)
                .style("opacity", 1);

        }
    }
    // New non-empty box --> Grow
    else {
        const boxWidth = Math.min(xScale.bandwidth()*0.5, 20);
        svg_box.append("rect")
            .attr("class", "box"+d.c.replace(/"/g, ''))
            .attr("x", xScale(d.c) + (xScale.bandwidth() - boxWidth) / 2)
            .attr("y", yScale(q3))
            .attr("width", 0)
            .attr("height", 0)
            .style("fill", "lightgray")
            .style("stroke", "black")
            .style("fill", colorScale(d.c))
            .style("opacity", 0)
            .transition()
            .attr("width", boxWidth)
            .attr("height", yScale(q1) - yScale(q3))
            .delay(i*150 + 500)
            .duration(500)
            .style("opacity", 1);

        svg_box.selectAll("circle.point" + d.c.replace(/"/g, ''))
            .data(d.z)
            .enter()
            .append("circle")
            .attr("class", "point"+d.c.replace(/"/g, ''))
            .attr("cy", z => yScale(z))
            .attr("cx", z => xScale(d.c) + (xScale.bandwidth() - boxWidth) / 2 + Math.random()*boxWidth)
            .attr("r", 1.5)
            .style("fill", colorScale(d.c))
            .style("stroke", "black")
            .style("stroke-width", 0.1)
            .style("opacity", 0)
            .transition()
            .delay(i*150)
            .duration(500)
            .style("opacity", 1);
        
        svg_box.append("line")
            .attr("class", "median"+d.c.replace(/"/g, ''))
            .attr("x1", xScale(d.c) + (xScale.bandwidth() - boxWidth) / 2)
            .attr("y1", yScale(median))
            .attr("x2", xScale(d.c) + (xScale.bandwidth() - boxWidth) / 2 + boxWidth)
            .attr("y2", yScale(median))
            .style("stroke", "black")
            .style("opacity", 0)
            .transition()
            .delay(i*150 + 1000)
            .duration(500)
            .style("opacity", 1);

        svg_box.append("line")
            .attr("class", "max-min-line"+d.c.replace(/"/g, ''))
            .attr("x1", xScale(d.c) + xScale.bandwidth() / 2)
            .attr("y1", yScale(min))
            .attr("x2", xScale(d.c) + xScale.bandwidth() / 2)
            .attr("y2", yScale(max))
            .style("stroke", "black")
            .style("opacity", 0)
            .transition()
            .delay(i*150 + 1000)
            .duration(500)
            .style("opacity", 1);
            
        svg_box.append("line")
            .attr("class", "max-point"+d.c.replace(/"/g, ''))
            .attr("x1", xScale(d.c) + (xScale.bandwidth() - boxWidth) / 2)
            .attr("y1", yScale(max))
            .attr("x2", xScale(d.c) + (xScale.bandwidth() - boxWidth) / 2 + boxWidth)
            .attr("y2", yScale(max))
            .style("stroke", "black")
            .style("opacity", 0)
            .transition()
            .delay(i*150 + 1000)
            .duration(500)
            .style("opacity", 1);

        svg_box.append("line")
            .attr("class", "min-point"+d.c.replace(/"/g, ''))
            .attr("x1", xScale(d.c) + (xScale.bandwidth() - boxWidth) / 2)
            .attr("y1", yScale(min))
            .attr("x2", xScale(d.c) + (xScale.bandwidth() - boxWidth) / 2 + boxWidth)
            .attr("y2", yScale(min))
            .style("stroke", "black")
            .style("opacity", 0)
            .transition()
            .delay(i*150 + 1000)
            .duration(500)
            .style("opacity", 1);
        }}  
    else {

        // Existing box to new empty box --> Shrink
        if (old_data != null) {
            svg_box.selectAll("line.max-point"+d.c.replace(/"/g, ''))
                .transition()
                .delay(i*150 + 500)
                .duration(500)
                .style("opacity", 0);         
            svg_box.selectAll("line.min-point"+d.c.replace(/"/g, ''))
                .transition()
                .delay(i*150 + 500)
                .duration(500)
                .style("opacity", 0); 
            svg_box.selectAll("line.max-min-line"+d.c.replace(/"/g, ''))
                .transition()
                .delay(i*150 + 500)
                .duration(500)
                .style("opacity", 0); 
            svg_box.selectAll("rect.box"+d.c.replace(/"/g, ''))
                .transition()
                .delay(i*150 + 2000)
                .duration(500)
                .attr("width", 0)
                .attr("height", 0); 
            svg_box.selectAll("line.median"+d.c.replace(/"/g, ''))
                .transition()
                .delay(i*150 + 1000)
                .duration(500)
                .style("opacity", 0); 
            svg_box.selectAll("line.max-point"+d.c.replace(/"/g, ''))
                .transition()
                .delay(i*150 + 1500)
                .duration(500)
                .style("opacity", 0); 
            svg_box.selectAll("line.min-point"+d.c.replace(/"/g, ''))
                .transition()
                .delay(i*150 + 1500)
                .duration(500)
                .style("opacity", 0); 
        }

        // New empty box
        else {
            const boxWidth = Math.min(xScale.bandwidth()*0.5, 20);
            svg_box.append("rect")
                .attr("class", "box"+d.c.replace(/"/g, ''))
                .attr("x", xScale(d.c) + (xScale.bandwidth() - boxWidth) / 2)
                .attr("y", yScale(0))
                .attr("width", boxWidth)
                .attr("height", yScale(0))
                .style("fill", "lightgray")
                .style("stroke", "black")
                .style("opacity", 0);
                
            svg_box.append("line")
                .attr("class", "median"+d.c.replace(/"/g, ''))
                .attr("x1", xScale(d.c) + (xScale.bandwidth() - boxWidth) / 2)
                .attr("y1", yScale(0.5 * (yScale.domain()[0] + yScale.domain()[1])))
                .attr("x2", xScale(d.c) + (xScale.bandwidth() - boxWidth) / 2 + boxWidth)
                .attr("y2", yScale(0.5 * (yScale.domain()[0] + yScale.domain()[1])))
                .style("stroke", "black")
                .style("opacity", 0);
                
            svg_box.append("line")
                .attr("class", "max-min-line"+d.c.replace(/"/g, ''))
                .attr("x1", xScale(d.c) + xScale.bandwidth() / 2)
                .attr("y1", yScale(0.5 * (yScale.domain()[0] + yScale.domain()[1])))
                .attr("x2", xScale(d.c) + xScale.bandwidth() / 2)
                .attr("y2", yScale(0.5 * (yScale.domain()[0] + yScale.domain()[1])))
                .style("stroke", "black")
                .style("opacity", 0);
                
            svg_box.append("line")
                .attr("class", "max-point"+d.c.replace(/"/g, ''))
                .attr("x1", xScale(d.c) + (xScale.bandwidth() - boxWidth) / 2)
                .attr("y1", yScale(0))
                .attr("x2", xScale(d.c) + (xScale.bandwidth() - boxWidth) / 2 + boxWidth)
                .attr("y2", yScale(0))
                .style("stroke", "black")
                .style("opacity", 0);
                
            svg_box.append("line")
                .attr("class", "min-point"+d.c.replace(/"/g, ''))
                .attr("x1", xScale(d.c) + (xScale.bandwidth() - boxWidth) / 2)
                .attr("y1", yScale(0))
                .attr("x2", xScale(d.c) + (xScale.bandwidth() - boxWidth) / 2 + boxWidth)
                .attr("y2", yScale(0))
                .style("stroke", "black")
                .style("opacity", 0);
        }
    }});
    
    // Axes
    svg_box.append("g")
        .attr("class", "x-axis")
        .attr("transform", "translate(0," + height + ")")
        .call(d3.axisBottom(xScale)
            .tickFormat(function(d) {
                return d.replace(/"/g, '');
        }));
        
    svg_box.append("g")
        .attr("class", "y-axis")
        .attr("transform", "translate(20, 0)")
        .call(d3.axisLeft(yScale));

    svg_box.append("text")
        .attr("x", 220)
        .attr("y", 390)
        .text("◀" + "─".repeat(2) + "  " + c1.replace(/"/g, '') + "  " + "─".repeat(2) + "▶")
        .style("font-size", 11);

    svg_box.append("text")
        .attr("x", 150)
        .attr("y", 360)
        .attr("transform", "rotate(-90,20,390)")
        .text("◀" + "─".repeat(2) + "  " + z1.replace(/"/g, '') + "  " + "─".repeat(2) + "▶")
        .style("font-size", 11);

    old_data = groupedData;
}
