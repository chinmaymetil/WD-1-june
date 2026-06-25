let body=document.body
let div=document.createElement("div")

div.style.background="linear-gradient(white,purple)"
div.style.height="90vh"
div.style.width="100%"

div.innerHTML +=`<div style ="width:25%; margin:auto"><h1>Welcome to JS</h1>
<button onclick="myclick()">click</button>
<table rules="all" border="2px" cellpadding="15px" cellspacing="1px">
        <tr>
            <th>Roll</th>
            <th>Sub</th>
            <th>Class</th>
            
        </tr>
        <tr>
            <td>101</td>
            <td>Maths</td>
            <td>9th</td>
        </tr>
        <tr>
            <td>102</td>
            <td>Hindi</td>
            <td>6th</td>
        </tr>
    </table>
</div>`;
body.appendChild(div)

  