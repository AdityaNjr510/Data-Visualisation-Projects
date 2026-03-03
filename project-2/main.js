consonants = ['b','c','d','f','g','h','j','k','l','m','n','p','q','r','s','t','v','w','x','z']
vowels = ['a','e','i','o','u','y']
punctuations = ['.',',','!','?',':',';']

// dimensions and margins
const margin = {top: 10, right: 10, bottom: 10, left: 10},
  width = 580 - margin.left - margin.right,
  height = 400 - margin.top - margin.bottom;


// svg objects and tooltips for treemap and sankey chart
const svg = d3.select("#treemap_div")
.append("svg")
  .attr("width", width + margin.left + margin.right)
  .attr("height", height + margin.top + margin.bottom)
.append("g")
  .attr("transform",
        `translate(${margin.left}, ${margin.top})`);

const tooltip = d3.select("#treemap_div")  
    .append("div")
    .style("visibility", "hidden")
    .attr('width', "10px")
    .attr('height', "50px")
    .style("position", "absolute")
    .style("pointer-events", "none")
    .style("background-color", "white")
    .style("border", "solid")
    .style("border-width", "2px")
    .style("border-radius", "5px")
    .style("padding", "5px")  

const svg_sankey = d3.select("#linechart_div")
.append("svg")
  .attr("width", width + margin.left + margin.right)
  .attr("height", height + margin.top + margin.bottom)
.append("g")
  .attr("transform",
        `translate(${margin.left}, ${margin.top})`);

const tooltip_sankey = d3.select("#linechart_div")  
    .append("div")
    .style("visibility", "hidden")
    .attr('width', "10px")
    .attr('height', "50px")
    .style("position", "absolute")
    .style("pointer-events", "none")
    .style("background-color", "white")
    .style("border", "solid")
    .style("border-width", "2px")
    .style("border-radius", "5px")
    .style("padding", "5px")  

// TREEMAP
function treeMap(id) {

    var json_val = JSON.parse('{"children":[{"name":"consonants","children":[{"name":"b","value":0},{"name":"c","value":0},{"name":"d","value":0},{"name":"f","value":0},{"name":"g","value":0},{"name":"h","value":0},{"name":"j","value":0},{"name":"k","value":0},{"name":"l","value":0},{"name":"m","value":0},{"name":"n","value":0},{"name":"p","value":0},{"name":"q","value":0},{"name":"r","value":0},{"name":"s","value":0},{"name":"t","value":0},{"name":"v","value":0},{"name":"w","value":0},{"name":"x","value":0},{"name":"z","value":0}]},{"name":"vowels","children":[{"name":"a","value":0},{"name":"e","value":0},{"name":"i","value":0},{"name":"o","value":0},{"name":"u","value":0}]},{"name":"punctuations","children":[{"name":".","value":0},{"name":",","value":0},{"name":"!","value":0},{"name":"?","value":0},{"name":":","value":0},{"name":";","value":0}]}]}')
    var value = document.getElementById(id).value;

    // count values
    for (i in value) {
        const ch = value[i].toLowerCase();
        if (consonants.includes(ch)) {
            json_val.children[0].children[consonants.indexOf(ch)].value += 1
        }
        else if (vowels.includes(ch)) {
            json_val.children[1].children[vowels.indexOf(ch)].value += 1
        }
        else if (punctuations.includes(ch)) {
            json_val.children[2].children[punctuations.indexOf(ch)].value += 1
        }
    }

    // treemap
    const root = d3.hierarchy(json_val).sum(function(d){ return d.value}) // Here the size of each leave is given in the 'value' field in input data
    d3.treemap()
    .size([width, height])
    .paddingInner(5)
    (root)

    // color scale
    const color = d3.scaleOrdinal()
    .domain(["consonants", "vowels", "punctuations"])
    .range([ "#f2ef88", "#5bc2a5", "#ce96eb"])


    // add rectangles
    svg
    .selectAll("rect")
    .data(root.leaves())
    .join("rect")
        .attr('x', function (d) { return d.x0; })
        .attr('y', function (d) { return d.y0; })
        .attr('width', function (d) { return d.x1 - d.x0; })
        .attr('height', function (d) { return d.y1 - d.y0; })
        .style("stroke", "black")
        .style("stroke-width", 1)
        .style("fill", function(d){ return color(d.parent.data.name)} )
        .on('mouseover', function (d) { 
            tooltip.style('visibility', 'visible')
            tooltip.html('Character : '+d.srcElement.__data__.data.name+'<br>Count : '+d.srcElement.__data__.data.value)
            var current_data = d.srcElement.__data__.data.name.replace('-','').replace('+','')
            svg.selectAll("rect").filter(function(d) { return d.data.name === current_data; }).style("stroke-width", 3)
            var current_data_svg = d.srcElement.__data__.data.name
            svg_sankey.selectAll(".node").filter(function(d) { return d.name === current_data_svg+'-'; }).each(function(d){var node = d3.select(this);var rectangles = node.selectAll("rect");rectangles.style("stroke-width", 3);})
            svg_sankey.selectAll(".node").filter(function(d) { return d.name === current_data_svg; }).each(function(d){var node = d3.select(this);var rectangles = node.selectAll("rect");rectangles.style("stroke-width", 3);})
            svg_sankey.selectAll(".node").filter(function(d) { return d.name === current_data_svg+'+'; }).each(function(d){var node = d3.select(this);var rectangles = node.selectAll("rect");rectangles.style("stroke-width", 3);})
        })
        .on('mousemove', function (d) { 
            tooltip.style("left", d.x + "px")
            tooltip.style("top", d.y + "px")})
        .on('mouseleave', function (d) { 
            tooltip.style('visibility', 'hidden')
            var current_data = d.srcElement.__data__.data.name.replace('-','').replace('+','')
            svg.selectAll("rect").filter(function(d) { return d.data.name === current_data; }).style("stroke-width", 1)
            var current_data_svg = d.srcElement.__data__.data.name
            svg_sankey.selectAll(".node").filter(function(d) { return d.name === current_data_svg+'-'; }).each(function(d){var node = d3.select(this);var rectangles = node.selectAll("rect");rectangles.style("stroke-width", 1);})
            svg_sankey.selectAll(".node").filter(function(d) { return d.name === current_data_svg; }).each(function(d){var node = d3.select(this);var rectangles = node.selectAll("rect");rectangles.style("stroke-width", 1);})
            svg_sankey.selectAll(".node").filter(function(d) { return d.name === current_data_svg+'+'; }).each(function(d){var node = d3.select(this);var rectangles = node.selectAll("rect");rectangles.style("stroke-width", 1);})
        })
        .on('click', function (d) { 
            sankey(id, d.srcElement.__data__.data.name)
            var current_data_svg = d.srcElement.__data__.data.name
            svg_sankey.selectAll(".node").filter(function(d) { return d.name === current_data_svg; }).each(function(d){var node = d3.select(this);var rectangles = node.selectAll("rect");rectangles.style("stroke-width", 3);})
            
        })
    

}


