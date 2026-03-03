const margin = { top: 20, right: -100, bottom: 20, left: 40 };
const width = 500 - margin.left - margin.right;
const height = 400 - margin.top - margin.bottom;

const graph1_svg = d3.select("#graph1_div").append("svg")
        .attr("width", width + margin.left + margin.right + 100)
        .attr("height", height + margin.top + margin.bottom);

const graph2_svg = d3.select("#graph2_div").append("svg")
        .attr("width", width + margin.left + margin.right + 150)
        .attr("height", height + margin.top + margin.bottom);

const csv_location = 'data/StudentsPerformance.csv';

document.addEventListener('DOMContentLoaded', init);

function init() {
    scatterPlot();
}


// ScatterPlot Function
function scatterPlot() {

    var data = [];

    fetch(csv_location)
        .then(response => response.text())
        .then(csvData => {
            const lines = csvData.split('\n');

            for (let i = 1; i < lines.length; i++) {
                const values = lines[i].trim().split(',');
                const gender = values[0].replace(/"/g, '');
                const race = values[1].replace(/"/g, '');
                const ploe = values[2].replace(/"/g, '');
                const lunch = values[3].replace(/"/g, '');
                const tpc = values[4].replace(/"/g, '');
                const score = (parseFloat(values[5].replace(/"/g, '')) + parseFloat(values[6].replace(/"/g, '')) + parseFloat(values[7].replace(/"/g, ''))) / 3;
                var adv;

                if (gender == "female" && (race == "group C" || race == "group D") && (ploe == "master's degree" || ploe == "bachelor's degree" || ploe == "associate's degree") && lunch == "standard") {
                    adv = "pos";
                } else if (gender == "male" && (race == "group A" || race == "group B") && (ploe == "some college" || ploe == "high school") && lunch == "free/reduced") {
                    adv = "neg";
                } else adv = "neu";

                data.push({ gender, race, ploe, lunch, tpc, score, adv, i });
            }
            
        const xScale = d3.scaleBand()
            .domain(data.map(d => d.tpc))
            .range([20, width])
            .padding(0.1);

        const yScale = d3.scaleLinear()
            .domain([0, d3.max(data, d => d.score)])
            .range([height, margin.bottom]);
        

        // Axes
        graph1_svg.append("g")
            .attr("transform", `translate(0, ${height - margin.bottom})`)
            .call(d3.axisBottom(xScale));

        graph1_svg.append("g")
            .attr("transform", `translate(${margin.left}, 0)`)
            .call(d3.axisLeft(yScale));

        graph1_svg.append("text")
            .attr("x", 200)
            .attr("y", 375)
            .text("◀" + "─".repeat(2) + " Level of Preparation " + "─".repeat(2) + "▶")
            .style("font-size", 11);
    
        graph1_svg.append("text")
            .attr("x", 150)
            .attr("y", 378)
            .attr("transform", "rotate(-90,20,390)")
            .text("◀" + "─".repeat(2) + " Average Score " + "─".repeat(2) + "▶")
            .style("font-size", 11);

        const posData = data.filter(d => d.adv === "pos");
        const negData = data.filter(d => d.adv === "neg");
        const neuData = data.filter(d => d.adv === "neu");

        // Scatterplots
        graph1_svg.selectAll(".dot-neu")
            .data(neuData)
            .enter()
            .append("circle")
            .attr("class", "dot dot-neu")
            .attr("cx", d => xScale(d.tpc) + 50 + Math.random()*130)
            .attr("cy", d => yScale(d.score))
            .attr("r", 2)
            .style("fill", "lightblue");

        graph1_svg.selectAll(".dot-pos")
            .data(posData)
            .enter()
            .append("circle")
            .attr("class", "dot dot-pos")
            .attr("cx", d => xScale(d.tpc) + 50 + Math.random()*130)
            .attr("cy", d => yScale(d.score))
            .attr("r", 4)
            .style("fill", "#74C365")
            .style("stroke", "black")
            .style("stroke-width", 0.7);

        graph1_svg.selectAll(".dot-neg")
            .data(negData)
            .enter()
            .append("circle")
            .attr("class", "dot dot-pos")
            .attr("cx", d => xScale(d.tpc) + 50 + Math.random()*130)
            .attr("cy", d => yScale(d.score))
            .attr("r", 4)
            .style("fill", "#FC7676")
            .style("stroke", "black")
            .style("stroke-width", 0.7);

        advScale = d3.scaleOrdinal()
            .domain(["neu", "pos", "neg"])
            .range([["lightblue","Neutral Demographics"], ["#74C365","Strong Demographics"], ["#FC7676","Weak Demographics"]]);

        // Legend
        const uniqueAdv = ["pos", "neg", "neu"];
        uniqueAdv.forEach((d, i) => {
            graph1_svg.append("rect")
                .attr("x", 475)
                .attr("y", i * 10 + 275)
                .attr("width", 20)
                .attr("height", 5)
                .style("fill", advScale(d)[0]);
        
            graph1_svg.append("text")
                .attr("x", 500)
                .attr("y", i * 10 + 280)
                .text(advScale(d)[1])
                .style("font-size", 9);
        });
        
        var dimensions = [
            "gender", "race", "lunch", "ploe", "tpc"
        ];
        
        // Scales
        var yScaleParallel = {};
        for (var i in dimensions) {
            var name = dimensions[i];
            yScaleParallel[name] = d3.scalePoint()
                                    .domain(data.map(d => d[name]))
                                    .range([height, margin.bottom])
                                    .padding(0.2);
        }

        var x = d3.scalePoint()
          .domain(dimensions)
          .range([30, width])
          .padding(0.1);

        // Draw each line
        function path(d) {
            return d3.line()(dimensions.map(function(p) { 
                var result = [x(p), yScaleParallel[p](d[p]) + (Math.random() - 0.5) * 40];
                return result;
            }));
        }

        var scoreScale = d3.scaleThreshold()
            .domain([62, 74])
            .range([["#FC7676", "Bad"], ["yellow", "Average"], ["#74C365", "Good"]]);

        // Drawing lines
        graph2_svg.selectAll("myPath")
            .data(data)
            .enter()
            .append("path")
            .attr("d",  path)
            .style("fill", "none")
            .style("stroke", d => scoreScale(d.score)[0])
            .style("stroke-width", "2px")
            .style("opacity", 0.3);

        // Axes
        dimensions.forEach(dimension => {
            graph2_svg.append("g")
            .attr("transform", `translate(${x(dimension)},0)`)
            .each(function(d) { d3.select(this).call(d3.axisLeft().scale(yScaleParallel[dimension])); })
    });

        labels = {gender: 'Gender', race: 'Race', lunch: 'Lunch', ploe: 'Parental Education', tpc: 'Preparation'}

        dimensions.forEach(dimension => {
            var xPos = x(dimension) + x.bandwidth() / 2;
            graph2_svg.append("text")
                .attr("x", dimension == "ploe" ? xPos - 40 : xPos - 10)
                .attr("y", height + 20)
                .text(labels[dimension])
                .style("font-size", 10);
});

        // Legend
        graph2_svg.append("text")
                .attr("x", 565)
                .attr("y", 215)
                .text("Scores")
                .style("font-size", 11)
                .style("font-weight", "bold");

        const uniqueScore = [20, 70, 90];
        uniqueScore.forEach((d, i) => {
            graph2_svg.append("rect")
                .attr("x", 565)
                .attr("y", i * 10 + 225)
                .attr("width", 20)
                .attr("height", 5)
                .style("fill", scoreScale(d)[0]);

            graph2_svg.append("text")
                .attr("x", 590)
                .attr("y", i * 10 + 230)
                .text(scoreScale(d)[1])
                .style("font-size", 9);
        });
    });
}