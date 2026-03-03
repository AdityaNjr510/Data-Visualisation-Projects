// Hint: This is a great place to declare your global variables

var margin = 60

const svg = d3.select('#myDataVis')
    .append('svg')
    .attr('width', 1000)
    .attr('height', 600);

var female_data
var male_data

// This function is called once the HTML page is fully loaded by the browser
document.addEventListener('DOMContentLoaded', function () {
   // Hint: create or set your svg element inside this function
    
   // This will load your CSV files and store them into two arrays.
   Promise.all([d3.csv('data/females_data.csv'),d3.csv('data/males_data.csv')])
        .then(function (values) {
            console.log('Loaded the females_data.csv and males_data.csv');
            female_data = values[0];
            male_data = values[1];

            // Hint: This is a good spot for the data wrangling
            female_data.forEach(function(d){
                    d.Year = new Date(d.Year, 0);
            });
            male_data.forEach(function(d){
                    d.Year = new Date(d.Year, 0);
            });    
            
            
            drawLollipopChart({value:"Argentina"});
        });
});

// Use this function to draw the lollipop chart.
function drawLollipopChart(object) {
    svg.selectAll("*").remove();
    var country = object.value;

    // Maximum Value
    var max = 0;  
    female_data.forEach(function(d){
        if(d[country] > max){
            max = d[country];
        }
    });
    male_data.forEach(function(d){
        if(d[country] > max){
            max = d[country];
        }
    });

    const x = d3.scaleTime()
                        .domain([new Date(1990, 0), new Date(2023, 0)])
                        .range([margin, 1000 - margin])

                       /* const x = d3.scaleBand()
                        .domain(d3.range(female_data.length))
                        .range([margin, 1000 - margin])*/

                    
    const y = d3.scaleLinear()
                .domain([0, max])
                .range([600 - margin, margin])

    // Lollipops
    svg.append("g")
        .attr("fill", '#fc1695')
        .selectAll("rect")
        .data(female_data)
        .join("rect")
            .attr("x", d => x(d.Year)-5)
            .attr("y", d => y(d[country]))
            .attr("height", d => y(0) - y(d[country]))
            .attr("width", 2)



    svg.append("g")
        .attr("fill", '#fc1695')
        .selectAll("circle")
        .data(female_data)
        .join("circle")
            .attr("cx", d => x(d.Year)-4)
            .attr("cy", d => y(d[country]))
            .attr("r", 5);

    svg.append("g")
    .attr("fill", '#268e8e')
    .selectAll("rect")
    .data(male_data)
    .join("rect")
        .attr("x", d => x(d.Year)+5)
        .attr("y", d => y(d[country]))
        .attr("height", d => y(0) - y(d[country]))
        .attr("width", 2)
    
    svg.append("g")
        .attr("fill", '#268e8e')
        .selectAll("circle")
        .data(male_data)
        .join("circle")
            .attr("cx", d => x(d.Year)+6)
            .attr("cy", d => y(d[country]))
            .attr("r", 5);

    // Axes
    function xAxis(g) {
        g.attr("transform", `translate(0,${600 - margin})`)
            .call(d3.axisBottom(x).ticks(5))
        }

    function yAxis(g) {
        g.attr("transform", `translate(${margin}, 0)`)
            .call(d3.axisLeft(y).ticks(null, female_data.format))
        }
          
    svg.append("g").call(xAxis);
    svg.append("g").call(yAxis);

    svg.append("text")
        .attr("x", 450)
        .attr("y", 580)
        .text("Year");

    svg.append("text")
        .attr("x", 20)
        .attr("y", 390)
        .attr("transform", "rotate(-90,20,390)")
        .text("Employment Rate");

    // Legends    
    svg.append("g")
    .attr("fill", '#268e8e')
    .selectAll("rect")
    .data(male_data)
    .join("rect")
        .attr("x", 750)
        .attr("y", 30)
        .attr("width", 20)
        .attr("height", 20)

    svg.append("text")
        .attr("x", 750 + 30)
        .attr("y", 30 + 15)
        .attr("fill", '#268e8e')
        .text("Male Employment Rate");

    svg.append("g")
    .attr("fill", '#fc1695')
    .selectAll("rect")
    .data(female_data)
    .join("rect")
        .attr("x", 750)
        .attr("y", 55)
        .attr("width", 20)
        .attr("height", 20)

    svg.append("text")
        .attr("x", 750 + 30)
        .attr("y", 55 + 15)
        .attr("fill", '#fc1695')
        .text("Female Employment Rate");
    
    /*// Add one dot in the legend for each name.
    SVG.selectAll("mylabels")
        .data(keys)
        .enter()
        .append("text")
        .attr("x", 100 + size*1.2)
        .attr("y", function(d,i){ return 100 + i*(size+5) + (size/2)}) // 100 is where the first dot appears. 25 is the distance between dots
        .style("fill", function(d){ return color(d)})
        .text(function(d){ return d})
        .attr("text-anchor", "left")
        .style("alignment-baseline", "middle")*/
        
    svg.node()
    console.log('trace:drawLolliPopChart()');
}


