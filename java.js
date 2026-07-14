async function usersData () {
    let url = await fetch( "https://jsonplaceholder.typicode.com/users" )
    let data = await url.json();
data.forEach(user=> {
//  list.innerHTML += `<li>${user.name}</li>`;
 table.innerHTML += `
 <table>

 <td >${user.name}</td>
 <td>${user.username}</td>
 <td >${user.email}</td>
 </tr>
 <tr>
 </table>`;

});
}


usersData()
// async function usersData() {
   
//     let response = await fetch("https://jsonplaceholder.typicode.com/users");
//     let data = await response.json();
    
//     let tableHTML = `
//     <table class="user-table">
//          <thead>
//              <tr>
//                 <th>Ad</th>
//                 <th>İstifadəçi Adı</th>
//                <th>Email</th>
//              </tr>
//         </thead>
//        <tbody>
//      `;
    
//     data.forEach(user => {
//         tableHTML += `
//             <tr>
//                 <td>${user.name}</td>
//                 <td>${user.username}</td>
//                 <td>${user.email}</td>
//             </tr>
//         `;
//     });
    
//     tableHTML += `
//         </tbody>
//     </table>
//     `;
    
   
//     list.innerHTML = tableHTML;
// }

// usersData();
