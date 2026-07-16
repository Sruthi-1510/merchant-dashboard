import { useState } from "react";
import "./App.css";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

import { merchants } from "./data/merchants";

import {
  calculateRisk,
  getRiskLevel,
  getRecommendation,
} from "./utils/risk";


function App() {

  const [filter,setFilter] = useState("All");


  const merchantData = merchants.map((merchant)=>{

    const score = calculateRisk(merchant);
    const risk = getRiskLevel(score);

    return {
      ...merchant,
      score,
      risk,
      recommendation:getRecommendation(risk)
    };

  });



  const high =
    merchantData.filter(m=>m.risk==="High").length;

  const medium =
    merchantData.filter(m=>m.risk==="Medium").length;

  const low =
    merchantData.filter(m=>m.risk==="Low").length;



  const filteredMerchants =
    filter==="All"
    ?
    merchantData
    :
    merchantData.filter(
      m=>m.risk===filter
    );



  const pieData=[
    {
      name:"High",
      value:high
    },
    {
      name:"Medium",
      value:medium
    },
    {
      name:"Low",
      value:low
    }
  ];


  const COLORS=[
    "#DC2626",
    "#F59E0B",
    "#16A34A"
  ];



return (

<div className="dashboard">


<h1 className="title">
Merchant Churn Risk Dashboard
</h1>


<p>
Identify merchants at risk of churning and recommend the next action.
</p>



<div className="cards">


<Card
title="Total Merchants"
value={merchantData.length}
color="#4F46E5"
/>


<Card
title="High Risk"
value={high}
color="#DC2626"
/>


<Card
title="Medium Risk"
value={medium}
color="#F59E0B"
/>


<Card
title="Low Risk"
value={low}
color="#16A34A"
/>


</div>





<div className="chart-container">


<div className="chart-box">

<h3>
Risk Distribution
</h3>


<ResponsiveContainer width="100%" height={250}>

<PieChart>


<Pie
data={pieData}
dataKey="value"
nameKey="name"
outerRadius={90}
label
>

{
pieData.map((_,index)=>(

<Cell
key={index}
fill={COLORS[index]}
/>

))
}

</Pie>


<Tooltip/>

<Legend/>


</PieChart>


</ResponsiveContainer>


</div>





<div className="chart-box">

<h3>
Merchant Risk Score
</h3>


<ResponsiveContainer width="100%" height={250}>


<BarChart data={merchantData}>


<CartesianGrid strokeDasharray="3 3"/>


<XAxis dataKey="name"/>


<YAxis/>


<Tooltip/>


<Bar
dataKey="score"
fill="#4F46E5"
/>


</BarChart>


</ResponsiveContainer>


</div>


</div>






<div className="filter">

<label>
Filter Risk:
</label>


<select
value={filter}
onChange={(e)=>setFilter(e.target.value)}
>


<option>All</option>

<option>High</option>

<option>Medium</option>

<option>Low</option>


</select>


</div>







<table>


<thead>

<tr>

<th>
Merchant
</th>


<th>
Score
</th>


<th>
Risk
</th>


<th>
Recommendation
</th>


</tr>

</thead>




<tbody>


{
filteredMerchants.map((m)=>(


<tr key={m.id}>


<td>
{m.name}
</td>


<td>
{m.score}
</td>


<td>


<span
style={{

fontWeight:"bold",

color:
m.risk==="High"
?
"red"
:
m.risk==="Medium"
?
"orange"
:
"green"

}}
>

{m.risk}

</span>


</td>



<td>
{m.recommendation}
</td>


</tr>


))
}



</tbody>



</table>



</div>


);

}




function Card(
{
title,
value,
color
}
:
{
title:string;
value:number;
color:string;
}
)
{

return (

<div
className="card"
style={{
background:color
}}
>

<h3>
{title}
</h3>


<h2>
{value}
</h2>


</div>

);

}



export default App;