// SANKEY CHART
function sankey(id, char) {
    svg_sankey.selectAll("*").remove();

    var value = document.getElementById(id).value;
    document.getElementById('flow_label').textContent='Character flow for '+char;
    const sankey_map = Object.create(null)
    sankey_map[char] = Object.create(null)

    var text = '['

    var pred = [];
    var succ = [];
    for(var i=1; i<value.length; i++) { 
        if (value[i] == char) {
            var z = 1
            while (!(consonants.includes(value[i-z].toLowerCase())||vowels.includes(value[i-z].toLowerCase())||punctuations.includes(value[i-z].toLowerCase()))) z++
            try {
                sankey_map[value[i-z].toLowerCase()+'-'][char] = (sankey_map[value[i-z].toLowerCase()+'-'][char] || 0) + 1
              }
              catch(err) {
                sankey_map[value[i-z].toLowerCase()+'-'] = Object.create(null)
                sankey_map[value[i-z].toLowerCase()+'-'][char] = (sankey_map[value[i-z].toLowerCase()+'-'][char] || 0) + 1
              }
        }
    }
    for(var i=0; i<value.length-1; i++) {
            if (value[i] == char) {
                var z = 1
                while (!(consonants.includes(value[i+z].toLowerCase())||vowels.includes(value[i+z].toLowerCase())||punctuations.includes(value[i+z].toLowerCase()))) z++
                sankey_map[char][value[i+z].toLowerCase()+'+'] = (sankey_map[char][value[i+z].toLowerCase()+'+'] || 0) + 1    
            }     
    }

    for (var key1 in sankey_map){
        for (var key2 in sankey_map[key1]){
            text += "{\"source\":\"" +key1+ "\",\"target\":\"" +key2+ "\",\"value\":" +sankey_map[key1][key2]+ "},";
      }}
    text = text.slice(0, -1) + ']'
    var data = JSON.parse(text)

    var sankey = d3.sankey()
    .nodeWidth(36)
    .nodePadding(2)
    .size([width, height]);

    var path = sankey.links();

    sankeydata = {"nodes" : [], "links" : []};

    data.forEach(function (d) {
        sankeydata.nodes.push({ "name": d.source });
        sankeydata.nodes.push({ "name": d.target });
        sankeydata.links.push({ "source": d.source,
                        "target": d.target,
                        "value": +d.value });
    });

    // return unique nodes
    sankeydata.nodes = Array.from(
        d3.group(sankeydata.nodes, d => d.name),
        ([value]) => (value)
    );

    // loop through each link
    sankeydata.links.forEach(function (d, i) {
        sankeydata.links[i].source = sankeydata.nodes
        .indexOf(sankeydata.links[i].source);
        sankeydata.links[i].target = sankeydata.nodes
        .indexOf(sankeydata.links[i].target);
    });

    sankeydata.nodes.forEach(function (d, i) {
        sankeydata.nodes[i] = { "name": d };
    });

    graph = sankey(sankeydata);

    // add links
    var link = svg_sankey.append("g").selectAll(".link")
        .data(graph.links)
        .enter().append("path")
        .attr("class", "link")
        .attr("d", d3.sankeyLinkHorizontal())
        .attr("stroke-width", function(d) { return d.width; });  

    // add nodes
    var node = svg_sankey.append("g").selectAll(".node")
        .data(graph.nodes)
        .enter().append("g")
        .attr("class", "node");

    // add rectangles
    node.append("rect")
        .attr("rx", 6)
        .attr("ry", 6)
        .attr("x", function(d) { return d.x0; })
        .attr("y", function(d) { return d.y0; })
        .attr("height", function(d) { return d.y1 - d.y0; })
        .attr("width", sankey.nodeWidth())
        .style("fill", function(d) { if (consonants.includes(d.name.replace('-','').replace('+',''))) {return "#f2ef88"} else if (vowels.includes(d.name.replace('-','').replace('+',''))) {return "#5bc2a5"} else if (punctuations.includes(d.name.replace('-','').replace('+',''))) {return "#ce96eb"}})
        .style("stroke", "black")
        .style("stroke-width", 1);

    node.append("text")
        .attr("x", function(d) { return d.x0 - 10; })
        .attr("y", function(d) { return (d.y1 + d.y0) / 2; })
        .attr("dy", "0.35em")
        .attr("text-anchor", "end")
        .text(function(d) { return d.name.replace('-','').replace('+',''); })
      .filter(function(d) { return d.x0 < width / 2; })
        .attr("x", function(d) { return d.x1 + 6; })
        .attr("text-anchor", "start");

        
    // add tooltip actions
    svg_sankey.selectAll(".node")
        .data(graph.nodes)
        .on('mouseover', function (d) {
            tooltip_sankey.style('visibility', 'visible')
            if (d.srcElement.__data__.depth == 0) {
                tool_text = 'Character ' +d.srcElement.__data__.name+ ' flows into ' +char + ' ' + d.srcElement.__data__.value + ' times'
                tool_text = tool_text.replace('-','') + '.'
                tooltip_sankey.html(tool_text)}
            else if (d.srcElement.__data__.depth == 1) {
                tooltip_sankey.html('Character ' +char + ' appears ' + d.srcElement.__data__.value + ' times.')}
            else if (d.srcElement.__data__.depth == 2) {
                tool_text = 'Character ' +char+ ' flows into ' +d.srcElement.__data__.name + ' ' + d.srcElement.__data__.value + ' times'
                tool_text = tool_text.replace('+','') + '.'
                tooltip_sankey.html(tool_text)}
            var current_data = d.srcElement.__data__.name.replace('-','').replace('+','')
            svg.selectAll("rect").filter(function(d) { return d.data.name === current_data; }).style("stroke-width", 3)
            var current_data_svg = d.srcElement.__data__.name.replace('-','').replace('+','')
            svg_sankey.selectAll(".node").filter(function(d) { return d.name === current_data_svg+'-'; }).each(function(d){var node = d3.select(this);var rectangles = node.selectAll("rect");rectangles.style("stroke-width", 3);})
            svg_sankey.selectAll(".node").filter(function(d) { return d.name === current_data_svg; }).each(function(d){var node = d3.select(this);var rectangles = node.selectAll("rect");rectangles.style("stroke-width", 3);})
            svg_sankey.selectAll(".node").filter(function(d) { return d.name === current_data_svg+'+'; }).each(function(d){var node = d3.select(this);var rectangles = node.selectAll("rect");rectangles.style("stroke-width", 3);})
        
        })
        .on('mousemove', function (d) { 
            tooltip_sankey.style("left", d.x + "px")
            tooltip_sankey.style("top", d.y + "px")})
        .on('mouseleave', function (d) { 
            tooltip_sankey.style('visibility', 'hidden')
            var current_data = d.srcElement.__data__.name.replace('-','').replace('+','')
            svg.selectAll("rect").filter(function(d) { return d.data.name === current_data; }).style("stroke-width", 1)
            var current_data_svg = d.srcElement.__data__.name.replace('-','').replace('+','')
            svg_sankey.selectAll(".node").filter(function(d) { return d.name === current_data_svg+'-'; }).each(function(d){var node = d3.select(this);var rectangles = node.selectAll("rect");rectangles.style("stroke-width", 1);})
            svg_sankey.selectAll(".node").filter(function(d) { return d.name === current_data_svg; }).each(function(d){var node = d3.select(this);var rectangles = node.selectAll("rect");rectangles.style("stroke-width", 1);})
            svg_sankey.selectAll(".node").filter(function(d) { return d.name === current_data_svg+'+'; }).each(function(d){var node = d3.select(this);var rectangles = node.selectAll("rect");rectangles.style("stroke-width", 1);})
        
        })     

}